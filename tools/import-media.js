#!/usr/bin/env node
/**
 * Puts newly generated pictures and clips into the app.
 *
 *   node tools/import-media.js <folder>            check them, make review sheets
 *   node tools/import-media.js <folder> --write    replace the old files with them
 *
 * Name each file after what it shows, exactly as media/all-media-prompts.md
 * lists it: heel_raises.png, heel_raises.mp4, anat_bone_loss.mp4. A name the
 * app does not know is refused, so nothing lands where no screen asks for it.
 *
 * Pictures become JPEGs under 400 KB. Clips become silent 10-second MP4s: an
 * 8-second one is slowed to 10, never cut. A file of the wrong shape is refused
 * rather than cropped, because a crop can hide the foot or hand position.
 * --write also overwrites the old file, updates the manifest in app-core.js and
 * raises the cache version. Needs ffmpeg (on a Mac: brew install ffmpeg).
 */
var fs = require('fs');
var os = require('os');
var path = require('path');
var crypto = require('crypto');
var execFileSync = require('child_process').execFileSync;
var core = require('../app-core.js');

var ROOT = path.join(__dirname, '..');
var CLIP_SECONDS = 10;
var MIN_SECONDS = 7.5;
var STILL_LIMIT = 400 * 1024;
var CLIP_LIMIT = 2.5 * 1024 * 1024;
var SIZES = { '3:4': [1050, 1400], '4:3': [1400, 1050], '1:1': [1200, 1200], '16:9': [1280, 720], '9:16': [720, 1280] };

/** Where a name belongs and the shapes it may have, or null when nothing in the app uses it. */
function targetFor(name) {
  if (name.indexOf('anat_') === 0) {
    var topic = name.slice(5);
    return core.ANATOMY_CAPTIONS[topic] ? { map: 'ANATOMY_MEDIA', id: topic, dir: 'media/anatomy', still: ['16:9'], clip: ['16:9'] } : null;
  }
  if (core.EXERCISE_LIST.some(function (ex) { return ex.id === name; })) {
    return { map: 'MEDIA_MANIFEST', id: name, dir: 'media/exercises', still: ['3:4', '1:1'], clip: ['9:16', '16:9'] };
  }
  if (core.SELFCARE_MEDIA_KEYS.indexOf(name) !== -1) {
    return { map: 'SELFCARE_MEDIA', id: name, dir: 'media/selfcare', still: ['4:3', '3:4'], clip: ['9:16', '16:9'] };
  }
  return null;
}

/** The allowed shape within 3 % of this file's own, or null. */
function shapeOf(w, h, allowed) {
  return allowed.filter(function (name) {
    var size = SIZES[name];
    return Math.abs((w / h) / (size[0] / size[1]) - 1) <= 0.03;
  })[0] || null;
}

function probe(file) {
  var out = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file], { encoding: 'utf8' }));
  return { w: out.streams[0].width, h: out.streams[0].height, seconds: Number(out.format.duration) };
}

