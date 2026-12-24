var fs = require('fs');
var path = require('path');
var core = require('../app-core.js');
var tool = require('../tools/import-media.js');
var helpers = require('./helpers');

var root = path.join(__dirname, '..');
var ui = fs.readFileSync(path.join(root, 'app-ui.js'), 'utf8');
var prompts = fs.readFileSync(path.join(root, 'media', 'all-media-prompts.md'), 'utf8');

function run() {
  var cases = [];

  cases.push({
    name: 'every anatomy topic has a place in the app, and every place a topic',
    fn: function () {
      var asked = { slow_breakdown: 1, build_bone: 1, bone_loss: 1, dxa_scan: 1 };
      helpers.assert(/anatomyMedia\(C\.medAnatomyKey\(med\)\)/.test(ui), 'the Medicine tab does not ask for its topic');
      helpers.assert(/'boneWhatIsBody'[^\]]*'bone_loss'\]/.test(ui) && /'learnScreening', 'dxa_scan'\]/.test(ui), 'the Learn panels do not ask for theirs');
      (ui.match(/anatomyMedia\('([a-z_]+)'\)/g) || []).forEach(function (call) { asked[call.match(/'(.+)'/)[1]] = 1; });
      helpers.assertEqual(Object.keys(asked).sort().join(), Object.keys(core.ANATOMY_CAPTIONS).sort().join());
      Object.keys(core.ANATOMY_MEDIA).forEach(function (k) { helpers.assert(core.ANATOMY_CAPTIONS[k], k + ' has no caption'); });
    }
  });

  cases.push({
    name: 'anatomy captions are in both languages and say the picture is simulated',
    fn: function () {
      Object.keys(core.ANATOMY_CAPTIONS).forEach(function (k) {
        helpers.assert(core.ANATOMY_CAPTIONS[k].th.indexOf('ภาพจำลอง') === 0, k + ' Thai');
        helpers.assert(core.ANATOMY_CAPTIONS[k].en.indexOf('Simulated picture') === 0, k + ' English');
      });
    }
  });

  cases.push({
    name: 'a medicine that builds bone is never shown as one that only slows loss',
    fn: function () {
      var builds = core.MED_CLASSES.filter(function (m) { return core.medAnatomyKey(m) === 'build_bone'; }).map(function (m) { return m.id; });
      helpers.assertEqual(builds.sort().join(), 'romosozumab,teriparatide');
    }
  });

  cases.push({
    name: 'the prompts and the import tool agree on every filename',
    fn: function () {
      var names = {};
      (prompts.match(/^###? .*`[^`]+\.(png|jpg|mp4)`$/gm) || []).forEach(function (line) {
        names[line.match(/([a-z0-9_-]+)\.\w+`$/)[1]] = 1;
      });
      var wanted = core.EXERCISE_LIST.map(function (e) { return e.id; }).concat(core.SELFCARE_MEDIA_KEYS,
        Object.keys(core.ANATOMY_CAPTIONS).map(function (k) { return 'anat_' + k; }));
      wanted.forEach(function (name) {
        helpers.assert(names[name], name + ' has no prompt');
        helpers.assert(tool.targetFor(name), name + ' is refused by the import tool');
      });
      helpers.assertEqual(tool.targetFor('no_such_exercise'), null);
      helpers.assertEqual(tool.targetFor('anat_nothing'), null);
    }
  });

  cases.push({
    name: 'a file of the wrong shape is refused, not cropped',
    fn: function () {
      helpers.assertEqual(tool.shapeOf(1920, 1080, ['9:16', '16:9']), '16:9');
      helpers.assertEqual(tool.shapeOf(1080, 1080, ['9:16', '16:9']), null);
      helpers.assertEqual(tool.shapeOf(1200, 1600, ['3:4', '1:1']), '3:4');
    }
  });

  cases.push({
    name: 'the import tool replaces one manifest entry and can add the first',
    fn: function () {
      var src = 'var A = {\n    x: { type: \'image\', src: \'old\' },\n    y: { type: \'image\', src: \'keep\' }\n  };\nvar B = {\n  };\n';
      var entry = { type: 'image', src: 'new', w: 1, h: 2 };
      var out = {};
      new Function('out', tool.withEntry(tool.withEntry(tool.withEntry(src, 'A', 'x', entry), 'B', 'p', entry), 'B', 'q', entry) + 'out.A=A;out.B=B;')(out);
      helpers.assertEqual([out.A.x.src, out.A.y.src, out.B.p.src, out.B.q.h].join(), 'new,keep,new,2');
    }
  });

  return helpers.runSuite('t26_media_import', cases);
}

module.exports = run;

if (require.main === module) helpers.report(run());