function ffmpeg(args) { execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y'].concat(args)); }

/** Encodes at each quality in turn until the file is small enough. */
function encode(qualities, limit, out, argsFor) {
  for (var i = 0; i < qualities.length; i++) {
    ffmpeg(argsFor(qualities[i]).concat(out));
    if (fs.statSync(out).size <= limit) return;
  }
  throw new Error('still over ' + Math.round(limit / 1024) + ' KB at the lowest quality');
}

function convert(file, target, isClip, outDir, name) {
  var info = probe(file);
  var allowed = isClip ? target.clip : target.still;
  var shape = shapeOf(info.w, info.h, allowed);
  if (!shape) throw new Error('is ' + info.w + 'x' + info.h + '; make it ' + allowed.join(' or '));
  var size = SIZES[shape];
  var fit = 'scale=' + size[0] + ':' + size[1] + ':force_original_aspect_ratio=increase,crop=' + size[0] + ':' + size[1] + ',setsar=1';
  var out = path.join(outDir, name + (isClip ? '.mp4' : '.jpg'));
  if (!isClip) {
    encode([3, 5, 7, 10], STILL_LIMIT, out, function (q) { return ['-i', file, '-vf', fit, '-frames:v', '1', '-q:v', String(q)]; });
  } else {
    if (!(info.seconds >= MIN_SECONDS)) throw new Error('is only ' + info.seconds.toFixed(1) + ' seconds; ' + MIN_SECONDS + ' or more can be slowed to ' + CLIP_SECONDS);
    var slower = info.seconds < CLIP_SECONDS ? 'setpts=' + (CLIP_SECONDS / info.seconds).toFixed(5) + '*PTS,' : '';
    encode([25, 28, 31, 34], CLIP_LIMIT, out, function (q) {
      return ['-i', file, '-an', '-vf', slower + 'fps=24,' + fit, '-t', String(CLIP_SECONDS), '-c:v', 'libx264',
        '-preset', 'slow', '-crf', String(q), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
    });
    // One frame a second: a limb that changes shape shows here when it slips past in motion.
    ffmpeg(['-i', out, '-vf', 'fps=1,scale=-2:360,tile=5x2', '-frames:v', '1', path.join(outDir, name + '-review.png')]);
  }
  return { out: out, w: size[0], h: size[1], bytes: fs.statSync(out).size };
}

function entryText(e) {
  return e.type === 'video'
    ? "{ type: 'video', src: '" + e.src + "', poster: '" + e.poster + "', w: " + e.w + ', h: ' + e.h + ', clipW: ' + e.clipW + ', clipH: ' + e.clipH + ' }'
    : "{ type: 'image', src: '" + e.src + "', w: " + e.w + ', h: ' + e.h + ' }';
}

/** app-core.js with one manifest entry replaced, or added at the end of its map. */
function withEntry(source, map, id, entry) {
  var start = source.indexOf('var ' + map + ' = {');
  var end = source.indexOf('\n  };', start);
  if (start === -1 || end === -1) throw new Error('no ' + map + ' in app-core.js');
  var block = source.slice(start, end);
  var line = new RegExp('\\n    ' + id + ': \\{[^\\n]*\\}');
  var text = '\n    ' + id + ': ' + entryText(entry);
  if (line.test(block)) block = block.replace(line, function () { return text; });
  else block += (/\}$/.test(block) ? ',' : '') + text;
  return source.slice(0, start) + block + source.slice(end);
}

/** The new entry, keeping whichever of picture and clip this batch did not bring. */
function mergeEntry(target, name, done) {
  var old = core[target.map][target.id];
  var still = target.dir + '/' + name + '.jpg';
  if (!done.still && !old) throw new Error('has a clip but no picture; the picture shows before the clip plays');
  var e = done.still ? { src: still, w: done.still.w, h: done.still.h }
    : { src: old.type === 'video' ? old.poster : old.src, w: old.w, h: old.h };
  if (done.clip) return { type: 'video', src: target.dir + '/' + name + '.mp4', poster: e.src, w: e.w, h: e.h, clipW: done.clip.w, clipH: done.clip.h };
  if (old && old.type === 'video') return { type: 'video', src: old.src, poster: e.src, w: e.w, h: e.h, clipW: old.clipW, clipH: old.clipH };
  return { type: 'image', src: e.src, w: e.w, h: e.h };
}

function raiseCache() {
  var swFile = path.join(ROOT, 'sw.js');
  var version;
  fs.writeFileSync(swFile, fs.readFileSync(swFile, 'utf8').replace(/CACHE_PREFIX \+ 'v(\d+)'/, function (all, n) {
    version = Number(n) + 1;
    return "CACHE_PREFIX + 'v" + version + "'";
  }));
  var hash = crypto.createHash('sha256');
  ['index.html', 'app-core.js', 'app-ui.js', 'manifest.webmanifest', 'icon.svg'].forEach(function (f) {
    hash.update(fs.readFileSync(path.join(ROOT, f)));
  });
  fs.writeFileSync(path.join(ROOT, 'tests', 'shell-version.json'),
    JSON.stringify({ cacheName: 'osteo-care-v' + version, shellHash: hash.digest('hex').slice(0, 16) }, null, 2) + '\n');
}

function main(argv) {
  var write = argv.indexOf('--write') !== -1;
  var folder = argv.filter(function (a) { return a !== '--write'; })[0];
  if (!folder) { console.log('usage: node tools/import-media.js <folder> [--write]'); return 1; }
  var outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'osteo-media-'));
  var batch = {};
  var failed = 0;
  fs.readdirSync(folder).sort().forEach(function (file) {
    var m = file.match(/^(.+)\.(png|jpe?g|webp|mp4|mov|webm)$/i);
    if (!m) return;
    var name = m[1];
    var isClip = /^(mp4|mov|webm)$/i.test(m[2]);
    try {
      var target = targetFor(name);
      if (!target) throw new Error('no screen in the app uses this name');
      var item = batch[name] || (batch[name] = { target: target, done: {} });
      var kind = isClip ? 'clip' : 'still';
      if (item.done[kind]) throw new Error('is a second ' + kind + ' for ' + name);
      item.done[kind] = convert(path.join(folder, file), target, isClip, outDir, name);
      console.log('OK   ' + file + ' (' + Math.round(item.done[kind].bytes / 1024) + ' KB)');
    } catch (err) {
      failed++;
      console.log('FAIL ' + file + ' ' + String(err.message).split('\n')[0]);
    }
  });
  var source = fs.readFileSync(path.join(ROOT, 'app-core.js'), 'utf8');
  var names = Object.keys(batch).filter(function (n) { return batch[n].done.still || batch[n].done.clip; });
  names.forEach(function (name) {
    var item = batch[name];
    try {
      source = withEntry(source, item.target.map, item.target.id, mergeEntry(item.target, name, item.done));
    } catch (err) {
      failed++;
      console.log('FAIL ' + name + ' ' + err.message);
    }
  });
  console.log('\nLook at every picture, and the -review.png of every clip, in ' + outDir);
  // All or nothing: half a batch would leave two styles in the app.
  if (failed) { console.log(failed + ' problem(s): nothing in the app was changed.'); return 1; }
  if (!names.length) { console.log('No pictures or clips found.'); return 1; }
  if (!write) { console.log('Nothing in the app was changed. Run again with --write once they are approved.'); return 0; }
  names.forEach(function (name) {
    var item = batch[name];
    fs.mkdirSync(path.join(ROOT, item.target.dir), { recursive: true });
    ['still', 'clip'].forEach(function (kind) {
      if (item.done[kind]) fs.copyFileSync(item.done[kind].out, path.join(ROOT, item.target.dir, path.basename(item.done[kind].out)));
    });
  });
  fs.writeFileSync(path.join(ROOT, 'app-core.js'), source);
  raiseCache();
  console.log('Installed ' + names.length + '. Now run: node tests/run_all.js');
  return 0;
}

module.exports = { targetFor: targetFor, shapeOf: shapeOf, withEntry: withEntry };

if (require.main === module) process.exitCode = main(process.argv.slice(2));
