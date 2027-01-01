(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.OsteoCore = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {

  var SCHEMA_VERSION = 2;

  function t(th, en) { return { th: th, en: en }; }

  var CONTENT = {
    appName: t('ดูแลกระดูกพรุน', 'Osteoporosis Care'),

    navHome: t('หน้าหลัก', 'Home'),
    navDrug: t('ยา', 'Meds'),
    navBone: t('อาหาร', 'Food'),
    navMove: t('ออกกำลัง', 'Move'),
    navSafety: t('กันล้ม', 'Safety'),
    navTrack: t('ติดตาม', 'Track'),
    navAlert: t('ฉุกเฉิน', 'Urgent'),
    tabTitleBone: t('อาหารเพื่อกระดูก', 'Nutrition for Bone'),
    tabTitleMove: t('ออกกำลังกาย', 'Exercise'),
    tabTitleSafety: t('ป้องกันการล้ม', 'Fall Prevention'),

    a2hsPrompt: t('เพิ่มแอปนี้ไว้ที่หน้าจอหลัก เพื่อเปิดใช้ได้สะดวกขึ้น', 'Add this app to your home screen for easier access'),
    a2hsDismiss: t('ไว้ภายหลัง', 'Not now'),
    close: t('ปิด', 'Close'),
    installTitle: t('เพิ่มแอปไว้ที่หน้าจอหลัก', 'Add the app to your home screen'),
    installWhy: t('เปิดได้ทันทีจากไอคอนบนหน้าจอ เหมือนแอปทั่วไป ใช้ได้แม้ไม่มีอินเทอร์เน็ต', 'Open it straight from an icon, like any app. It works without the internet too.'),
    installLink: t('📲 เพิ่มแอปไว้ที่หน้าจอหลัก', '📲 Add the app to your home screen'),
    installNow: t('ติดตั้งเลย', 'Install now'),
    installHow: t('ดูวิธี', 'Show me how'),
    installDone: t('ติดตั้งแล้ว เปิดแอปจากไอคอน "ดูแลกระดูกพรุน" บนหน้าจอหลักได้เลย', 'Installed. Open the app from the "ดูแลกระดูกพรุน" icon on your home screen.'),
    installOneTap: t('แตะปุ่มด้านล่าง แล้วแตะ "ติดตั้ง" ในหน้าต่างที่ขึ้นมา', 'Tap the button below, then "Install" in the window that appears.'),
    installResult: t('ไอคอนนี้จะอยู่บนหน้าจอหลัก', 'This icon appears on your home screen'),
    installIosSafari1: t('แตะปุ่มแชร์ ที่แถบด้านล่างของจอ (บน iPad อยู่มุมขวาบน)', 'Tap the Share button in the bar at the bottom (top right on an iPad)'),
    installIosSafari2: t('เลื่อนลง แล้วแตะ "เพิ่มไปยังหน้าจอโฮม"', 'Scroll down and tap "Add to Home Screen"'),
    installIosSafari3: t('แตะ "เพิ่ม" ที่มุมขวาบน', 'Tap "Add" at the top right'),
    installIosChrome1: t('แตะปุ่มแชร์ ในช่องที่อยู่เว็บด้านบน', 'Tap the Share button in the address bar at the top'),
    installIosOther: t('เบราว์เซอร์นี้เพิ่มแอปไว้ที่หน้าจอหลักไม่ได้ กรุณาเปิดที่อยู่นี้ใน Safari แล้วทำตามขั้นตอน', 'This browser cannot add apps to the home screen. Open this address in Safari, then follow the steps.'),
    installAndroid1: t('แตะปุ่ม ⋮ ที่มุมขวาบน', 'Tap the ⋮ button at the top right'),
    installAndroid2: t('แตะ "ติดตั้งแอป" หรือ "เพิ่มลงในหน้าจอหลัก"', 'Tap "Install app" or "Add to Home screen"'),
    installAndroid3: t('แตะ "ติดตั้ง" หรือ "เพิ่ม"', 'Tap "Install" or "Add"'),
    installSamsung1: t('แตะปุ่มเมนู ☰ ที่แถบด้านล่าง', 'Tap the menu button ☰ in the bar at the bottom'),
    installSamsung2: t('แตะ "เพิ่มหน้าลงใน" แล้วเลือก "หน้าจอหลัก"', 'Tap "Add page to", then "Home screen"'),
    installDesktop: t('แอปนี้ออกแบบไว้ใช้บนโทรศัพท์ สแกนคิวอาร์โค้ดนี้ด้วยกล้องโทรศัพท์เพื่อเปิด แล้วเพิ่มไว้ที่หน้าจอหลัก', 'The app is made for phones. Scan this code with your phone camera to open it, then add it to the home screen.'),
    a2hsIos: t('เพิ่มแอปไว้ที่หน้าจอหลัก: แตะปุ่มแชร์ (สี่เหลี่ยมมีลูกศรชี้ขึ้น) แล้วเลือก "เพิ่มไปยังหน้าจอโฮม"', 'Add this app to your home screen: tap the Share button (a square with an arrow) and choose "Add to Home Screen"'),
    lineBrowserNotice: t('ท่านเปิดแอปจากในแอป LINE ข้อมูลที่บันทึกในหน้าต่างนี้อาจหายได้ และเพิ่มไว้ที่หน้าจอหลักไม่ได้ กรุณาเปิดในเบราว์เซอร์ของโทรศัพท์', 'You opened this app inside LINE, where saved records can be lost and the app cannot be added to your home screen. Please open it in your phone\'s browser.'),
    lineBrowserOpen: t('เปิดในเบราว์เซอร์', 'Open in the browser'),

    pdpaTitle: t('ความยินยอมให้ใช้ข้อมูลส่วนบุคคล (PDPA)', 'Personal Data Consent (PDPA)'),
    pdpaBody: t('ข้อมูลของท่านใช้เพื่อการดูแลรักษาและติดตามอาการเท่านั้น ท่านขอถอนความยินยอมได้ทุกเมื่อ เพียงแจ้งที่โรงพยาบาล', 'Your information is used only to care for you and follow your progress. You can withdraw your consent at any time by telling the hospital.'),
    pdpaCheckbox: t('ข้าพเจ้ายินยอมให้เก็บและใช้ข้อมูลตามรายละเอียดข้างต้น', 'I consent to my data being collected and used as described above'),

    registerTitle: t('ลงทะเบียนครั้งแรก', 'First-time Registration'),
    registerIntro: t('กรอกข้อมูลเพียง 3 อย่าง เพื่อเริ่มใช้งาน', 'Just three details to get started'),
    registerHN: t('เลขประจำตัวผู้ป่วย (HN)', 'Hospital Number (HN)'),
    registerYearOfBirth: t('ปีเกิด (พ.ศ.)', 'Year of birth (Buddhist era)'),
    registerSex: t('เพศ', 'Sex'),
    registerAgeLabel: t('อายุ', 'Age'),
    registerSexMale: t('ชาย', 'Male'),
    registerSexFemale: t('หญิง', 'Female'),
    registerSubmit: t('เริ่มใช้งาน', 'Start'),
    registerSexRequired: t('กรุณาเลือกเพศ', 'Please choose your sex'),
    registerConsentRequired: t('กรุณายอมรับความยินยอมก่อนเริ่มใช้งาน', 'Please accept the consent before starting'),

    onboardingTitle: t('ประเมินโอกาสกระดูกหัก', 'Fracture Risk Assessment'),
    onboardingNext: t('ถัดไป', 'Next'),
    onboardingBack: t('ย้อนกลับ', 'Back'),
    onboardingFinish: t('เริ่มใช้งาน', 'Continue'),
    onboardingProgress: t('ข้อที่', 'Question'),
    qPriorFracture: t('ท่านเคยกระดูกหักจากการล้มหรือกระแทกเบา ๆ หรือไม่', 'Have you ever broken a bone from a minor fall or bump?'),
    qFractureSite: t('กระดูกส่วนใดที่หัก', 'Which bone was broken?'),
    siteHip: t('สะโพก', 'Hip'),
    siteSpine: t('กระดูกสันหลัง', 'Spine'),
    siteWrist: t('ข้อมือ', 'Wrist'),
    siteHumerus: t('ต้นแขน', 'Upper arm'),
    siteOther: t('อื่น ๆ', 'Others'),
    qTScoreKnown: t('ท่านทราบผลตรวจความหนาแน่นกระดูก (DXA) หรือไม่', 'Do you know your bone density (DXA) result?'),
    qTScoreValue: t('ค่า T-score ที่ต่ำที่สุดคือเท่าไร', 'What is your lowest T-score?'),
    qTScoreHelp: t('ดูจากใบผลตรวจความหนาแน่นกระดูก ใช้ค่าที่ต่ำที่สุด ส่วนใหญ่ติดลบ เช่น -2.8 เลื่อนแถบ หรือกด − + ก็ได้', 'Use the lowest number on your bone density report. It is usually below zero, such as -2.8. Slide the bar, or press − and +.'),
    tScoreZoneOsteoporosis: t('ช่วงกระดูกพรุน (-2.5 ลงไป)', 'Osteoporosis range (-2.5 or lower)'),
    tScoreZoneOsteopenia: t('ช่วงกระดูกบาง (ต่ำกว่า -1 แต่สูงกว่า -2.5)', 'Thinning-bone range (below -1, above -2.5)'),
    tScoreZoneNormal: t('ช่วงปกติ (-1 ขึ้นไป)', 'Normal range (-1 or higher)'),
    qFalls: t('ในช่วง 12 เดือนที่ผ่านมา ท่านล้มกี่ครั้ง', 'How many times have you fallen in the past 12 months?'),
    qFallsHelp: t('นับทุกครั้งที่ล้มลงกับพื้น แม้ไม่บาดเจ็บ แตะตัวเลขได้เลย', 'Count every time you ended up on the ground, even without injury. Tap a number.'),
    countNever: t('ไม่เคยล้ม', 'never'),
    countTimes: t('ครั้ง', 'times'),
    countOnce: t('ครั้ง', 'time'),
    countOrMore: t('ครั้งขึ้นไป', 'or more'),
    qFallWithInjury: t('การล้มครั้งใดทำให้บาดเจ็บจนต้องไปพบแพทย์หรือไม่', 'Did any of those falls injure you enough to need a doctor?'),
    qFeelsUnsteady: t('ท่านรู้สึกว่าเดินหรือยืนไม่ค่อยมั่นคงหรือไม่', 'Do you feel unsteady when standing or walking?'),
    qSteroid: t('ท่านใช้ยาสเตียรอยด์ต่อเนื่องนานกว่า 3 เดือนหรือไม่', 'Have you taken steroid medication continuously for more than 3 months?'),
    qCurrentMed: t('ขณะนี้ท่านใช้ยารักษากระดูกพรุนชนิดใด', 'Which osteoporosis medication are you taking now?'),
    qWalkAid: t('ท่านใช้อุปกรณ์ช่วยเดินหรือไม่ เช่น ไม้เท้า หรือที่ช่วยพยุงเดิน (วอล์คเกอร์)', 'Do you use a walking aid (cane, walker)?'),
    qFearFalling: t('ท่านกลัวการล้มจนต้องเลี่ยงกิจกรรมบางอย่างหรือไม่', 'Does fear of falling make you avoid some activities?'),
    yes: t('ใช่', 'Yes'),
    no: t('ไม่ใช่', 'No'),
    none: t('ไม่ได้ใช้ยา', 'Not taking any'),

    assessmentResultTitle: t('ผลการประเมินของท่าน', 'Your assessment'),
    assessmentIntro: t('แอปจะดู 2 เรื่อง คือ กระดูกของท่านเป็นอย่างไร และท่านมีโอกาสหกล้มมากแค่ไหน เพราะสองเรื่องนี้ดูแลคนละแบบ', 'The app looks at two things: how your bones are, and how likely you are to fall. Each is looked after differently.'),

    boneStatusLabel: t('สภาพกระดูก', 'Bone condition'),
    boneStatusBasis: t('ดูจาก 2 อย่างเท่านั้น คือ ผลตรวจความหนาแน่นกระดูก และเคยกระดูกหักจากการล้มเบา ๆ หรือไม่', 'Based on two things only: your bone scan result, and whether you have broken a bone in a small fall.'),
    boneStatusUnknown_name: t('ยังไม่ทราบ', 'Not yet known'),
    boneStatusUnknown_desc: t('ท่านยังไม่เคยตรวจความหนาแน่นกระดูก และไม่เคยกระดูกหักจากการล้มเบา ๆ จึงยังบอกไม่ได้ ลองถามแพทย์ว่าถึงเวลาตรวจหรือยัง', 'You have not had a bone scan, and you have not broken a bone in a small fall, so we cannot tell yet. Ask your doctor if it is time for a scan.'),
    boneStatusNormal_name: t('กระดูกปกติ', 'Normal bone'),
    boneStatusNormal_desc: t('กระดูกของท่านแข็งแรงดี ทำต่อไปแบบนี้ รับประทานอาหารให้ครบและขยับตัวสม่ำเสมอ', 'Your bones are in good shape. Keep going: eat well and keep moving.'),
    boneStatusOsteopenia_name: t('กระดูกบาง', 'Thinning bone'),
    boneStatusOsteopenia_desc: t('กระดูกของท่านเริ่มบางลงเล็กน้อย ยังไม่ถึงขั้นกระดูกพรุน แต่เป็นจังหวะดีที่จะเริ่มดูแลตั้งแต่ตอนนี้', 'Your bones have started to thin a little. This is not osteoporosis yet, but it is a good time to start looking after them.'),
    boneStatusOsteoporosis_name: t('กระดูกพรุน', 'Osteoporosis'),
    boneStatusOsteoporosis_desc: t('กระดูกของท่านบางมากแล้ว หรือเคยหักจากการล้มเบา ๆ ส่วนใหญ่ต้องใช้ยาช่วย ร่วมกับการระวังไม่ให้ล้ม', 'Your bones are quite thin now, or you have already broken one in a small fall. Most people need medicine for this, along with care not to fall.'),
    boneStatusSevereOsteoporosis_name: t('กระดูกพรุนที่เคยหักแล้ว', 'Osteoporosis with a fracture'),
    boneStatusSevereOsteoporosis_desc: t('ท่านเคยกระดูกสะโพกหรือกระดูกสันหลังหักจากการล้มเบา ๆ แบบนี้ถือว่ากระดูกพรุน แม้ผลตรวจจะดูไม่แย่ก็ตาม โอกาสหักซ้ำสูง จึงต้องใช้ยาต่อเนื่องและระวังการล้มเป็นพิเศษ', 'You have broken a hip or a bone in your back from a small fall. That counts as osteoporosis even if the scan looks better. The chance of another break is high, so medicine and extra care not to fall both matter.'),

    fallRiskLabel: t('โอกาสหกล้ม', 'Chance of falling'),
    fallRiskBasis: t('ดูจากจำนวนครั้งที่ล้มในปีที่ผ่านมา ล้มแล้วเจ็บหรือไม่ รู้สึกเดินมั่นคงไหม และเวลาที่ใช้ในการทดสอบลุกเดิน', 'Based on how often you fell in the past year, whether a fall hurt you, whether you feel steady, and your walking test time.'),
    fallRiskLow_name: t('โอกาสหกล้มต่ำ', 'Low chance of falling'),
    fallRiskLow_desc: t('ปีที่ผ่านมาท่านไม่ได้ล้ม และเดินได้มั่นคง', 'You have not fallen in the past year, and you walk steadily.'),
    fallRiskLow_action: t('ฝึกการทรงตัวสัปดาห์ละ 3 วัน เดินออกกำลังให้สม่ำเสมอ และตรวจความปลอดภัยในบ้านปีละครั้ง', 'Do the balance exercises 3 days a week, walk regularly, and check your home for hazards once a year.'),
    fallRiskModerate_name: t('โอกาสหกล้มปานกลาง', 'Moderate chance of falling'),
    fallRiskModerate_desc: t('ท่านล้ม 1 ครั้งแต่ไม่เจ็บ หรือรู้สึกเดินไม่ค่อยมั่นคง หรือกลัวว่าจะล้ม', 'You fell once without getting hurt, or you feel unsteady, or you worry about falling.'),
    fallRiskModerate_action: t('ทำท่าฝึกทรงตัวและท่าเพิ่มความแข็งแรงในแอปให้สม่ำเสมอ ตรวจความปลอดภัยในบ้านทุก 6 เดือน เอายาทุกตัวที่รับประทานอยู่ไปให้แพทย์ดู และตรวจตาปีละครั้ง', 'Do the balance and strength exercises in the app regularly. Check your home every 6 months. Show your doctor every medicine you take, and get your eyes tested once a year.'),
    fallRiskHigh_name: t('โอกาสหกล้มสูง', 'High chance of falling'),
    fallRiskHigh_desc: t('ท่านล้มตั้งแต่ 2 ครั้งขึ้นไป หรือล้มแล้วเจ็บ หรือทดสอบลุกเดินใช้เวลา 12 วินาทีขึ้นไป', 'You have fallen twice or more, or a fall hurt you, or your walking test took 12 seconds or longer.'),
    fallRiskHigh_action: t('บอกแพทย์ให้ตรวจการเดินและการทรงตัวอย่างละเอียด อาจต้องพบนักกายภาพบำบัด ใช้ไม้เท้าหรือวอล์คเกอร์ที่พอดีกับตัว รีบแก้จุดเสี่ยงในบ้าน และให้แพทย์ดูยาที่ทำให้ง่วงหรือหน้ามืด', 'Ask your doctor to check your walking and balance properly. You may need a physiotherapist, or a cane or walker that fits you. Fix the risky spots at home soon, and ask your doctor about any medicine that makes you sleepy or dizzy.'),

    homeStatusTitle: t('ตอนนี้ท่านเป็นอย่างไร', 'How you are right now'),
    homeWhatThisMeans: t('แปลว่าอะไร', 'What this means'),

    stepDown: t('ลดลง', 'Decrease'),
    stepUp: t('เพิ่มขึ้น', 'Increase'),
    dateToday: t('วันนี้', 'Today'),
    dateYesterday: t('เมื่อวาน', 'Yesterday'),
    dateLastWeek: t('สัปดาห์ที่แล้ว', 'A week ago'),
    dateThisMonth: t('เดือนนี้', 'This month'),
    dueInDays: t('วันจะถึงกำหนด', 'days until it is due'),
    dueOverdueBy: t('วันที่เลยกำหนดมาแล้ว', 'days past due'),
    dueToday: t('ถึงกำหนดวันนี้', 'Due today'),
    dueLastDone: t('ครั้งล่าสุด', 'Last done'),
    dueNextDue: t('ครั้งต่อไป', 'Next due'),

    secHomeStatus: t('สภาพกระดูกและโอกาสหกล้ม', 'Your bones and your chance of falling'),
    secHomeRisk: t('โอกาสกระดูกหัก', 'Chance of a broken bone'),
    secHomeTodo: t('สิ่งที่ต้องทำ', 'Things to do'),
    secDrugCurrent: t('ยาที่ใช้อยู่', 'The medicine you take now'),
    secDrugHowTo: t('วิธีใช้ยาให้ถูกต้อง', 'How to take it properly'),
    secDrugHistory: t('ยาที่เคยใช้', 'Medicines you used before'),
    secFoodReview: t('ประเมินอาหารประจำปี', 'Your yearly food review'),
    secFoodResult: t('ผลของท่าน', 'Your results'),
    secFoodCalcium: t('แคลเซียม รับประทานอะไรได้บ้าง', 'Calcium — what to eat'),
    secFoodVitD: t('วิตามินดี ได้จากไหน', 'Vitamin D — where to get it'),
    secFoodAvoid: t('สิ่งที่ควรเลี่ยง', 'What to cut down'),
    secTrackBmd: t('ผลตรวจความหนาแน่นกระดูก', 'Bone density results'),
    secTrackBody: t('ส่วนสูงและการทรงตัว', 'Height and balance'),
    secTrackFalls: t('การหกล้มและการรับประทานยา', 'Falls and taking your medicine'),
    secLearnBasics: t('ทำความรู้จักโรคกระดูกพรุน', 'Understanding osteoporosis'),
    secLearnMore: t('อ่านเพิ่มเติม', 'Further reading'),
    secDoctorSite: t('เว็บไซต์ความรู้จากแพทย์ของท่าน', "Your doctor's website"),
    doctorSiteTagline: t('ความรู้เรื่องกระดูกและข้อที่เข้าใจง่าย เขียนและตรวจสอบโดยแพทย์ผู้ดูแลท่าน', 'Plain-language bone and joint information, written and reviewed by the doctor who looks after you'),
    doctorSiteOpen: t('เปิดเว็บไซต์', 'Open the website'),
    doctorSiteArticles: t('บทความที่เกี่ยวกับการดูแลของท่าน', 'Articles about your care'),
    clipWatch: t('ดูคลิปสาธิตท่านี้', 'Watch the clip'),
    clipWatchAnatomy: t('ดูภาพเคลื่อนไหว', 'Watch the animation'),
    clipBackToPicture: t('กลับไปดูรูปภาพ', 'Back to the picture'),
    exerciseNumber: t('ท่าที่', 'Exercise'),
    secSafetyScore: t('คะแนนความปลอดภัยในบ้าน', 'How safe your home is'),
    secSafetyRooms: t('ตรวจบ้านทีละห้อง', 'Check your home room by room'),
    secSafetyAdvice: t('คำแนะนำเพิ่มเติม', 'More advice'),
    secAlertSigns: t('อาการที่ต้องรีบพบแพทย์', 'Signs that need a doctor now'),
    secAlertCall: t('โทรขอความช่วยเหลือ', 'Call for help'),

    foodDayPlanTitle: t('ตัวอย่าง 1 วัน ให้ได้แคลเซียมพอ', 'One day of calcium, as an example'),
    foodDayPlanTotal: t('รวมทั้งวัน', 'Total for the day'),
    foodBarNote: t('แท่งยิ่งยาว ยิ่งมีแคลเซียมมาก', 'The longer the bar, the more calcium'),
    foodSunTitle: t('รับแดด สัปดาห์ละ 2-3 ครั้ง ครั้งละ 10-15 นาที', 'Sunshine: 10 to 15 minutes, 2 or 3 times a week'),
    foodSunWhen: t('เลือกแดดอ่อน ก่อน 9 โมงเช้า หรือหลัง 4 โมงเย็น', 'Choose gentle sun — before 9am or after 4pm'),
    foodSunWhy: t('ถ้าขาดวิตามินดี ร่างกายจะดูดซึมแคลเซียมไม่ได้ แม้รับประทานแคลเซียมมากก็ตาม', 'Without vitamin D your body cannot take in calcium, however much you eat'),
    foodTargetLabel: t('เป้าหมายต่อวันของท่าน', 'Your daily target'),
    foodBaselineDiet: t('อาหารที่รับประทานประจำ', 'Your ordinary meals'),
    homeManagementLabel: t('ควรทำอะไรบ้าง', 'What to do'),

    fraxTitle: t('โอกาสกระดูกหักใน 10 ปีข้างหน้า', 'Chance of a broken bone in the next 10 years'),
    fraxIntro: t('เครื่องมือมาตรฐานชื่อ FRAX ใช้ประวัติสุขภาพประเมินว่าใน 10 ปีข้างหน้ามีโอกาสกระดูกหักแค่ไหน', 'The standard tool for this is called FRAX. It uses your health history to work out how likely a broken bone is over the next 10 years.'),
    fraxOfficialLabel: t('ผลจากเครื่องคำนวณ FRAX อย่างเป็นทางการ', 'Result from the official FRAX calculator'),
    fraxEstimateLabel: t('ค่าประมาณจากแอป ไม่ใช่ผล FRAX อย่างเป็นทางการ', "The app's own estimate — not an official FRAX result"),
    fraxEstimateCaution: t('ค่านี้เป็นเพียงการประมาณอย่างหยาบ ตัวเลขจริงอาจสูงหรือต่ำกว่านี้ ให้แพทย์คำนวณจากเว็บไซต์ FRAX เพื่อยืนยันเสมอ', 'This is only a rough estimate, and the real figure may be higher or lower. Always have your doctor confirm it on the FRAX website.'),
    fraxHowCalculated: t('คิดมาอย่างไร', 'How this was worked out'),
    fraxBaselineLabel: t('ค่าเริ่มต้นตามอายุและเพศ', 'Starting point for your age and sex'),
    fraxMultiplierLabel: t('คูณด้วยปัจจัยเสี่ยงของท่าน', 'Multiplied by your risk factors'),
    fraxOverlapAdjust: t('ลดลงเพราะปัจจัยเสี่ยงเหล่านี้ทับซ้อนกัน', 'Reduced, because these risks overlap each other'),
    fraxSourceLabel: t('ที่มาของตัวเลข', 'Where these numbers come from'),
    fraxBaselineCaveat: t('ค่าเริ่มต้นนี้เป็นค่าประมาณสำหรับประชากรเอเชีย ควรให้แพทย์ตรวจสอบให้ตรงกับคนไทยก่อนใช้จริง', 'The starting figures are approximate for an Asian population, and a doctor should check them against Thai data before real use.'),
    fraxOpenCalculator: t('เปิดเว็บไซต์ FRAX', 'Open the FRAX website'),
    fraxFillData: t('กรอกข้อมูลสุขภาพ', 'Fill in your health details'),
    fraxEditData: t('แก้ไขข้อมูลสุขภาพ', 'Edit your health details'),
    fraxMajorRisk: t('โอกาสกระดูกหักใน 10 ปี', 'Broken bone within 10 years'),
    fraxHipRisk: t('โอกาสกระดูกสะโพกหักใน 10 ปี', 'Broken hip within 10 years'),
    fraxAboutRange: t('ประมาณ', 'about'),
    fraxNotRecorded: t('ยังไม่มีผลจากแพทย์', 'No result from your doctor yet'),
    fraxRecordedOn: t('บันทึกเมื่อ', 'Recorded on'),
    fraxNeedWeightHeight: t('กรอกน้ำหนักและส่วนสูงก่อน', 'Please fill in your weight and height first'),
    fraxReady: t('ข้อมูลครบแล้ว พร้อมให้แพทย์คำนวณ', 'Your details are complete and ready for your doctor'),
    fraxYourDetails: t('ข้อมูลของท่าน', 'Your details'),
    fraxWeight: t('น้ำหนัก (กก.)', 'Weight (kg)'),
    fraxHeight: t('ส่วนสูง (ซม.)', 'Height (cm)'),
    fraxBmi: t('ดัชนีมวลกาย', 'Body mass index'),
    fraxFemoralNeck: t('T-score สะโพก', 'Hip T-score'),
    fraxRecordResult: t('บันทึกผลจากแพทย์', 'Record the result from your doctor'),
    fraxTapWhatApplies: t('แตะข้อที่ตรงกับท่าน', 'Tap anything that is true for you'),
    fraxFromAssessment: t('ตอบไว้แล้วในแบบประเมิน', 'Already answered in your assessment'),

    fraxPreviousFracture: t('เคยกระดูกหักจากการล้มเบา ๆ', 'I have broken a bone in a small fall'),
    fraxParentHipFracture: t('พ่อหรือแม่เคยกระดูกสะโพกหัก', 'My mother or father broke a hip'),
    fraxSmoking: t('สูบบุหรี่อยู่ตอนนี้', 'I smoke at the moment'),
    fraxGlucocorticoids: t('รับประทานยาสเตียรอยด์เป็นประจำ', 'I take steroid tablets regularly'),
    fraxRheumatoid: t('เป็นโรคข้ออักเสบรูมาตอยด์', 'I have rheumatoid arthritis'),
    fraxSecondary: t('มีโรคอื่นที่ทำให้กระดูกบาง เช่น ไทรอยด์เป็นพิษ เบาหวานชนิดที่ 1 หรือลำไส้ดูดซึมอาหารไม่ดี', 'I have another illness that thins bone, such as an overactive thyroid, type 1 diabetes, or a gut that does not absorb food well'),
    fraxAlcohol: t('ดื่มเหล้าหรือเบียร์ตั้งแต่ 3 แก้วต่อวัน', 'I drink 3 or more glasses of alcohol a day'),
    fraxLowBmi: t('น้ำหนักตัวน้อย (ดัชนีมวลกายต่ำกว่า 20)', 'Low body weight (body mass index under 20)'),
    fraxBmdStep: t('ผลตรวจความหนาแน่นกระดูกที่สะโพก', 'Your hip bone density result'),

    balanceLevel1: t('ระดับ 1 — จับที่ยึดตลอด', 'Level 1 — Always supported'),
    balanceLevel2: t('ระดับ 2 — แตะที่ยึดเบา ๆ', 'Level 2 — Light support'),
    balanceLevel3: t('ระดับ 3 — ทำได้เอง', 'Level 3 — Independent'),
    balanceLevelLabel: t('ระดับการทรงตัว', 'Balance level'),
    homeTodayTitle: t('วันนี้', 'Today'),
    homeMedDue: t('ยาของท่าน', 'Your medication'),
    homeMedNone: t('ยังไม่ได้บันทึกยา แตะเพื่อเพิ่ม', 'No medication recorded yet — tap to add'),
    homeMedDueToday: t('ถึงกำหนดวันนี้', 'Due today'),
    homeMedOverdue: t('เลยกำหนดแล้ว', 'Overdue'),
    homeMedUpcoming: t('ครั้งถัดไป', 'Next dose'),
    homeMedTakenToday: t('บันทึกแล้ววันนี้', 'Recorded today'),
    homeSafetyTip: t('เคล็ดลับความปลอดภัยวันนี้', "Today's safety tip"),
    homeCheckinDue: t('ถึงเวลาบันทึกอาการประจำเดือน', 'Your monthly check-in is due'),
    homeCheckinStart: t('เริ่มบันทึก', 'Start check-in'),
    homeNutritionDue: t('ถึงเวลาประเมินอาหารประจำปี', 'Your yearly nutrition review is due'),
    boneWhatIsBody: t('กระดูกพรุนคือกระดูกที่บางและเปราะลง จึงหักง่ายแม้ล้มเบา ๆ มักไม่มีอาการเจ็บอะไรเลยจนกว่าจะหัก การรับประทานอาหารให้ครบ ออกกำลังกาย และใช้ยาตามที่แพทย์สั่ง ช่วยลดโอกาสหักได้', 'Osteoporosis means the bone has become thin and brittle, so it can break even in a light fall. It usually causes no pain at all until something breaks. Eating well, exercising, and taking the medicine your doctor prescribes all lower the chance of a break.'),
    boneNutritionTitle: t('ประเมินอาหารประจำปี', 'Yearly Nutrition Review'),
    boneNutritionIntro: t('ประเมินปีละครั้ง เพื่อคำนวณว่าท่านควรได้รับอาหารเสริมเท่าไร', 'Done once a year to work out how much supplement you need'),
    nutritionLastDone: t('ประเมินครั้งล่าสุด', 'Last reviewed'),
    nutritionNextDue: t('ครั้งถัดไป', 'Next review'),
    nutritionStart: t('เริ่มประเมิน', 'Start review'),
    nutritionRedo: t('ประเมินใหม่', 'Review again'),
    nutritionNeverDone: t('ยังไม่เคยประเมิน', 'Not yet reviewed'),
    nutritionSectionCalcium: t('แคลเซียม', 'Calcium'),
    nutritionSectionVitD: t('วิตามินดี', 'Vitamin D'),
    nutritionSectionProtein: t('โปรตีน', 'Protein'),
    nutritionFoodFrequencyIntro: t('ใน 1 สัปดาห์ ท่านรับประทานอาหารต่อไปนี้กี่ครั้ง เลื่อนแถบหรือพิมพ์ตัวเลข', 'In a typical week, how many servings of each do you eat? Slide the bar or type a number.'),
    nutritionServingsPerWeek: t('ครั้ง/สัปดาห์', 'servings/week'),
    nutritionServingsPerDay: t('ครั้ง/วัน', 'servings/day'),
    nutritionFoodFrequencyIntroDay: t('ใน 1 วัน ท่านรับประทานอาหารต่อไปนี้กี่ครั้ง เลื่อนแถบหรือพิมพ์ตัวเลข', 'In a typical day, how many servings of each do you eat? Slide the bar or type a number.'),
    minutesPerWeekUnit: t('นาที/สัปดาห์', 'min/week'),
    kgUnit: t('กก.', 'kg'),
    cmUnit: t('ซม.', 'cm'),
    nutritionWeightQuestion: t('น้ำหนักตัวของท่าน (กิโลกรัม)', 'Your body weight (kg)'),
    nutritionSunQuestion: t('ใน 1 สัปดาห์ ท่านโดนแดดที่แขนหรือขา (ไม่ทาครีมกันแดด) รวมกี่นาที', 'In a week, how many minutes of sun reaches your arms or legs (without sunscreen)?'),
    nutritionResultTitle: t('ผลการประเมินอาหาร', 'Your nutrition result'),
    nutritionEstimatedIntake: t('ได้รับจากอาหารประมาณ', 'Estimated from food'),
    nutritionTarget: t('เป้าหมายต่อวัน', 'Daily target'),
    nutritionGap: t('ยังขาดอยู่ประมาณ', 'Estimated shortfall'),
    nutritionSupplementAdvice: t('คำแนะนำอาหารเสริม', 'Supplement suggestion'),
    nutritionEnough: t('ท่านได้รับจากอาหารเพียงพอแล้ว ไม่ต้องรับประทานอาหารเสริม', 'You are getting enough from food — no extra supplement needed'),
    nutritionConfirmDoctor: t('ตัวเลขนี้เป็นเพียงการประมาณ ควรให้แพทย์ยืนยันปริมาณที่เหมาะกับท่านอีกครั้ง', 'These figures are an estimate — please confirm the right dose with your doctor'),
    nutritionCalciumSupplementUnit: t('มก. ต่อวัน (คิดเป็นแคลเซียมธาตุ)', 'mg per day (as elemental calcium)'),
    nutritionVitDSupplementUnit: t('IU ต่อวัน', 'IU per day'),
    nutritionProteinGap: t('กรัมต่อวัน', 'grams per day'),
    nutritionProteinIdea: t('เพิ่มได้ง่าย ๆ เช่น', 'Easy ways to add this'),
    nutritionSunLow: t('ท่านโดนแดดน้อย จึงควรได้วิตามินดีเสริม', 'You get little sun, so a vitamin D supplement is advised'),
    nutritionSunOk: t('ท่านโดนแดดพอสมควร', 'You get a reasonable amount of sun'),
    calciumMgUnit: t('มก.', 'mg'),
    iuUnit: t('IU', 'IU'),
    gramUnit: t('กรัม', 'g'),

    drugTitle: t('ยารักษากระดูกพรุนของท่าน', 'My Osteoporosis Medication'),
    drugNoneTitle: t('ยังไม่ได้เลือกยา', 'No medication selected yet'),
    drugPickClass: t('เลือกยาที่ท่านใช้อยู่', 'Select the medication you are taking'),
    drugStartDate: t('วันที่เริ่มยา หรือวันที่ได้รับครั้งล่าสุด', 'Start date, or date of your most recent dose'),
    drugSave: t('บันทึกยา', 'Save medication'),
    drugPickSchedule: t('แพทย์สั่งให้ใช้แบบไหน', 'Which schedule were you given?'),
    drugChange: t('เปลี่ยนยา', 'Change medication'),
    drugNextDue: t('ครั้งถัดไป', 'Next dose due'),
    drugMarkTaken: t('บันทึกว่าได้รับยาแล้ว', 'Record dose taken'),
    drugAddCalendar: t('เพิ่มลงปฏิทินโทรศัพท์', 'Add to phone calendar'),
    drugWhatItDoes: t('ยานี้ช่วยอย่างไร', 'What this medicine does'),
    drugHowToTake: t('วิธีใช้ยาให้ถูกต้อง', 'How to take it correctly'),
    drugMissedDose: t('ถ้าลืมหรือพลาดนัด', 'If you miss a dose'),
    drugSideEffects: t('อาการที่พบได้และวิธีดูแล', 'Possible effects and what to do'),
    drugDentalNote: t('เรื่องฟันที่ต้องระวัง', 'Important dental note'),
    drugTellDoctor: t('ต้องแจ้งแพทย์เมื่อ', 'Tell your doctor if'),
    drugDoNotStop: t('ห้ามหยุดยาเอง', 'Do not stop on your own'),
    drugDentalBody: t('บอกทันตแพทย์ทุกครั้งว่าท่านใช้ยานี้ ถ้ามีฟันที่ต้องรักษา ควรทำให้เรียบร้อยก่อนเริ่มยา และอย่าถอนฟันหรือผ่าตัดในช่องปากโดยไม่ปรึกษาแพทย์ที่สั่งยาก่อน เพราะอาจทำให้กระดูกขากรรไกรตายได้ แม้จะพบไม่บ่อย', 'Always tell your dentist you take this medicine. Have any dental problems treated before you start, and never have a tooth out or oral surgery without checking with the doctor who prescribed it — jawbone problems are uncommon, but they do happen.'),
    nutritionEggsPerDay: t('ไข่ {n} ฟองต่อวัน', '{n} eggs a day'),
    chartViewAsTable: t('ดูเป็นตาราง', 'View as table'),
    chartDateHeader: t('วันที่', 'Date'),
    printBlocked: t('เนื้อหาในแอปนี้ไม่อนุญาตให้พิมพ์', 'This content is not available for printing'),
    drugAdherenceLog: t('ประวัติการได้รับยา', 'Dose history'),
    drugAdherenceEmpty: t('ยังไม่มีประวัติ', 'No doses recorded yet'),
    drugSupplementNote: t('แคลเซียมและวิตามินดีเป็นอาหารเสริม ไม่ใช่ยารักษากระดูกพรุน ดูปริมาณที่ท่านควรได้ที่หน้าอาหาร', 'Calcium and vitamin D are supplements, not treatment for thin bones. The Food tab shows how much you need.'),

    moveIntro: t('ท่าออกกำลังกายเหล่านี้คัดมาให้เหมาะกับระดับการทรงตัวของท่าน ทำช้า ๆ และหยุดทันทีหากเจ็บหรือเวียนศีรษะ', 'These exercises are matched to your balance level. Go slowly, and stop at once if you feel pain or dizziness.'),
    moveGroupBalance: t('ฝึกการทรงตัว', 'Balance'),
    moveGroupStrength: t('ฝึกความแข็งแรง', 'Strength'),
    moveGroupPosture: t('ท่าทางและถนอมหลัง', 'Posture & Spine Care'),
    moveHowOften: t('ความถี่ที่แนะนำ', 'How often'),
    moveBalanceFrequency: t('สัปดาห์ละ 3 วัน', '3 days a week'),
    moveStrengthFrequency: t('สัปดาห์ละ 2 วัน', '2 days a week'),
    movePostureFrequency: t('ทำได้ทุกวัน', 'Every day'),
    moveWalking: t('เดินเร็วพอควรวันละ 30 นาที เกือบทุกวัน', 'Brisk walking 30 minutes on most days'),
    moveHowTo: t('วิธีทำ', 'How to do it'),
    moveNeverDo: t('ท่าที่ต้องหลีกเลี่ยง', 'Movements to avoid'),
    moveNeverDoBody: t('หลีกเลี่ยงท่านอนหงายลุกขึ้นนั่ง (ซิทอัพ) ท่าก้มแตะปลายเท้าโดยขาตรง การบิดตัวแรง ๆ และการยกของหนักโดยก้มหลัง เพราะเพิ่มแรงกดที่กระดูกสันหลัง', 'Avoid sit-ups, straight-leg toe touches, forceful twisting and lifting heavy things with a bent back — these load the spine.'),
    exerciseAmount: t('จำนวน', 'Amount'),
    reqChair: t('เก้าอี้มั่นคง', 'A sturdy chair'),
    reqWall: t('กำแพงหรือราวจับ', 'A wall or rail'),
    reqBand: t('ยางยืด', 'Resistance band'),
    reqNone: t('ไม่ต้องใช้อุปกรณ์', 'No equipment'),
    safetyIntro: t('แตะรายการที่บ้านของท่านทำได้แล้ว รายการที่ยังไม่ได้ทำจะขึ้นสีไว้ให้เห็นชัด', 'Tap what your home already has. Anything still missing stays highlighted for you to fix.'),
    safetyScoreLabel: t('คะแนนความปลอดภัย', 'Safety score'),
    safetyDone: t('ทำแล้ว', 'Done'),
    safetyTodo: t('ยังไม่ได้ทำ', 'Not yet'),
    safetyPriorityTitle: t('ควรแก้ไข 3 อย่างนี้ก่อน', 'Fix these three first'),
    safetyAllDone: t('เยี่ยมมาก บ้านของท่านผ่านครบทุกข้อ', 'Excellent — your home passes every item'),
    safetyRoomBedroom: t('ห้องนอน', 'Bedroom'),
    safetyRoomBathroom: t('ห้องน้ำ', 'Bathroom'),
    safetyRoomStairs: t('บันได', 'Stairs'),
    safetyRoomKitchen: t('ห้องครัว', 'Kitchen'),
    safetyRoomOutdoors: t('รอบบ้าน', 'Around the house'),
    footwearTitle: t('รองเท้า', 'Footwear'),
    footwearBody: t('ใส่รองเท้าหุ้มส้น พื้นยางกันลื่น ขนาดพอดีเท้า ไม่ใส่รองเท้าแตะหลวม ๆ หรือเดินเท้าเปล่า/ใส่ถุงเท้าบนพื้นลื่น', 'Wear closed-heel shoes with non-slip soles that fit well. Avoid loose sandals, and never walk on slippery floors in socks or bare feet.'),
    visionTitle: t('สายตา', 'Vision'),
    visionBody: t('ตรวจสายตาอย่างน้อยปีละครั้ง และถ้าใช้แว่นหลายระยะ ควรระวังเป็นพิเศษเวลาเดินลงบันได', 'Have your eyes checked at least once a year. If you wear multifocal glasses, take extra care on stairs.'),
    fallRiskMedsTitle: t('ยาที่อาจทำให้ล้มง่าย', 'Medicines that can make you fall'),
    fallRiskMedsBody: t('ยานอนหลับ ยาคลายกังวล ยาลดความดันบางตัว ยาแก้แพ้ และเหล้า ทำให้ง่วงหรือหน้ามืดได้ ปีละครั้งให้เอายาทุกตัวที่รับประทานอยู่ไปให้แพทย์ดู', 'Sleeping pills, medicine for worry, some blood pressure pills, allergy medicine and alcohol can all make you sleepy or dizzy. Once a year, show your doctor every medicine you take.'),
    gettingUpTitle: t('ถ้าล้มแล้วลุกไม่ขึ้น ทำอย่างไร', 'If you fall and cannot get up'),
    gettingUpBody: t('ถ้าล้ม อย่ารีบลุก ตั้งสติก่อน แล้วพลิกตัวตะแคง คลานไปหาเก้าอี้หรือโต๊ะที่มั่นคง คุกเข่าข้างหนึ่ง แล้วค่อย ๆ ดันตัวขึ้นนั่ง ถ้าลุกไม่ไหว ให้โทรขอความช่วยเหลือและห่มผ้าให้อุ่นไว้', 'If you fall, do not rush to get up. Calm yourself first. Roll onto your side, crawl to a steady chair or table, kneel on one knee, and push yourself up to sit. If you cannot get up, phone for help and keep yourself warm.'),
    reauditReminder: t('ควรตรวจซ้ำทุก 6 เดือน', 'Re-check every 6 months'),
    safetyLastChecked: t('ตรวจครั้งล่าสุด', 'Last checked'),
    safetySave: t('บันทึกผลการตรวจ', 'Save this check'),

    trackTitle: t('ติดตามผล', 'Your Progress'),
    trackNoData: t('ยังไม่มีข้อมูลพอที่จะแสดงกราฟ บันทึกอย่างน้อย 2 ครั้งเพื่อดูแนวโน้ม', 'Not enough data for a graph yet — record at least twice to see a trend'),
    fallsLogTitle: t('บันทึกการล้ม', 'Falls'),
    fallsChartTitle: t('จำนวนครั้งที่ล้มในแต่ละเดือน', 'Falls per month'),
    fallsLogAdd: t('บันทึกการล้ม', 'Record a fall'),
    fallsLogDate: t('วันที่ล้ม', 'Date of the fall'),
    fallsLogInjured: t('บาดเจ็บหรือไม่', 'Were you injured?'),
    fallsLogCause: t('เกิดจากอะไร (ถ้าจำได้)', 'What caused it (if you remember)'),
    fallsNone: t('ยังไม่มีบันทึกการล้ม ดีมาก', 'No falls recorded — well done'),
    fallsNoneRecent: t('6 เดือนล่าสุดไม่ได้ล้มเลย ดีมาก', 'No falls in the last 6 months — well done'),
    fallsSummaryCount: t('6 เดือนล่าสุด ล้ม {n} ครั้ง', '{n} falls in the last 6 months'),
    fallsSummaryCountOne: t('6 เดือนล่าสุด ล้ม 1 ครั้ง', '1 fall in the last 6 months'),
    fallsSummaryInjured: t('บาดเจ็บ {n} ครั้ง', '{n} with an injury'),
    fallsSummaryNotInjured: t('ไม่บาดเจ็บ', 'no injury'),
    fallsSummaryLast: t('ล่าสุด {date}', 'last on {date}'),
    heightTitle: t('ส่วนสูง', 'Height'),
    heightChartTitle: t('ส่วนสูงที่เปลี่ยนไป', 'Height over time'),
    heightCurrent: t('วัดส่วนสูงวันนี้ (ซม.)', "Today's height (cm)"),
    heightEvery6Months: t('วัดทุก 6 เดือน', 'Measure every 6 months'),
    heightDialPrompt: t('เลื่อนขึ้นลง หรือแตะส่วนสูงที่วัดได้วันนี้ แล้วกดบันทึก', 'Scroll, or tap the height you measured today, then save'),
    heightReadout: t('ส่วนสูงวันนี้ {cm} ซม.', "Today's height: {cm} cm"),
    heightReadoutChange: t('ส่วนสูงวันนี้ {cm} ซม. ({change} จากครั้งแรก)', "Today's height: {cm} cm ({change} since the first)"),
    heightLossWarning: t('ส่วนสูงลดลง 2 เซนติเมตรขึ้นไป ควรบอกแพทย์ เพราะอาจมีกระดูกสันหลังยุบ', 'You have lost 2 cm or more in height. Tell your doctor, as a bone in your back may have collapsed.'),
    heightLossOk: t('ส่วนสูงยังคงที่ดี', 'Your height is holding steady'),
    selfTestSafety: t('ก่อนทดสอบ ต้องมีคนอยู่ด้วยเสมอ วางเก้าอี้ให้พิงกำแพง และหยุดทันทีถ้าเวียนหัวหรือเจ็บ', 'Before you test: always have someone with you, put the chair against a wall, and stop at once if you feel dizzy or sore.'),
    chairStandTitle: t('ลุก-นั่งเก้าอี้ 30 วินาที', '30-Second Chair Stand'),
    chairStandChartTitle: t('จำนวนครั้งที่ลุกได้ใน 30 วินาที', 'Chair stands in 30 seconds'),
    chairStandInstructions: t('นั่งกลางเก้าอี้ กอดอกไว้ ลุกขึ้นยืนให้สุดแล้วนั่งลง ทำซ้ำให้ได้มากที่สุดใน 30 วินาที', 'Sit in the middle of the chair with arms crossed. Stand up fully, then sit back down, as many times as you can in 30 seconds.'),
    chairStandNormLabel: t('เกณฑ์ตามอายุและเพศของท่าน', 'Your age and sex norm'),
    chairStandPass: t('ผ่านเกณฑ์', 'Meets the norm'),
    chairStandBelow: t('ต่ำกว่าเกณฑ์ ควรฝึกท่าลุก-นั่งเพิ่ม', 'Below the norm — practise sit-to-stand more'),
    tugTitle: t('ลุกเดินจับเวลา (TUG)', 'Timed Up and Go (TUG)'),
    tugChartTitle: t('เวลาที่ใช้ในการลุกเดิน (วินาที)', 'Timed Up and Go (seconds)'),
    tugInstructions: t('ลุกจากเก้าอี้ เดินไปข้างหน้า 3 เมตร เลี้ยวกลับ เดินกลับมานั่ง จับเวลาตั้งแต่เริ่มลุกจนนั่งลง', 'Stand up from the chair, walk 3 metres, turn around, walk back and sit down. Time it from standing to sitting.'),
    tugNotSaved: t('จับเวลาไม่สมบูรณ์ จึงไม่ได้บันทึก กรุณากดเริ่มแล้วทดสอบใหม่อีกครั้ง', 'That timing was not complete, so it was not saved. Press start and do the test again.'),
    tugPass: t('อยู่ในเกณฑ์ปกติ', 'Within the normal range'),
    tugSlow: t('ใช้เวลา 12 วินาทีขึ้นไป แปลว่าเสี่ยงล้มมากขึ้น ควรบอกแพทย์', 'Taking 12 seconds or more means falls are more likely. Tell your doctor.'),
    startTimer: t('เริ่มจับเวลา', 'Start'),
    stopTimer: t('หยุด', 'Stop'),
    recordResult: t('บันทึกผล', 'Save result'),
    seconds: t('วินาที', 'seconds'),
    reps: t('ครั้ง', 'times'),
    adherenceTitle: t('ความสม่ำเสมอในการใช้ยา', 'Medication adherence'),
    adherenceChartTitle: t('จำนวนครั้งที่ได้รับยาในแต่ละเดือน', 'Doses recorded per month'),
    adherenceStreak: t('ต่อเนื่อง', 'Streak'),
    days: t('วัน', 'days'),

    monthlyCheckinTitle: t('บันทึกอาการประจำเดือน', 'Monthly Check-in'),
    checkinStepFalls: t('เดือนนี้ท่านล้มหรือไม่', 'Have you fallen this month?'),
    checkinStepFallsHelp: t('นับรวมทุกครั้งที่เสียหลักจนล้มลงกับพื้น แม้ไม่บาดเจ็บ', 'Count every time you ended up on the ground, even without injury'),
    checkinStepMed: t('เดือนนี้ท่านใช้ยาได้ครบตามกำหนดหรือไม่', 'Did you take your medication as scheduled this month?'),
    checkinStepMedMissed: t('มีบางครั้งที่ลืม', 'I missed some doses'),
    checkinStepMedOk: t('ครบตามกำหนด', 'Yes, all of them'),
    checkinStepHeight: t('ถึงกำหนดวัดส่วนสูงแล้ว', 'It is time to measure your height'),
    checkinStepHeightSkip: t('ยังไม่ได้วัด ขอข้ามไปก่อน', 'Skip for now'),
    checkinStepSelfTest: t('ถึงกำหนดทดสอบความแข็งแรงแล้ว', 'It is time for your self-tests'),
    checkinStepSelfTestGo: t('ไปทำแบบทดสอบ', 'Go to the tests'),
    checkinDone: t('บันทึกเรียบร้อยแล้ว', 'Check-in complete'),
    checkinDoneBody: t('เก็บบันทึกของเดือนนี้ไว้แล้ว แล้วพบกันเดือนหน้า', 'This month is recorded. See you next month.'),
    checkinFallLogged: t('บันทึกการล้มแล้ว และปรับระดับการออกกำลังกายให้ปลอดภัยขึ้น', 'The fall is recorded, and your exercise level has been made safer'),
    checkinMissedAdvice: t('การใช้ยาไม่ต่อเนื่องทำให้ยาได้ผลน้อยลง หากมีปัญหาเรื่องการใช้ยา กรุณาแจ้งแพทย์', 'Missed doses make the medicine work less well. Please tell your doctor if you are having trouble taking it.'),
    step: t('ขั้นที่', 'Step'),
    of: t('จาก', 'of'),
    skip: t('ข้าม', 'Skip'),
    finish: t('เสร็จสิ้น', 'Finish'),

    alertTitle: t('เมื่อไรต้องรีบพบแพทย์', 'When to get help urgently'),
    alertIntro: t('หากมีอาการเหล่านี้ อย่ารอ ให้ติดต่อตามคำแนะนำในแต่ละข้อทันที', 'If you have any of these, do not wait — follow the action shown for that item straight away.'),
    alertSeverityCritical: t('ฉุกเฉิน', 'Emergency'),
    alertSeveritySerious: t('ด่วน', 'Urgent'),
    alertBackPain: t('ปวดหลังรุนแรงทันทีทันใด โดยเฉพาะหลังล้ม ไอแรง ๆ หรือยกของ', 'Sudden severe back pain, especially after a fall, a hard cough, or lifting'),
    alertBackPainAction: t('อาจเป็นกระดูกสันหลังยุบ ให้นอนพักและติดต่อโรงพยาบาลภายในวันนี้', 'This can be a spinal fracture — rest and contact the hospital today'),
    alertHipPain: t('ปวดสะโพกหรือขาหนีบ ยืนหรือลงน้ำหนักไม่ได้หลังล้ม', 'Hip or groin pain and you cannot stand or bear weight after a fall'),
    alertHipPainAction: t('อาจเป็นกระดูกสะโพกหัก อย่าฝืนลุกเดิน โทร 1669 ทันที', 'This can be a hip fracture — do not try to walk, call 1669 now'),
    alertHeadInjury: t('ศีรษะกระแทก หรือล้มขณะใช้ยาละลายลิ่มเลือด/ยาต้านเกล็ดเลือด', 'A knock to the head, or a fall while on blood thinners'),
    alertHeadInjuryAction: t('เสี่ยงเลือดออกในสมอง โทร 1669 หรือไปห้องฉุกเฉินทันที', 'Risk of bleeding in the brain — call 1669 or go to the emergency room now'),
    alertNeuro: t('ขาชาหรืออ่อนแรง เดินเซผิดปกติ หรือกลั้นปัสสาวะ/อุจจาระไม่ได้', 'Numb or weak legs, unsteady walking, or loss of bladder or bowel control'),
    alertNeuroAction: t('อาจมีการกดทับเส้นประสาทไขสันหลัง โทร 1669 ทันที', 'The spinal nerves may be compressed — call 1669 now'),
    alertCallClinic: t('โทรโรงพยาบาล', 'Call the hospital'),
    alertCallEms: t('โทร 1669 (ฉุกเฉิน)', 'Call 1669 (emergency)'),
    alertAfterFall: t('ท่านเพิ่งบันทึกว่าล้มและบาดเจ็บ กรุณาอ่านรายการด้านล่างและติดต่อตามคำแนะนำ', 'You have just recorded a fall with injury. Please read the list below and follow the action shown.'),
    learnWhatIsTitle: t('โรคกระดูกพรุนคืออะไร', 'What is osteoporosis?'),
    learnTScoreTitle: t('ค่า T-score หมายถึงอะไร', 'What does the T-score mean?'),
    learnTScoreBody: t('T-score คือตัวเลขที่บอกว่ากระดูกของท่านแน่นแค่ไหน เทียบกับคนหนุ่มสาวที่กระดูกปกติ ตั้งแต่ -1 ขึ้นไปคือปกติ ระหว่าง -1 ถึง -2.5 คือเริ่มบาง และ -2.5 หรือต่ำกว่าคือกระดูกพรุน', 'The T-score is a number that says how solid your bones are, compared with a healthy young adult. Above -1 is normal. Between -1 and -2.5 means thinning. Minus 2.5 or lower means osteoporosis.'),
    learnMedMattersTitle: t('ทำไมการใช้ยาต่อเนื่องจึงสำคัญ', 'Why staying on your medication matters'),
    learnMedMattersBody: t('ยารักษากระดูกพรุนช่วยลดโอกาสกระดูกหักได้จริง แต่ต้องใช้ต่อเนื่องจึงได้ผล ยาบางชนิดโดยเฉพาะยาฉีดเดโนซูแมบ ถ้าหยุดเองอาจทำให้กระดูกสันหลังหักหลายข้อพร้อมกัน ต้องปรึกษาแพทย์ก่อนหยุดยาเสมอ', 'Medicine for thin bones really does lower the chance of a break, but only if you keep taking it. Stopping some medicines on your own, especially denosumab injections, can break several bones in the back at once. Always ask your doctor first.'),
    learnExpectTitle: t('ควรคาดหวังผลอย่างไร', 'What to expect'),
    learnExpectBody: t('การดูแลอย่างต่อเนื่องช่วยลดโอกาสล้มและกระดูกหักได้มาก แต่ไม่ได้แปลว่าจะไม่หักเลย และไม่ได้ทำให้กระดูกกลับไปแข็งแรงเหมือนตอนหนุ่มสาว เป้าหมายคือใช้ชีวิตได้ตามปกติและแข็งแรงที่สุดเท่าที่ทำได้', 'Looking after yourself steadily lowers the chance of falls and breaks a great deal. It does not mean a break can never happen, and it does not make your bones young again. The aim is to stay as strong as you can and carry on with normal life.'),

    resTopfTitle: t('มูลนิธิโรคกระดูกพรุนแห่งประเทศไทย', 'Thai Osteoporosis Foundation'),
    resTopfDesc: t('แนวทางการดูแลรักษาโรคกระดูกพรุนฉบับภาษาไทย', 'Thai-language guidance on osteoporosis care'),
    resOtagoTitle: t('โปรแกรมออกกำลังกาย Otago', 'Otago Exercise Programme'),
    resOtagoDesc: t('โปรแกรมออกกำลังกายที่บ้านซึ่งมีหลักฐานว่าช่วยลดการล้มในผู้สูงอายุ', 'Home exercise programme with strong evidence for reducing falls in older adults'),
    resSteadiTitle: t('แนวทางประเมินความเสี่ยงล้ม STEADI', 'STEADI Fall Risk Guidance'),
    resSteadiDesc: t('เครื่องมือประเมินและลดความเสี่ยงการล้มจาก CDC', 'Tools from the CDC for checking and reducing fall risk'),
    resWhoTitle: t('องค์การอนามัยโลก', 'World Health Organization'),
    resWhoDesc: t('ข้อมูลสุขภาพกระดูกและการป้องกันการล้มระดับสากล', 'International guidance on bone health and preventing falls'),

    navKnowledge: t('ความรู้', 'Learn'),
    tabTitleKnowledge: t('ความรู้เรื่องกระดูกพรุน', 'Learn About Osteoporosis'),

    reminderTitle: t('ใกล้ถึงกำหนดยาแล้ว', 'Your next dose is coming up'),
    reminderDaysLeft: t('อีก {n} วันถึงกำหนด', '{n} days to go'),
    reminderDueToday: t('ถึงกำหนดวันนี้', 'Due today'),
    reminderOverdue: t('เลยกำหนดมาแล้ว {n} วัน', 'Overdue by {n} days'),
    reminderBody: t('เตรียมนัดหมายหรือเตรียมยาให้พร้อม หากเป็นยาฉีดที่โรงพยาบาล ควรโทรยืนยันนัดล่วงหน้า', 'Get your appointment or your medicine ready. If it is an injection at the hospital, phone ahead to confirm your appointment.'),
    reminderEnableNotifications: t('เปิดแจ้งเตือนบนโทรศัพท์', 'Turn on phone reminders'),
    reminderNotificationsOn: t('เปิดแจ้งเตือนบนโทรศัพท์แล้ว', 'Phone reminders are on'),
    reminderNotificationsBlocked: t('โทรศัพท์ปิดการแจ้งเตือนไว้ ให้ใช้วิธีเพิ่มลงปฏิทินแทน', 'Notifications are blocked on this phone — use the calendar reminder instead'),
    reminderAddCalendar: t('ตั้งเตือนในปฏิทินโทรศัพท์', 'Set a calendar reminder'),
    reminderCalendarNote: t('ปฏิทินจะเตือนล่วงหน้า 7 วัน และเตือนซ้ำในวันนัด', 'Your calendar will remind you 7 days ahead, and again on the day'),
    reminderDismiss: t('รับทราบแล้ว', 'Got it'),
    reminderNotificationBody: t('ถึงกำหนดยารักษากระดูกพรุนของท่านในอีก 1 สัปดาห์', 'Your osteoporosis medication is due in one week'),

    homeCountdownTitle: t('นับถอยหลังถึงยาครั้งถัดไป', 'Countdown to your next dose'),
    homeCountdownDays: t('วัน', 'days'),
    homeCountdownToday: t('วันนี้', 'Today'),
    homeCountdownOverdue: t('เลยกำหนด', 'Overdue'),

    bmdTitle: t('ค่าความหนาแน่นกระดูก (BMD)', 'Bone Density (BMD)'),
    bmdIntro: t('ทุกครั้งที่ไปตรวจความหนาแน่นกระดูก ให้จดค่า T-score จากใบผลมาใส่ไว้ที่นี่ จะได้เห็นว่าดีขึ้นหรือแย่ลง', 'Each time you have a bone scan, copy the T-score from the report into here. Then you can see whether it is getting better or worse.'),
    bmdSpine: t('กระดูกสันหลัง', 'Spine'),
    bmdHip: t('สะโพก', 'Hip'),
    bmdScanDate: t('วันที่ตรวจ', 'Scan date'),
    bmdAdd: t('บันทึกผลตรวจ', 'Save this scan'),
    bmdChartTitle: t('แนวโน้มค่าความหนาแน่นกระดูก', 'Bone density over time'),
    bmdNoData: t('ยังไม่มีผลตรวจที่บันทึกไว้', 'No scan results recorded yet'),
    bmdHigherBetter: t('ค่ายิ่งสูงยิ่งดี', 'Higher is better'),
    bmdLatestScan: t('ผลตรวจล่าสุด', 'Latest scan'),

    chartChangeSince: t('เปลี่ยนแปลงจากครั้งแรก', 'Change since the first record'),
    chartTrendUp: t('เพิ่มขึ้น', 'increased'),
    chartTrendDown: t('ลดลง', 'decreased'),
    chartTrendFlat: t('เท่าเดิม', 'unchanged'),

    syncTitle: t('การส่งข้อมูลให้โรงพยาบาล', 'Sending data to the hospital'),
    syncPending: t('ข้อมูลที่รอส่ง', 'Waiting to send'),
    syncItems: t('รายการ', 'records'),
    syncAllSent: t('ส่งข้อมูลครบแล้ว', 'Everything has been sent'),
    syncRejectedLabel: t('ข้อมูลที่ระบบไม่รับ', 'Not accepted by the hospital system'),
    syncFooterOtherDevice: t('เลข HN นี้ลงทะเบียนไว้กับโทรศัพท์เครื่องอื่นแล้ว ข้อมูลจากเครื่องนี้ยังเก็บไว้และยังไม่ได้ส่ง กรุณาแจ้งเจ้าหน้าที่โรงพยาบาล', 'This HN is already registered on another phone. Records from this phone are kept here and have not been sent. Please tell the hospital staff.'),
    syncFooterDetailsMismatch: t('ปีเกิดหรือเพศในเครื่องนี้ไม่ตรงกับที่ลงทะเบียนไว้กับเลข HN นี้ ข้อมูลยังเก็บไว้ในเครื่องและยังไม่ได้ส่ง กรุณาตรวจว่ากรอกเลข HN ถูกต้อง หรือแจ้งเจ้าหน้าที่โรงพยาบาล', 'The year of birth or sex on this phone does not match the registration for this HN. Records are kept here and have not been sent. Please check that the HN is right, or tell the hospital staff.'),
    syncFooterWrongHn: t('โรงพยาบาลแจ้งว่าเลข HN นี้ไม่ใช่ของท่าน ข้อมูลยังเก็บไว้ในเครื่อง กรุณาตรวจเลข HN แล้วเปลี่ยนให้ถูกต้อง', 'The hospital says this HN is not yours. Your records are kept on this phone. Please check your HN and change it.'),
    registerConfirmTitle: t('ตรวจเลข HN อีกครั้ง', 'Check your HN once more'),
    registerConfirmHint: t('ดูให้ตรงกับบัตรโรงพยาบาลหรือใบนัด ถ้ากรอกผิด ผลของท่านจะไปอยู่กับผู้ป่วยคนอื่น', 'Compare it with your hospital card or appointment slip. A wrong HN would put your results with another patient.'),
    registerConfirmYes: t('ถูกต้อง ลงทะเบียน', 'Correct, register'),
    registerConfirmEdit: t('แก้ไข', 'Edit'),
    hnChangeLink: t('กรอกเลข HN ผิด? เปลี่ยนเลข HN', 'Wrong HN? Change it'),
    detailsChangeLink: t('ปีเกิดหรือเพศผิด? แก้ไข', 'Wrong year of birth or sex? Correct it'),
    detailsChangeButton: t('แก้ไขปีเกิดหรือเพศ', 'Correct year of birth or sex'),
    detailsChangeTitle: t('แก้ไขปีเกิดหรือเพศ', 'Correct your year of birth or sex'),
    detailsChangeBody: t('ข้อมูลทั้งหมดในเครื่องยังอยู่ ใช้ปีเกิดและเพศให้ตรงกับที่โรงพยาบาลมี แอปจะส่งข้อมูลที่ถูกต้องให้โรงพยาบาล', 'Everything on this phone is kept. Use the year of birth and sex the hospital has; the app sends the corrected details.'),
    detailsChangeSame: t('ข้อมูลเหมือนเดิม ไม่ต้องแก้ไข', 'Nothing has changed'),
    detailsChangeConfirmYes: t('ถูกต้อง บันทึก', 'Correct, save'),
    detailsChangeDone: t('แก้ไขปีเกิดหรือเพศแล้ว', 'Year of birth and sex corrected'),
    hnChangeButton: t('เปลี่ยนเลข HN', 'Change HN'),
    hnChangeTitle: t('เปลี่ยนเลข HN', 'Change your HN'),
    hnChangeBody: t('ข้อมูลทั้งหมดในเครื่องยังอยู่ แอปจะแจ้งโรงพยาบาลว่าเลขเดิมกรอกผิด แล้วส่งข้อมูลทั้งหมดใหม่ภายใต้เลขที่ถูกต้อง', 'Everything on this phone is kept. The app tells the hospital the old HN was a mistake, then sends all your records again under the right one.'),
    hnChangeCurrent: t('เลข HN ตอนนี้', 'HN now'),
    hnChangeNew: t('เลข HN ที่ถูกต้อง', 'The right HN'),
    hnChangeSame: t('เป็นเลขเดิม ไม่ต้องเปลี่ยน', 'That is the HN you already have'),
    hnChangeCheck: t('ตรวจสอบ', 'Check'),
    hnChangeConfirmYes: t('ถูกต้อง เปลี่ยนเลข HN', 'Correct, change my HN'),
    hnChangeDone: t('เปลี่ยนเลข HN แล้ว กำลังส่งข้อมูลทั้งหมดใหม่', 'HN changed. Sending all your records again.'),
    syncFooterRevoked: t('เจ้าหน้าที่โรงพยาบาลหยุดรับข้อมูลจากโทรศัพท์เครื่องนี้แล้ว ข้อมูลยังเก็บไว้ในเครื่อง หากต้องการส่งต่อ กรุณาติดต่อเจ้าหน้าที่', 'The hospital staff have stopped taking records from this phone. They are kept here; please contact the staff if you want to send them.'),
    syncFooterNeedsConsent: t('ข้อมูลจะยังไม่ส่งให้โรงพยาบาลจนกว่าท่านจะยืนยันความยินยอม', 'Records will not be sent to the hospital until you confirm your consent'),
    syncFooterConsentButton: t('ยืนยันความยินยอม', 'Confirm consent'),
    reconsentTitle: t('ขอให้ท่านยืนยันความยินยอมอีกครั้ง', 'Please confirm your consent again'),
    reconsentBody: t('แอปเพิ่มการป้องกันข้อมูลของท่าน ก่อนส่งข้อมูลให้โรงพยาบาลต่อ กรุณาอ่านและยืนยันความยินยอมด้านล่างอีกครั้ง ข้อมูลที่บันทึกไว้ในเครื่องยังอยู่ครบ', 'The app now protects your records better. Before it sends them to the hospital again, please read and confirm the consent below. Everything saved on this phone is still here.'),
    reconsentConfirm: t('ยืนยันและส่งข้อมูลต่อ', 'Confirm and keep sending'),
    reconsentLater: t('ไว้ภายหลัง', 'Not now'),
    valueOutOfRange: t('ค่านี้อยู่นอกช่วงที่เป็นไปได้ กรุณาตรวจสอบอีกครั้ง', 'This value is outside the possible range. Please check it again.'),
    resetWarnDevice: t('หากลงทะเบียนใหม่ด้วยเลข HN เดิม ให้ใช้ปีเกิดและเพศเดิม ข้อมูลจึงจะส่งต่อได้', 'If you register again with the same HN, use the same year of birth and sex so your records can still be sent.'),
    framedNotice: t('เพื่อความปลอดภัยของข้อมูล แอปนี้เปิดได้เฉพาะในหน้าต่างของแอปเอง', 'To keep your records safe, this app only opens in its own window'),
    framedOpen: t('เปิดแอป', 'Open the app'),
    syncLastOk: t('ส่งสำเร็จล่าสุด', 'Last sent successfully'),
    syncLastError: t('ปัญหาล่าสุด', 'Last problem'),
    syncNever: t('ยังไม่เคยส่งสำเร็จ', 'Nothing has been sent yet'),
    syncSendNow: t('ลองส่งเดี๋ยวนี้', 'Try sending now'),
    syncSending: t('กำลังส่ง...', 'Sending...'),

    resetTitle: t('เริ่มกรอกข้อมูลใหม่', 'Start over'),
    resetBody: t('ลบข้อมูลทั้งหมดในเครื่องนี้ แล้วเริ่มลงทะเบียนใหม่ตั้งแต่ต้น ข้อมูลที่ส่งให้โรงพยาบาลแล้วจะยังคงอยู่', 'Erase everything stored on this phone and register again from the start. Data already sent to the hospital is not affected.'),
    resetButton: t('ล้างข้อมูลและเริ่มใหม่', 'Erase and start over'),
    resetConfirmQuestion: t('ยืนยันลบข้อมูลทั้งหมดในเครื่องนี้หรือไม่', 'Erase everything stored on this phone?'),
    resetConfirmYes: t('ใช่ ลบและเริ่มใหม่', 'Yes, erase and start over'),
    resetWarnUnsent: t('ยังมีข้อมูลที่ยังไม่ได้ส่งให้โรงพยาบาล หากลบตอนนี้ข้อมูลนั้นจะหายไป', 'Some records have not reached the hospital yet. Erasing now will lose them.'),

    footerDoctorLabel: t('แพทย์ผู้ดูแล', 'Your doctor'),

    drugDuration: t('ใช้ยานี้มาแล้ว', 'You have been on this medicine for'),
    drugMonthsUnit: t('เดือน', 'months'),
    drugLessThanMonth: t('น้อยกว่า 1 เดือน', 'less than a month'),
    drugDosesReceived: t('ได้รับยาแล้ว', 'Doses received'),
    drugDosesUnit: t('ครั้ง', 'doses'),
    drugInjectionsUnit: t('เข็ม', 'injections'),
    drugCourseProgress: t('เข็มถัดไปคือเข็มที่ {n} จากทั้งหมด {total} เข็ม', 'Your next injection is number {n} of {total}'),
    drugCourseComplete: t('ครบชุดการรักษา {total} เข็มแล้ว ควรปรึกษาแพทย์เรื่องยาที่จะใช้ต่อ เพื่อรักษาผลที่ได้ไว้', 'You have completed all {total} injections. Ask your doctor which medicine follows, so the benefit is not lost.'),
    drugHistoryTitle: t('ยาที่เคยใช้มาก่อน', 'Medicines you used before'),
    drugHistoryEmpty: t('ยังไม่เคยเปลี่ยนยา', 'You have not changed medicine yet'),
    drugHistoryPeriod: t('รวม {n} เดือน', '{n} months in total'),

    foodCalciumKnowledgeBody: t('ร่างกายต้องการแคลเซียมทุกวัน และอาหารไทยหลายอย่างก็มีแคลเซียมสูง', 'Your body needs calcium every day, and many everyday Thai foods are rich in it.'),
    foodAvoidBody: t('ของบางอย่างทำให้กระดูกบางเร็วขึ้น ควรลดหรือเลี่ยง', 'Some things make bone thin out faster. It helps to cut down or avoid them.'),

    learnScreeningTitle: t('ใครควรตรวจความหนาแน่นกระดูก (DXA)', 'Who should have a bone density scan'),
    learnScreeningBody: t('โดยทั่วไปแนะนำให้ตรวจในกลุ่มต่อไปนี้ แต่แพทย์ผู้ดูแลจะเป็นผู้ตัดสินใจร่วมกับท่าน', 'A scan is usually advised for the people below, though your own doctor decides this with you.'),

    registerYearBEHint: t('เลื่อนขึ้นลง หรือแตะปี พ.ศ. ที่ท่านเกิด', 'Scroll, or tap the Buddhist-era year you were born'),
    registerYearReadout: t('เกิดปี พ.ศ. {be} · อายุ {age} ปี', 'Born {be} B.E. ({ce}) · age {age}'),
    registerYearRequired: t('กรุณาเลือกปีเกิด', 'Please choose your year of birth'),
    registerYearInvalidBE: t('กรุณากรอกปีเกิดเป็น พ.ศ. เช่น 2495', 'Please enter the year of birth in the Buddhist era, for example 2495'),
    registerHNRequiredOnly: t('กรุณากรอกเลขประจำตัวผู้ป่วย (HN)', 'Please enter your hospital number (HN)'),
    registerAgeRange: t('แอปนี้สำหรับผู้ที่มีอายุ 18 ปีขึ้นไป กรุณาตรวจสอบปีเกิดอีกครั้ง', 'This app is for people aged 18 and over. Please check the year of birth.'),
    registerHNInvalid: t('เลข HN ใช้ได้เฉพาะตัวเลข ตัวอักษรภาษาอังกฤษ และเครื่องหมาย - หรือ / ไม่เกิน 20 ตัว', 'An HN may only contain digits, English letters, "-" and "/", up to 20 characters'),
    headerHnLabel: t('HN', 'HN'),

    bmdPreviousResults: t('ผลตรวจที่ผ่านมา', 'Previous results'),
    bmdThresholdOsteoporosis: t('กระดูกพรุน -2.5', 'Osteoporosis -2.5'),
    bmdEnterTScores: t('กรอกค่า T-score จากใบผลตรวจ DXA', 'Enter the T-scores from your DXA report'),
    bmdUpdatedStatus: t('บันทึกแล้ว และปรับสถานะกระดูกให้ตามผลล่าสุด', 'Saved, and your bone status has been updated from this result'),

    syncFooterPending: t('มีข้อมูล {n} รายการรอส่งให้โรงพยาบาล', '{n} records are waiting to reach the hospital'),
    syncFooterRejected: t('มีข้อมูล {n} รายการที่ระบบของโรงพยาบาลไม่รับ ข้อมูลยังเก็บไว้ในเครื่อง กรุณาแจ้งเจ้าหน้าที่', '{n} records were not accepted by the hospital system. They are kept on this phone; please tell the hospital staff'),
    syncFooterRetry: t('ลองส่งเดี๋ยวนี้', 'Try sending now'),

    save: t('บันทึก', 'Save'),
    cancel: t('ยกเลิก', 'Cancel'),
    back: t('ย้อนกลับ', 'Back'),
    offlineNotice: t('ขณะนี้ไม่มีอินเทอร์เน็ต แอปจะส่งข้อมูลให้เองเมื่อกลับมาออนไลน์', 'You are offline — your data will be sent automatically when you reconnect')
  };


  var LISTS = {
    learnScreening: [
      t('ผู้หญิงอายุ 65 ปีขึ้นไป และผู้ชายอายุ 70 ปีขึ้นไป ควรตรวจทุกคน', 'Every woman aged 65 and over, and every man aged 70 and over'),
      t('ผู้หญิงที่หมดประจำเดือนแล้วแต่อายุยังไม่ถึง 65 ปี ถ้ามีน้ำหนักตัวน้อย สูบบุหรี่ ดื่มเหล้าจัด หรือพ่อแม่เคยสะโพกหัก', 'Women past the menopause but under 65, if they are underweight, smoke, drink a lot, or a parent broke a hip'),
      t('ผู้ชายอายุ 50-69 ปี ที่มีปัจจัยเสี่ยงแบบเดียวกัน', 'Men aged 50 to 69 with those same risks'),
      t('ใครก็ตามที่อายุเกิน 50 ปี แล้วกระดูกหักจากการล้มเบา ๆ', 'Anyone over 50 who has broken a bone in a small fall'),
      t('คนที่รับประทานยาสเตียรอยด์ติดต่อกันตั้งแต่ 3 เดือนขึ้นไป', 'Anyone taking steroid tablets for 3 months or more'),
      t('คนที่ส่วนสูงลดลงตั้งแต่ 2 เซนติเมตร หรือหลังค่อมผิดปกติ', 'Anyone who has lost 2 cm or more in height, or whose back has become rounded'),
      t('คนที่มีโรคที่ทำให้กระดูกบาง เช่น ไทรอยด์เป็นพิษ หรือลำไส้ดูดซึมอาหารไม่ดี', 'Anyone with an illness that thins bone, such as an overactive thyroid or a gut that does not absorb food well')
    ],
  };

  function parseYMD(s) {
    var parts = String(s).split('-');
    return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  }

  function formatYMD(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDaysSafe(dateStr, days) {
    var d = parseYMD(dateStr);
    d.setDate(d.getDate() + days);
    return formatYMD(d);
  }

  function addMonthsSafe(dateStr, months) {
    var d = parseYMD(dateStr);
    var targetYear = d.getFullYear();
    var targetMonth = d.getMonth() + months;
    while (targetMonth > 11) { targetMonth -= 12; targetYear += 1; }
    while (targetMonth < 0) { targetMonth += 12; targetYear -= 1; }
    var daysInTargetMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
    return formatYMD(new Date(targetYear, targetMonth, Math.min(d.getDate(), daysInTargetMonth)));
  }

  function daysBetween(dateStrA, dateStrB) {
    return Math.round((parseYMD(dateStrB).getTime() - parseYMD(dateStrA).getTime()) / 86400000);
  }

  var BUDDHIST_ERA_OFFSET = 543;

  function normalizeBirthYear(yearOfBirth) {
    var year = parseInt(yearOfBirth, 10);
    if (isNaN(year)) return null;
    if (year > 2200) return year - BUDDHIST_ERA_OFFSET;
    return year;
  }

  function deriveAge(yearOfBirth, todayYear) {
    var year = normalizeBirthYear(yearOfBirth);
    if (year === null) return null;
    var reference = todayYear || new Date().getFullYear();
    var age = reference - year;
    if (age < 0 || age > 130) return null;
    return age;
  }

  var BONE_STATUS = {
    UNKNOWN: 'unknown',
    NORMAL: 'normal',
    OSTEOPENIA: 'osteopenia',
    OSTEOPOROSIS: 'osteoporosis',
    SEVERE: 'severeOsteoporosis'
  };

  var T_SCORE_NORMAL = -1.0;
  var T_SCORE_OSTEOPOROSIS = -2.5;
  var MAJOR_FRACTURE_SITES = ['hip', 'spine'];

  /**
   * Bone status is a diagnosis, so it rests only on bone density and
   * fracture history. Age, steroids and falls raise fracture *risk* and
   * belong to the fall-risk and fracture-risk pictures, not to this label.
   *
   * A hip or vertebral fragility fracture counts as osteoporosis on
   * clinical grounds whatever the density reading says.
   */
  function resolveBoneStatus(profile) {
    profile = profile || {};
    var fracture = !!profile.priorFragilityFracture;
    var majorFracture = fracture && MAJOR_FRACTURE_SITES.indexOf(profile.fractureSite) !== -1;
    var tScore = typeof profile.tScore === 'number' ? profile.tScore : null;

    if (majorFracture) return BONE_STATUS.SEVERE;
    if (tScore !== null && tScore <= T_SCORE_OSTEOPOROSIS) {
      return fracture ? BONE_STATUS.SEVERE : BONE_STATUS.OSTEOPOROSIS;
    }
    if (fracture) return BONE_STATUS.OSTEOPOROSIS;
    if (tScore === null) return BONE_STATUS.UNKNOWN;
    if (tScore >= T_SCORE_NORMAL) return BONE_STATUS.NORMAL;
    return BONE_STATUS.OSTEOPENIA;
  }

  var FALL_RISK = { LOW: 'low', MODERATE: 'moderate', HIGH: 'high' };

  /**
   * Fall risk follows the STEADI pattern: screen on falls, unsteadiness and
   * worry about falling, then grade on how many falls, whether one caused
   * injury, and objective gait speed (TUG).
   */
  function resolveFallRisk(profile, history) {
    profile = profile || {};
    history = history || {};
    var falls = profile.fallsLast12mo || 0;
    var injuriousFall = !!profile.fallWithInjury;
    var tug = history.tugSeconds;
    var slowTug = typeof tug === 'number' && tug >= TUG_THRESHOLD_SECONDS;

    if (falls >= 2 || injuriousFall || slowTug) return FALL_RISK.HIGH;
    if (falls === 1 || profile.feelsUnsteady || profile.fearOfFalling || profile.walksWithAid) return FALL_RISK.MODERATE;
    return FALL_RISK.LOW;
  }

  function defaultBalanceLevelForProfile(profile, fallRisk) {
    profile = profile || {};
    var risk = fallRisk || resolveFallRisk(profile, {});
    if (risk === FALL_RISK.HIGH || profile.walksWithAid) return 1;
    return 2;
  }

  var CHAIR_STAND_NORMS = {
    male: [
      { minAge: 60, maxAge: 64, minReps: 14 },
      { minAge: 65, maxAge: 69, minReps: 12 },
      { minAge: 70, maxAge: 74, minReps: 12 },
      { minAge: 75, maxAge: 79, minReps: 11 },
      { minAge: 80, maxAge: 84, minReps: 10 },
      { minAge: 85, maxAge: 89, minReps: 8 },
      { minAge: 90, maxAge: 200, minReps: 7 }
    ],
    female: [
      { minAge: 60, maxAge: 64, minReps: 12 },
      { minAge: 65, maxAge: 69, minReps: 11 },
      { minAge: 70, maxAge: 74, minReps: 10 },
      { minAge: 75, maxAge: 79, minReps: 10 },
      { minAge: 80, maxAge: 84, minReps: 9 },
      { minAge: 85, maxAge: 89, minReps: 8 },
      { minAge: 90, maxAge: 200, minReps: 4 }
    ]
  };

  function chairStandNorm(age, sex) {
    var table = CHAIR_STAND_NORMS[sex === 'male' ? 'male' : 'female'];
    for (var i = 0; i < table.length; i++) {
      if (age >= table[i].minAge && age <= table[i].maxAge) return table[i].minReps;
    }
    return age < 60 ? table[0].minReps : table[table.length - 1].minReps;
  }

  function meetsChairStandNorm(age, sex, reps) {
    return reps >= chairStandNorm(age, sex);
  }

  var TUG_THRESHOLD_SECONDS = 12;
  // The range the Sheet accepts. Outside it the timer was not timing a walk:
  // Stop pressed too soon after Start, or the timer left running.
  function isUsableTUG(seconds) {
    return typeof seconds === 'number' && seconds >= 4 && seconds <= 300;
  }
  function meetsTUG(seconds) {
    return isUsableTUG(seconds) && seconds < TUG_THRESHOLD_SECONDS;
  }

  var SELF_TEST_FRESH_DAYS = 90;
  var LEVEL_SETTLE_DAYS = 28;

  function canAdvanceBalanceLevel(history) {
    history = history || {};
    var today = history.today || formatYMD(new Date());
    if ((history.fallsLast4Weeks || 0) > 0) return false;
    if (typeof history.age !== 'number' || !history.sex) return false;
    if (typeof history.chairStandReps !== 'number' || !meetsChairStandNorm(history.age, history.sex, history.chairStandReps)) return false;
    if (!meetsTUG(history.tugSeconds)) return false;
    if (!history.lastSelfTestDate || daysBetween(history.lastSelfTestDate, today) > SELF_TEST_FRESH_DAYS) return false;
    if (!history.levelSetDate || daysBetween(history.levelSetDate, today) < LEVEL_SETTLE_DAYS) return false;
    return true;
  }

  function resolveBalanceLevel(profile, history) {
    profile = profile || {};
    history = history || {};
    var fallRisk = history.fallRisk || resolveFallRisk(profile, history);

    if (!history.currentLevel) return defaultBalanceLevelForProfile(profile, fallRisk);
    if ((history.fallsLast4Weeks || 0) > 0) return Math.max(1, history.currentLevel - 1);
    if (history.currentLevel < 3 && canAdvanceBalanceLevel(history)) return history.currentLevel + 1;
    return history.currentLevel;
  }

  /**
   * Each medicine carries the schedules it is actually prescribed on. The oral
   * bisphosphonates are why: alendronate is usually weekly but also comes
   * daily, risedronate comes daily, weekly and monthly, and ibandronate is
   * monthly only. A patient has to be able to pick the one they were given.
   *
   * The first schedule is the default, and a medicine with only one shows no
   * choice at all.
   */
  var MED_CLASSES = [
    {
      id: 'alendronate',
      icon: '💊', photo: 'media/meds/alendronate.jpg', careImage: 'oral_bisphosphonate',
      name: t('ยาเม็ดอะเลนโดรเนต', 'Alendronate tablet'),
      route: t('ยาเม็ด รับประทานเองที่บ้าน', 'Tablet, taken at home'),
      dentalCare: true,
      schedules: [
        { id: 'weekly', cadenceType: 'days', intervalDays: 7, label: t('สัปดาห์ละครั้ง (70 มก.)', 'Once a week (70mg)') },
        { id: 'daily', cadenceType: 'days', intervalDays: 1, label: t('ทุกวัน (10 มก.)', 'Every day (10mg)') }
      ],
      whatItDoes: t('ชะลอการสลายของเนื้อกระดูก ทำให้กระดูกแข็งแรงขึ้นและลดโอกาสกระดูกหัก', 'Slows down the breakdown of bone, making it stronger and less likely to break.'),
      instructions: t('รับประทานตอนเช้าขณะท้องว่างทันทีหลังตื่นนอน พร้อมน้ำเปล่า 1 แก้วเต็ม (ห้ามใช้ชา กาแฟ นม หรือน้ำผลไม้) หลังรับประทานยาให้นั่งหรือยืนตัวตรงอย่างน้อย 30 นาที ห้ามนอนราบ และรออย่างน้อย 30 นาทีก่อนรับประทานอาหาร ยาอื่น หรือแคลเซียม', 'Take it first thing in the morning on an empty stomach with a full glass of plain water — not tea, coffee, milk or juice. Stay sitting or standing upright for at least 30 minutes, do not lie down, and wait at least 30 minutes before food, other medicines or calcium.'),
      missedDose: t('ถ้าลืมแบบสัปดาห์ละครั้ง ให้รับประทานในเช้าวันถัดไป 1 เม็ด แล้วกลับไปใช้วันเดิมของสัปดาห์ถัดไป ถ้าลืมแบบทุกวัน ให้ข้ามมื้อนั้นไปเลย ห้ามรับประทาน 2 เม็ดในวันเดียวกัน', 'On the weekly dose, take one tablet the next morning, then go back to your usual day. On the daily dose, skip the one you missed. Never take two tablets on the same day.'),
      sideEffects: t('อาจแสบร้อนกลางอก กลืนลำบาก หรือปวดท้องได้ มักดีขึ้นเมื่อรับประทานยาถูกวิธีและไม่นอนราบหลังรับประทานยา หากแสบมากหรือกลืนเจ็บ ให้แจ้งแพทย์', 'It can cause heartburn, difficulty swallowing or stomach discomfort. This usually improves if you take it correctly and stay upright. Tell your doctor if it burns badly or hurts to swallow.'),
      tellDoctor: t('มีปัญหาโรคไต ระดับแคลเซียมในเลือดต่ำ กำลังจะทำฟันหรือผ่าตัดช่องปาก หรือมีอาการปวดต้นขาด้านนอกเรื้อรัง', 'You have kidney problems or low blood calcium, you are about to have dental work or oral surgery, or you develop lasting pain in the outer thigh.')
    },
    {
      id: 'risedronate',
      icon: '💊', photo: 'media/meds/risedronate.jpg', careImage: 'oral_bisphosphonate',
      name: t('ยาเม็ดไรซีโดรเนต', 'Risedronate tablet'),
      route: t('ยาเม็ด รับประทานเองที่บ้าน', 'Tablet, taken at home'),
      dentalCare: true,
      schedules: [
        { id: 'weekly', cadenceType: 'days', intervalDays: 7, label: t('สัปดาห์ละครั้ง (35 มก.)', 'Once a week (35mg)') },
        { id: 'daily', cadenceType: 'days', intervalDays: 1, label: t('ทุกวัน (5 มก.)', 'Every day (5mg)') },
        { id: 'monthly', cadenceType: 'months', intervalMonths: 1, label: t('เดือนละครั้ง (150 มก.)', 'Once a month (150mg)') }
      ],
      whatItDoes: t('ชะลอการสลายของเนื้อกระดูก ทำให้กระดูกแข็งแรงขึ้นและลดโอกาสกระดูกหัก', 'Slows down the breakdown of bone, making it stronger and less likely to break.'),
      instructions: t('รับประทานตอนเช้าขณะท้องว่างทันทีหลังตื่นนอน พร้อมน้ำเปล่า 1 แก้วเต็ม (ห้ามใช้ชา กาแฟ นม หรือน้ำผลไม้) หลังรับประทานยาให้นั่งหรือยืนตัวตรงอย่างน้อย 30 นาที ห้ามนอนราบ และรออย่างน้อย 30 นาทีก่อนรับประทานอาหาร ยาอื่น หรือแคลเซียม', 'Take it first thing in the morning on an empty stomach with a full glass of plain water — not tea, coffee, milk or juice. Stay sitting or standing upright for at least 30 minutes, do not lie down, and wait at least 30 minutes before food, other medicines or calcium.'),
      missedDose: t('ถ้าลืมแบบสัปดาห์ละครั้งหรือเดือนละครั้ง ให้รับประทานในเช้าวันถัดไป แล้วกลับไปใช้กำหนดเดิม ถ้าลืมแบบทุกวัน ให้ข้ามมื้อนั้นไป ห้ามรับประทาน 2 เม็ดในวันเดียวกัน', 'On the weekly or monthly dose, take it the next morning, then go back to your usual schedule. On the daily dose, skip the one you missed. Never take two tablets on the same day.'),
      sideEffects: t('อาจแสบร้อนกลางอก กลืนลำบาก หรือปวดท้องได้ มักดีขึ้นเมื่อรับประทานยาถูกวิธีและไม่นอนราบหลังรับประทานยา หากแสบมากหรือกลืนเจ็บ ให้แจ้งแพทย์', 'It can cause heartburn, difficulty swallowing or stomach discomfort. This usually improves if you take it correctly and stay upright. Tell your doctor if it burns badly or hurts to swallow.'),
      tellDoctor: t('มีปัญหาโรคไต ระดับแคลเซียมในเลือดต่ำ กำลังจะทำฟันหรือผ่าตัดช่องปาก หรือมีอาการปวดต้นขาด้านนอกเรื้อรัง', 'You have kidney problems or low blood calcium, you are about to have dental work or oral surgery, or you develop lasting pain in the outer thigh.')
    },
    {
      id: 'ibandronate',
      icon: '💊', photo: 'media/meds/ibandronate.jpg', careImage: 'oral_bisphosphonate',
      name: t('ยาเม็ดไอแบนโดรเนต', 'Ibandronate tablet'),
      route: t('ยาเม็ด รับประทานเองที่บ้าน', 'Tablet, taken at home'),
      dentalCare: true,
      schedules: [
        { id: 'monthly', cadenceType: 'months', intervalMonths: 1, label: t('เดือนละครั้ง (150 มก.)', 'Once a month (150mg)') }
      ],
      whatItDoes: t('ชะลอการสลายของเนื้อกระดูก ทำให้กระดูกแข็งแรงขึ้นและลดโอกาสกระดูกหัก', 'Slows down the breakdown of bone, making it stronger and less likely to break.'),
      instructions: t('รับประทานเดือนละครั้งในวันเดิมของทุกเดือน ตอนเช้าขณะท้องว่างทันทีหลังตื่นนอน พร้อมน้ำเปล่า 1 แก้วเต็ม (ห้ามใช้ชา กาแฟ นม หรือน้ำผลไม้) หลังรับประทานให้นั่งหรือยืนตัวตรงอย่างน้อย 60 นาที ห้ามนอนราบ และรอ 60 นาทีก่อนรับประทานอาหารหรือยาอื่น', 'Take it once a month on the same date each month, first thing in the morning on an empty stomach with a full glass of plain water - not tea, coffee, milk or juice. Stay sitting or standing upright for at least 60 minutes, do not lie down, and wait 60 minutes before food or other medicines.'),
      missedDose: t('หากลืมและเหลือเวลาถึงกำหนดครั้งถัดไปมากกว่า 7 วัน ให้รับประทานในเช้าวันถัดไป แล้วกลับไปใช้วันเดิมของเดือนถัดไป หากเหลือน้อยกว่า 7 วัน ให้ข้ามไปเลย ห้ามรับประทาน 2 เม็ดในเดือนเดียวกัน', 'If more than 7 days remain before the next dose, take it the next morning and then go back to your usual date. If fewer than 7 days remain, skip it. Never take two tablets in one month.'),
      sideEffects: t('อาจแสบร้อนกลางอก กลืนลำบาก หรือปวดท้องได้ มักดีขึ้นเมื่อรับประทานยาถูกวิธีและไม่นอนราบหลังรับประทานยา หากแสบมากหรือกลืนเจ็บ ให้แจ้งแพทย์', 'It can cause heartburn, difficulty swallowing or stomach discomfort. This usually improves if you take it correctly and stay upright. Tell your doctor if it burns badly or hurts to swallow.'),
      tellDoctor: t('มีปัญหาโรคไต ระดับแคลเซียมในเลือดต่ำ กำลังจะทำฟันหรือผ่าตัดช่องปาก หรือมีอาการปวดต้นขาด้านนอกเรื้อรัง', 'You have kidney problems or low blood calcium, you are about to have dental work or oral surgery, or you develop lasting pain in the outer thigh.')
    },
    {
      id: 'denosumab',
      icon: '💉', photo: 'media/meds/denosumab.jpg',
      name: t('ยาฉีดเดโนซูแมบ', 'Denosumab injection'),
      route: t('ยาฉีดใต้ผิวหนัง ที่โรงพยาบาล', 'Injection under the skin, at hospital'),
      dentalCare: true,
      doNotDelay: true,
      doNotStop: t('ห้ามหยุดยานี้เองโดยเด็ดขาด การหยุดยาเดโนซูแมบโดยไม่มียาอื่นทดแทน อาจทำให้กระดูกสันหลังยุบหลายระดับพร้อมกันภายใน 1-2 ปี หากต้องการหยุดยาต้องวางแผนกับแพทย์เสมอ', 'Never stop this medicine on your own. Stopping denosumab without another medicine to follow it can cause several spinal fractures at once within a year or two. Any plan to stop must be made with your doctor.'),
      schedules: [
        { id: 'every6months', cadenceType: 'months', intervalMonths: 6, label: t('ทุก 6 เดือน', 'Every 6 months') }
      ],
      whatItDoes: t('ยับยั้งเซลล์ที่สลายกระดูก ช่วยเพิ่มความหนาแน่นกระดูกและลดโอกาสกระดูกหัก', 'Blocks the cells that break down bone, increasing bone density and lowering fracture risk.'),
      instructions: t('พยาบาลหรือแพทย์จะฉีดเข้าใต้ผิวหนังที่โรงพยาบาลทุก 6 เดือน ควรนัดครั้งถัดไปทุกครั้งก่อนกลับบ้าน และควรได้รับแคลเซียมกับวิตามินดีเพียงพอร่วมด้วย', 'A nurse or doctor injects it under the skin at the hospital every 6 months. Book your next appointment before you leave, and make sure you also get enough calcium and vitamin D.'),
      missedDose: t('หากไม่สามารถมาตามนัดได้ ต้องโทรแจ้งโรงพยาบาลทันทีเพื่อนัดใหม่โดยเร็วที่สุด ไม่ควรทิ้งช่วงเกินกำหนด', 'If you cannot make your appointment, phone the hospital straight away to rebook as soon as possible. The gap should not be allowed to stretch out.'),
      sideEffects: t('อาจปวดเมื่อยกล้ามเนื้อหรือข้อ และเสี่ยงแคลเซียมในเลือดต่ำ หากมีอาการชารอบปาก ปลายมือปลายเท้า หรือกล้ามเนื้อเกร็งกระตุก ให้แจ้งแพทย์ทันที', 'You may have muscle or joint aches, and blood calcium can drop. Tell your doctor at once if you get numbness around the mouth, tingling hands or feet, or muscle cramps and twitching.'),
      tellDoctor: t('กำลังจะถอนฟันหรือผ่าตัดช่องปาก มีปัญหาโรคไต หรือมีการติดเชื้อที่ผิวหนัง', 'You are due to have a tooth out or oral surgery, you have kidney problems, or you develop a skin infection.')
    },
    {
      id: 'zoledronate',
      icon: '🏥', photo: 'media/meds/zoledronate.jpg',
      name: t('ยาฉีดเข้าหลอดเลือดดำ โซเลโดรเนต', 'Zoledronate infusion'),
      route: t('ยาฉีดเข้าหลอดเลือดดำ ที่โรงพยาบาล', 'Drip into a vein, at hospital'),
      dentalCare: true,
      schedules: [
        { id: 'yearly', cadenceType: 'months', intervalMonths: 12, label: t('ปีละครั้ง', 'Once a year') }
      ],
      whatItDoes: t('ยาในกลุ่มบิสฟอสโฟเนตชนิดฉีด ออกฤทธิ์นานทั้งปี ช่วยลดการสลายกระดูกและลดโอกาสกระดูกหัก', 'A bisphosphonate given by drip that works for a whole year, reducing bone breakdown and fracture risk.'),
      instructions: t('ให้ยาทางหลอดเลือดดำที่โรงพยาบาล ใช้เวลาประมาณ 15-30 นาที ปีละครั้ง ควรดื่มน้ำให้มากทั้งก่อนและหลังได้รับยา', 'Given through a drip at the hospital, taking about 15-30 minutes, once a year. Drink plenty of water before and after.'),
      missedDose: t('หากเลยกำหนดนัดประจำปี ให้ติดต่อโรงพยาบาลเพื่อนัดใหม่ ไม่ต้องเพิ่มขนาดยาเพื่อชดเชย', 'If your yearly appointment has passed, contact the hospital to rebook. The dose is not increased to make up for it.'),
      sideEffects: t('หลังได้รับยาครั้งแรก อาจมีไข้ ปวดเมื่อยตัวคล้ายเป็นไข้หวัด 1-3 วัน ให้ดื่มน้ำมาก ๆ และรับประทานยาพาราเซตามอลได้ อาการมักไม่เกิดซ้ำในปีถัดไป', 'After the first infusion you may feel feverish and achy like a mild flu for 1-3 days. Drink plenty of water and paracetamol is fine. This usually does not happen again in later years.'),
      tellDoctor: t('มีปัญหาโรคไต ระดับแคลเซียมในเลือดต่ำ หรือกำลังจะทำฟัน/ผ่าตัดช่องปาก', 'You have kidney problems or low blood calcium, or you are about to have dental work or oral surgery.')
    },
    {
      id: 'teriparatide',
      icon: '🖊️', photo: 'media/meds/teriparatide.jpg',
      name: t('ยาฉีดเทอริพาราไทด์', 'Teriparatide injection'),
      route: t('ปากกาฉีดยา ฉีดเองที่บ้าน', 'Injection pen, self-injected at home'),
      dentalCare: false,
      schedules: [
        { id: 'daily', cadenceType: 'days', intervalDays: 1, label: t('ทุกวัน', 'Every day') }
      ],
      whatItDoes: t('กระตุ้นการสร้างเนื้อกระดูกใหม่ ใช้ในคนที่มีโอกาสกระดูกหักสูงมาก', 'Stimulates the body to build new bone. It is used for people at very high risk of fracture.'),
      instructions: t('ฉีดเข้าใต้ผิวหนังบริเวณหน้าท้องหรือต้นขาวันละครั้ง เวลาใกล้เคียงกันทุกวัน เก็บปากกายาไว้ในตู้เย็น (2-8 องศาเซลเซียส) ห้ามแช่ช่องแข็ง ครั้งแรกควรฉีดขณะนั่งหรือนอน เพราะอาจมีหน้ามืด', 'Inject under the skin of the abdomen or thigh once a day, at about the same time each day. Keep the pen in the fridge (2-8°C) and never freeze it. For the first few doses, sit or lie down in case you feel light-headed.'),
      missedDose: t('หากลืม ให้ฉีดทันทีที่นึกได้ภายในวันเดียวกัน หากข้ามไปทั้งวันแล้ว ให้ฉีดตามปกติในวันถัดไป ห้ามฉีด 2 เข็มในวันเดียว', 'If you forget, inject as soon as you remember on the same day. If a whole day has passed, just take the next dose as usual — never inject twice in one day.'),
      sideEffects: t('อาจมีคลื่นไส้ ปวดศีรษะ เวียนศีรษะ หรือปวดบริเวณที่ฉีด มักดีขึ้นเอง หากหน้ามืดเป็นลมบ่อยให้แจ้งแพทย์', 'You may feel nauseated, have a headache or dizziness, or have soreness where you inject. This usually settles. Tell your doctor if you feel faint often.'),
      tellDoctor: t('มีประวัติมะเร็งกระดูก เคยฉายรังสีที่กระดูก มีระดับแคลเซียมในเลือดสูง หรือมีนิ่วในไต และควรปรึกษาแพทย์เรื่องระยะเวลาการใช้ยาทั้งหมด', 'You have had bone cancer or radiation to the bone, high blood calcium, or kidney stones. Also discuss with your doctor how long you should stay on it.')
    },
    {
      id: 'romosozumab',
      icon: '💉', photo: 'media/meds/romosozumab.jpg',
      name: t('ยาฉีดโรโมโซซูแมบ', 'Romosozumab injection'),
      route: t('ยาฉีดใต้ผิวหนัง ที่โรงพยาบาล', 'Injection under the skin, at hospital'),
      dentalCare: false,
      courseTotalDoses: 12,
      schedules: [
        { id: 'monthly', cadenceType: 'months', intervalMonths: 1, label: t('เดือนละครั้ง', 'Once a month') }
      ],
      whatItDoes: t('ช่วยทั้งสร้างกระดูกใหม่และลดการสลายกระดูกไปพร้อมกัน ใช้เป็นชุดการรักษานาน 12 เดือน', 'Both builds new bone and reduces bone breakdown at the same time. It is given as a 12-month course.'),
      instructions: t('ฉีดใต้ผิวหนังที่โรงพยาบาลเดือนละครั้ง (ครั้งละ 2 เข็ม) ต่อเนื่อง 12 เดือน หลังครบกำหนดแพทย์จะเปลี่ยนเป็นยาชนิดอื่นเพื่อรักษาผลที่ได้ไว้', 'Given as an injection under the skin at the hospital once a month (two injections each time) for 12 months. After the course your doctor will move you to another medicine to keep the benefit.'),
      missedDose: t('หากพลาดนัด ให้ติดต่อโรงพยาบาลเพื่อฉีดโดยเร็วที่สุด แล้วนับรอบเดือนถัดไปจากวันที่ฉีดจริง', 'If you miss an appointment, contact the hospital to have it as soon as possible, then count the next month from the date you actually received it.'),
      sideEffects: t('อาจปวดข้อ ปวดศีรษะ หรือมีปฏิกิริยาบริเวณที่ฉีด', 'You may have joint pain, headache, or a reaction where you were injected.'),
      tellDoctor: t('เคยเป็นโรคหัวใจขาดเลือด กล้ามเนื้อหัวใจตาย หรือโรคหลอดเลือดสมอง ต้องแจ้งแพทย์ก่อนเริ่มยานี้เสมอ และหากมีอาการเจ็บแน่นหน้าอกหรืออ่อนแรงครึ่งซีกระหว่างใช้ยา ให้โทร 1669 ทันที', 'You have had a heart attack, angina or a stroke — always tell your doctor before starting. If you get chest pain or one-sided weakness while on it, call 1669 immediately.')
    }
  ];

  function getMedClass(id) {
    for (var i = 0; i < MED_CLASSES.length; i++) {
      if (MED_CLASSES[i].id === id) return MED_CLASSES[i];
    }
    return null;
  }

  /**
   * Which schedule a patient is on. A medicine with one schedule always
   * resolves to it, so nothing has to store a choice that was never offered;
   * an unknown or missing id falls back to the first, which is the default.
   */
  function resolveSchedule(med, scheduleId) {
    if (!med || !med.schedules || !med.schedules.length) return null;
    var found = null;
    med.schedules.forEach(function (s) { if (s.id === scheduleId) found = s; });
    return found || med.schedules[0];
  }

  /** The words for how often this medicine is taken, for a card or a label. */
  function medCadenceLabel(med, scheduleId) {
    var schedule = resolveSchedule(med, scheduleId);
    return schedule ? schedule.label : null;
  }

  function computeNextDue(medClassId, fromDateStr, scheduleId) {
    var med = getMedClass(medClassId);
    if (!med) throw new Error('Unknown medication class: ' + medClassId);
    var schedule = resolveSchedule(med, scheduleId);
    if (!schedule) throw new Error('No schedule for ' + medClassId);
    if (schedule.cadenceType === 'days') return addDaysSafe(fromDateStr, schedule.intervalDays);
    if (schedule.cadenceType === 'months') return addMonthsSafe(fromDateStr, schedule.intervalMonths);
    throw new Error('Unknown cadence type for ' + medClassId);
  }

  /**
   * Medicines renamed when the oral bisphosphonates were split into the drugs
   * they actually are. A patient already on the old generic entry keeps their
   * dose history by moving to the weekly alendronate it stood for.
   */
  var MED_ID_MIGRATION = { bisphosphonate_weekly: { classId: 'alendronate', scheduleId: 'weekly' } };

  function migrateMedicationId(medication) {
    if (!medication || !medication.classId) return medication;
    var moved = MED_ID_MIGRATION[medication.classId];
    if (!moved) return medication;
    medication.classId = moved.classId;
    if (!medication.scheduleId) medication.scheduleId = moved.scheduleId;
    return medication;
  }

  var DOSE_REMINDER_LEAD_DAYS = 7;

  function doseReminderState(nextDueDate, todayStr) {
    if (!nextDueDate) return null;
    var days = daysBetween(todayStr || formatYMD(new Date()), nextDueDate);
    return {
      nextDue: nextDueDate,
      daysUntil: days,
      overdue: days < 0,
      dueToday: days === 0,
      dueSoon: days > 0 && days <= DOSE_REMINDER_LEAD_DAYS,
      shouldRemind: days <= DOSE_REMINDER_LEAD_DAYS
    };
  }

  function shouldShowDoseReminder(reminder, lastShownDate, todayStr) {
    if (!reminder || !reminder.shouldRemind) return false;
    if (!lastShownDate) return true;
    return daysBetween(lastShownDate, todayStr || formatYMD(new Date())) >= 1;
  }

  /**
   * Fraction of the interval already elapsed, for the countdown ring on Home.
   * Clamped to 0-1 so an overdue dose shows a full ring rather than overflowing.
   */
  function doseCycleProgress(medClassId, fromDateStr, todayStr, scheduleId) {
    var med = getMedClass(medClassId);
    if (!med || !fromDateStr) return 0;
    var nextDue = computeNextDue(medClassId, fromDateStr, scheduleId);
    var total = daysBetween(fromDateStr, nextDue);
    if (total <= 0) return 1;
    var elapsed = daysBetween(fromDateStr, todayStr || formatYMD(new Date()));
    return Math.max(0, Math.min(1, elapsed / total));
  }

  var DAY_SHORT = {
    th: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  };

  /** Vitamin D foods, for the Food tab picture rather than a bullet list. */
  var VITD_FOODS = [
    { icon: '🐟', name: t('ปลาทะเลตัวใหญ่ เช่น แซลมอน ปลาทู', 'Oily sea fish such as salmon or mackerel') },
    { icon: '🥚', name: t('ไข่แดง', 'Egg yolk') },
    { icon: '🍄', name: t('เห็ดตากแดด', 'Sun-dried mushrooms') }
  ];

  /** What to cut down, each with the reason - shown as an icon list. */
  var FOOD_AVOID_ITEMS = [
    { icon: '🧂', name: t('อาหารเค็มจัด', 'Very salty food'), why: t('เกลือทำให้แคลเซียมหลุดออกทางปัสสาวะ เช่น น้ำปลา ซีอิ๊ว ของหมักดอง บะหมี่ซอง', 'Salt washes calcium out in your urine — fish sauce, soy sauce, pickles, instant noodles') },
    { icon: '☕', name: t('กาแฟ ไม่เกินวันละ 2 แก้ว', 'Coffee — no more than 2 cups a day'), why: t('มากกว่านี้รบกวนการดูดซึมแคลเซียม', 'More than that gets in the way of absorbing calcium') },
    { icon: '🍺', name: t('เหล้าเบียร์ ไม่เกินวันละ 2 แก้ว', 'Alcohol — no more than 2 drinks a day'), why: t('ทำให้กระดูกบางและเสี่ยงหกล้มมากขึ้น', 'It thins bone and makes falls more likely') },
    { icon: '🥤', name: t('น้ำอัดลม', 'Fizzy drinks'), why: t('มักดื่มแทนนม และมีฟอสเฟตสูง', 'People drink them instead of milk, and they are high in phosphate') },
    { icon: '🚬', name: t('บุหรี่ ควรงดให้ได้', 'Cigarettes — worth stopping altogether'), why: t('ทำให้กระดูกบางลงโดยตรง', 'They thin bone directly') }
  ];

  var NUTRITION_REVIEW_MONTHS = 12;

  function isNutritionReviewDue(lastAssessedDate, todayStr) {
    if (!lastAssessedDate) return true;
    var today = todayStr || formatYMD(new Date());
    return daysBetween(lastAssessedDate, today) >= 365;
  }

  var BASELINE_DIET_CALCIUM_MG = 200;

  var CALCIUM_FOODS = [
    { id: 'milk', name: t('นมจืด', 'Plain milk'), serving: t('1 แก้ว (240 มล.)', '1 glass (240ml)'), mgPerServing: 290 },
    { id: 'soy_milk_fortified', name: t('นมถั่วเหลืองเสริมแคลเซียม', 'Calcium-fortified soy milk'), serving: t('1 กล่อง (250 มล.)', '1 carton (250ml)'), mgPerServing: 300 },
    { id: 'yogurt', name: t('โยเกิร์ต', 'Yoghurt'), serving: t('1 ถ้วย', '1 cup'), mgPerServing: 250 },
    { id: 'small_dried_fish', name: t('ปลาเล็กปลาน้อย/ปลาข้าวสาร', 'Small whole dried fish'), serving: t('2 ช้อนโต๊ะ', '2 tbsp'), mgPerServing: 230 },
    { id: 'dried_shrimp', name: t('กุ้งแห้งตัวเล็ก', 'Small dried shrimp'), serving: t('2 ช้อนโต๊ะ', '2 tbsp'), mgPerServing: 220 },
    { id: 'sardine', name: t('ปลากระป๋องซาร์ดีน (รับประทานทั้งก้าง)', 'Canned sardines (with bones)'), serving: t('ครึ่งกระป๋อง', 'Half a can'), mgPerServing: 240 },
    { id: 'tofu', name: t('เต้าหู้แข็ง', 'Firm tofu'), serving: t('ครึ่งถ้วย', 'Half a cup'), mgPerServing: 130 },
    { id: 'dark_greens', name: t('ผักใบเขียวเข้ม (คะน้า ตำลึง ใบยอ)', 'Dark leafy greens (Chinese kale, ivy gourd, noni leaf)'), serving: t('1 ถ้วยสุก', '1 cup cooked'), mgPerServing: 150 },
    { id: 'sesame', name: t('งาดำ', 'Black sesame'), serving: t('1 ช้อนโต๊ะ', '1 tbsp'), mgPerServing: 130 },
    { id: 'cheese', name: t('ชีส', 'Cheese'), serving: t('1 แผ่น', '1 slice'), mgPerServing: 200 }
  ];

  /**
   * A sensible example day, chosen for variety rather than by picking the
   * highest-milligram foods, which produced three milk-like items in a row.
   * One dairy drink, one yoghurt, one fish with bones, one green and one soy:
   * roughly a thousand milligrams from an ordinary Thai day's eating.
   * Confirm this matches what you would actually advise.
   */
  var CALCIUM_EXAMPLE_DAY = ['milk', 'yogurt', 'sardine', 'dark_greens', 'tofu'];

  function estimateDailyCalciumMg(servingsPerWeekById) {
    servingsPerWeekById = servingsPerWeekById || {};
    var weekly = 0;
    CALCIUM_FOODS.forEach(function (food) {
      var servings = parseFloat(servingsPerWeekById[food.id]) || 0;
      weekly += servings * food.mgPerServing;
    });
    return Math.round(BASELINE_DIET_CALCIUM_MG + weekly / 7);
  }

  function calciumTargetMg(age, sex) {
    if (sex === 'female' && age >= 50) return 1200;
    if (sex === 'male' && age >= 70) return 1200;
    return 1000;
  }

  var CALCIUM_TABLET_STEPS = [0, 500, 600, 1000, 1200];

  function recommendCalciumSupplement(intakeMg, targetMg) {
    var gap = Math.max(0, targetMg - intakeMg);
    var suggested = 0;
    for (var i = 0; i < CALCIUM_TABLET_STEPS.length; i++) {
      if (CALCIUM_TABLET_STEPS[i] <= gap) suggested = CALCIUM_TABLET_STEPS[i];
    }
    if (gap > 0 && suggested === 0) suggested = 500;
    return { intakeMg: intakeMg, targetMg: targetMg, gapMg: gap, suggestedSupplementMg: suggested, sufficient: gap === 0 };
  }

  var VITAMIN_D_FOODS = [
    { id: 'oily_fish', name: t('ปลาทะเลไขมันสูง (แซลมอน ทู่ ซาร์ดีน)', 'Oily sea fish (salmon, mackerel, sardine)'), serving: t('1 มื้อ', '1 serving'), iuPerServing: 350 },
    { id: 'egg_yolk', name: t('ไข่แดง', 'Egg yolk'), serving: t('1 ฟอง', '1 egg'), iuPerServing: 40 },
    { id: 'fortified_milk', name: t('นมเสริมวิตามินดี', 'Vitamin D fortified milk'), serving: t('1 แก้ว', '1 glass'), iuPerServing: 100 },
    { id: 'sun_mushroom', name: t('เห็ดตากแดด', 'Sun-dried mushrooms'), serving: t('1 ถ้วย', '1 cup'), iuPerServing: 100 }
  ];

  var VITAMIN_D_SUN_LOW_MINUTES = 60;
  var VITAMIN_D_STANDARD_IU = 800;
  var VITAMIN_D_LOW_SUN_IU = 1000;

  function estimateDailyVitaminDIu(servingsPerWeekById) {
    servingsPerWeekById = servingsPerWeekById || {};
    var weekly = 0;
    VITAMIN_D_FOODS.forEach(function (food) {
      var servings = parseFloat(servingsPerWeekById[food.id]) || 0;
      weekly += servings * food.iuPerServing;
    });
    return Math.round(weekly / 7);
  }

  function recommendVitaminD(dietIu, sunMinutesPerWeek) {
    var lowSun = (parseFloat(sunMinutesPerWeek) || 0) < VITAMIN_D_SUN_LOW_MINUTES;
    var suggested = lowSun ? VITAMIN_D_LOW_SUN_IU : VITAMIN_D_STANDARD_IU;
    return {
      dietIu: dietIu,
      lowSun: lowSun,
      targetIu: VITAMIN_D_STANDARD_IU,
      suggestedSupplementIu: suggested
    };
  }

  var PROTEIN_FOODS = [
    { id: 'meat_fish', name: t('เนื้อสัตว์หรือปลา', 'Meat or fish'), serving: t('ขนาดเท่าฝ่ามือ', 'Palm-sized piece'), gramsPerServing: 20 },
    { id: 'egg', name: t('ไข่', 'Egg'), serving: t('1 ฟอง', '1 egg'), gramsPerServing: 6 },
    { id: 'tofu_soy', name: t('เต้าหู้หรือถั่วเหลือง', 'Tofu or soy'), serving: t('ครึ่งถ้วย', 'Half a cup'), gramsPerServing: 8 },
    { id: 'milk_protein', name: t('นมหรือโยเกิร์ต', 'Milk or yoghurt'), serving: t('1 แก้ว/ถ้วย', '1 glass or cup'), gramsPerServing: 8 },
    { id: 'beans', name: t('ถั่วต้มหรือถั่วเมล็ดแห้ง', 'Cooked beans or pulses'), serving: t('ครึ่งถ้วย', 'Half a cup'), gramsPerServing: 7 }
  ];

  var BASELINE_DIET_PROTEIN_G = 15;

  function estimateDailyProteinG(servingsPerDayById) {
    servingsPerDayById = servingsPerDayById || {};
    var total = BASELINE_DIET_PROTEIN_G;
    PROTEIN_FOODS.forEach(function (food) {
      var servings = parseFloat(servingsPerDayById[food.id]) || 0;
      total += servings * food.gramsPerServing;
    });
    return Math.round(total);
  }

  function proteinTargetG(weightKg, age) {
    var weight = parseFloat(weightKg);
    if (!weight || weight <= 0) return null;
    var perKg = (age || 0) >= 65 ? 1.2 : 1.0;
    return Math.round(weight * perKg);
  }

  function recommendProtein(intakeG, targetG) {
    if (targetG === null) return null;
    var gap = Math.max(0, targetG - intakeG);
    return {
      intakeG: intakeG,
      targetG: targetG,
      gapG: gap,
      sufficient: gap === 0,
      exampleEggs: Math.ceil(gap / 6)
    };
  }

  function buildNutritionResult(answers, profile) {
    answers = answers || {};
    profile = profile || {};
    var calciumIntake = estimateDailyCalciumMg(answers.calcium);
    var calciumTarget = calciumTargetMg(profile.age || 60, profile.sex || 'female');
    var vitDDiet = estimateDailyVitaminDIu(answers.vitaminD);
    var proteinIntake = estimateDailyProteinG(answers.protein);
    var proteinTarget = proteinTargetG(answers.weightKg, profile.age);
    return {
      calcium: recommendCalciumSupplement(calciumIntake, calciumTarget),
      vitaminD: recommendVitaminD(vitDDiet, answers.sunMinutesPerWeek),
      protein: recommendProtein(proteinIntake, proteinTarget)
    };
  }

  var EXERCISE_LIST = [
    {
      id: 'sit_to_stand_hold', group: 'balance', levels: [1, 2, 3], requires: ['chair'], avoidIf: [],
      name: t('ลุกยืนจากเก้าอี้โดยจับที่พยุง', 'Sit-to-stand with support'),
      amount: t('10 ครั้ง 2 รอบ', '10 times, 2 rounds'),
      howTo: t('นั่งตรงขอบเก้าอี้ วางเท้าห่างกันเท่าช่วงสะโพก จับที่วางแขนหรือขอบโต๊ะ โน้มตัวไปข้างหน้าเล็กน้อยแล้วลุกขึ้นยืนช้า ๆ จากนั้นค่อย ๆ นั่งลงโดยไม่ทิ้งตัว', 'Sit at the front of the chair with feet hip-width apart. Hold the armrests or a table, lean forward slightly, stand up slowly, then lower yourself back down under control.')
    },
    {
      id: 'standing_marching', group: 'balance', levels: [1, 2, 3], requires: ['chair'], avoidIf: [],
      name: t('ยืนย่ำเท้าอยู่กับที่', 'Standing marching'),
      amount: t('ข้างละ 10 ครั้ง', '10 times each side'),
      howTo: t('ยืนตรงหลังเก้าอี้ จับพนักไว้ทั้งสองมือ ยกเข่าขึ้นสลับซ้าย-ขวาช้า ๆ ให้สูงระดับสะโพกเท่าที่ทำได้ ยืนตัวตรงและหายใจตามปกติ', 'Stand behind the chair holding the back with both hands. Slowly lift one knee then the other, as high as is comfortable. Keep your body upright and breathe normally.')
    },
    {
      id: 'weight_shifts', group: 'balance', levels: [1, 2, 3], requires: ['chair'], avoidIf: [],
      name: t('โยกน้ำหนักตัวซ้าย-ขวา', 'Side-to-side weight shifts'),
      amount: t('ข้างละ 10 ครั้ง', '10 times each side'),
      howTo: t('ยืนจับพนักเก้าอี้ เท้าห่างกันเท่าช่วงไหล่ ค่อย ๆ ถ่ายน้ำหนักไปที่ขาซ้ายจนขาขวาเบาลง ค้างไว้ 3 วินาที แล้วสลับข้าง', 'Stand holding the chair with feet shoulder-width apart. Slowly shift your weight onto the left leg until the right foot feels light, hold for 3 seconds, then swap sides.')
    },
    {
      id: 'single_leg_stand_chair', group: 'balance', levels: [2, 3], requires: ['chair'], avoidIf: [],
      name: t('ยืนขาเดียวโดยมีเก้าอี้อยู่ใกล้', 'Single-leg stance'),
      amount: t('ข้างละ 10 วินาที 3 ครั้ง', '10 seconds each side, 3 times'),
      howTo: t('ยืนข้างเก้าอี้ แตะพนักด้วยปลายนิ้วเบา ๆ ยกเท้าข้างหนึ่งขึ้นจากพื้นเล็กน้อย ยืนทรงตัวไว้ 10 วินาที แล้วสลับข้าง เมื่อมั่นใจขึ้นจึงลดการแตะลง', 'Stand beside the chair with your fingertips resting lightly on it. Lift one foot just off the floor and hold your balance for 10 seconds, then swap. As you gain confidence, touch the chair less.')
    },
    {
      id: 'tandem_stand', group: 'balance', levels: [2, 3], requires: ['wall'], avoidIf: [],
      name: t('ยืนเท้าเรียงต่อกัน', 'Heel-to-toe stand'),
      amount: t('10 วินาที 3 ครั้ง', '10 seconds, 3 times'),
      howTo: t('ยืนหันข้างเข้าหากำแพง วางส้นเท้าหน้าชิดปลายเท้าหลังให้เป็นเส้นตรง กางแขนเล็กน้อยเพื่อช่วยทรงตัว ยืนค้างไว้ 10 วินาที แล้วสลับเท้าหน้า', 'Stand side-on to the wall and place one heel directly in front of the other toes, in a straight line. Hold your arms out slightly for balance, hold for 10 seconds, then change which foot is in front.')
    },
    {
      id: 'tandem_walk', group: 'balance', levels: [3], requires: [], avoidIf: [],
      name: t('เดินต่อเท้าเป็นเส้นตรง', 'Heel-to-toe walking'),
      amount: t('10 ก้าว 2 เที่ยว', '10 steps, 2 passes'),
      howTo: t('เดินไปข้างหน้าโดยวางส้นเท้าหน้าชิดปลายเท้าหลังทุกก้าว มองตรงไปข้างหน้าไม่ก้มมองเท้า เดินใกล้กำแพงเผื่อต้องใช้มือยัน', 'Walk forward placing the heel of each step right in front of the toes of the other foot. Look ahead rather than down at your feet, and walk near a wall in case you need to steady yourself.')
    },
    {
      id: 'backward_walk', group: 'balance', levels: [3], requires: [], avoidIf: [],
      name: t('เดินถอยหลัง', 'Backward walking'),
      amount: t('10 ก้าว 2 เที่ยว', '10 steps, 2 passes'),
      howTo: t('เดินถอยหลังช้า ๆ ในทางเดินที่โล่งและไม่มีสิ่งกีดขวาง ก้าวสั้น ๆ วางปลายเท้าลงก่อน ควรมีคนอยู่ด้วยในครั้งแรก ๆ', 'Walk slowly backwards along a clear hallway with nothing in the way. Take short steps, putting the toes down first. Have someone with you the first few times.')
    },
    {
      id: 'sit_to_stand', group: 'strength', levels: [1, 2, 3], requires: ['chair'], avoidIf: [],
      name: t('ลุก-นั่งเก้าอี้', 'Sit-to-stand'),
      amount: t('10 ครั้ง 2 รอบ', '10 times, 2 rounds'),
      howTo: t('นั่งตรงขอบเก้าอี้ กอดอกไว้ถ้าทำได้ ลุกขึ้นยืนให้สุดโดยไม่ใช้มือช่วย แล้วนั่งลงช้า ๆ ถ้ายังลุกเองไม่ไหวให้ดันที่วางแขนช่วยได้', 'Sit at the front of the chair, arms crossed if you can. Stand up fully without using your hands, then sit down slowly. If that is too hard, push up from the armrests.')
    },
    {
      id: 'heel_raises', group: 'strength', levels: [1, 2, 3], requires: ['chair'], avoidIf: [],
      name: t('เขย่งปลายเท้า', 'Heel raises'),
      amount: t('15 ครั้ง 2 รอบ', '15 times, 2 rounds'),
      howTo: t('ยืนจับพนักเก้าอี้ ค่อย ๆ เขย่งส้นเท้าขึ้นให้สูงที่สุดเท่าที่ทำได้ ค้างไว้ 2 วินาที แล้วลดส้นลงช้า ๆ จนแตะพื้น', 'Hold the chair back and slowly rise up onto your toes as high as you comfortably can. Hold for 2 seconds, then lower your heels back to the floor slowly.')
    },
    {
      id: 'wall_pushups', group: 'strength', levels: [1, 2, 3], requires: ['wall'], avoidIf: [],
      name: t('ดันกำแพง', 'Wall push-ups'),
      amount: t('10 ครั้ง 2 รอบ', '10 times, 2 rounds'),
      howTo: t('ยืนหันหน้าเข้ากำแพง ห่างประมาณหนึ่งช่วงแขน วางฝ่ามือบนกำแพงระดับไหล่ งอศอกให้ตัวเข้าใกล้กำแพงโดยลำตัวตรง แล้วดันกลับ', 'Face the wall about an arm’s length away with palms on the wall at shoulder height. Bend your elbows to bring your body towards the wall, keeping it straight, then push back.')
    },
    {
      id: 'hip_abduction', group: 'strength', levels: [1, 2, 3], requires: ['chair'], avoidIf: [],
      name: t('ยกขาออกด้านข้าง', 'Standing hip abduction'),
      amount: t('ข้างละ 10 ครั้ง 2 รอบ', '10 each side, 2 rounds'),
      howTo: t('ยืนจับพนักเก้าอี้ ยืนตัวตรง ยกขาข้างหนึ่งออกไปด้านข้างช้า ๆ โดยเข่าเหยียดตรงและปลายเท้าชี้ไปข้างหน้า แล้วลดลงช้า ๆ อย่าเอนตัวตาม', 'Hold the chair and stand tall. Slowly lift one leg out to the side with the knee straight and toes pointing forward, then lower it slowly. Keep your body upright rather than leaning.')
    },
    {
      id: 'step_ups', group: 'strength', levels: [2, 3], requires: ['wall'], avoidIf: [],
      name: t('ก้าวขึ้นขั้นบันได', 'Step-ups'),
      amount: t('ข้างละ 8 ครั้ง', '8 times each side'),
      howTo: t('ยืนหน้าบันไดขั้นแรก จับราวบันไดไว้ ก้าวเท้าขวาขึ้นแล้วตามด้วยเท้าซ้าย จากนั้นถอยลงทีละเท้า ทำซ้ำโดยเริ่มด้วยเท้าขวาให้ครบ แล้วสลับเป็นเท้าซ้ายนำ', 'Stand at the bottom step holding the rail. Step up with the right foot, bring the left up, then step down one foot at a time. Repeat leading with the right, then swap to leading with the left.')
    },
    {
      id: 'hip_hinge', group: 'posture', levels: [1, 2, 3], requires: [], avoidIf: [],
      name: t('ก้มโดยพับสะโพก ไม่งอหลัง', 'Hip hinge — bend at the hips, not the back'),
      amount: t('10 ครั้ง', '10 times'),
      howTo: t('ยืนเท้าห่างเท่าช่วงสะโพก แขม่วหน้าท้องเล็กน้อย ดันสะโพกไปด้านหลังพร้อมงอเข่าเล็กน้อย โดยรักษาหลังให้ตรงเหมือนไม้บรรทัด แล้วยืดตัวขึ้นโดยใช้กล้ามเนื้อสะโพก', 'Stand with feet hip-width apart and gently tighten your stomach. Push your hips backwards and bend the knees slightly, keeping your back straight like a ruler, then stand up using your hip muscles.')
    },
    {
      id: 'chin_tuck', group: 'posture', levels: [1, 2, 3], requires: [], avoidIf: [],
      name: t('เก็บคาง ยืดคอ', 'Chin tuck'),
      amount: t('10 ครั้ง 2 รอบ', '10 times, 2 rounds'),
      howTo: t('นั่งหรือยืนตัวตรง มองตรงไปข้างหน้า เก็บคางเข้าหาลำคอเบา ๆ เหมือนทำคางสองชั้น ค้างไว้ 5 วินาที แล้วผ่อน ไม่ต้องก้มหรือเงยหน้า', 'Sit or stand tall looking straight ahead. Gently draw your chin back towards your neck, making a double chin, hold for 5 seconds, then release. Do not tip your head up or down.')
    },
    {
      id: 'scapular_squeeze', group: 'posture', levels: [1, 2, 3], requires: [], avoidIf: [],
      name: t('หนีบสะบัก', 'Shoulder blade squeeze'),
      amount: t('10 ครั้ง 2 รอบ', '10 times, 2 rounds'),
      howTo: t('นั่งหรือยืนตัวตรง ปล่อยแขนข้างลำตัว บีบสะบักทั้งสองข้างเข้าหากันเหมือนหนีบดินสอไว้ตรงกลางหลัง ค้าง 5 วินาที แล้วผ่อน ไหล่ไม่ยกขึ้น', 'Sit or stand tall with arms by your sides. Squeeze your shoulder blades together as if holding a pencil between them, hold 5 seconds, then release. Keep your shoulders down, not shrugged.')
    },
    {
      id: 'safe_pickup', group: 'posture', levels: [1, 2, 3], requires: [], avoidIf: [],
      name: t('วิธีหยิบของจากพื้นอย่างปลอดภัย', 'How to pick things up safely'),
      amount: t('ฝึก 5 ครั้ง', 'Practise 5 times'),
      howTo: t('เข้าไปใกล้ของให้มากที่สุด ย่อเข่าลงหรือคุกเข่าข้างหนึ่ง โดยรักษาหลังให้ตรง ใช้มือข้างหนึ่งยันที่ต้นขาหรือเฟอร์นิเจอร์ หยิบของแล้วดันตัวขึ้นด้วยแรงขา ห้ามก้มหลังบิดตัวขณะยกของ', 'Get as close to the object as you can. Bend your knees or kneel on one knee, keeping your back straight, and support yourself with a hand on your thigh or furniture. Pick the item up and push up with your legs. Never bend and twist your back while lifting.')
    },
    {
      id: 'seated_row_band', group: 'posture', levels: [2, 3], requires: ['chair', 'band'], avoidIf: ['vertebralFracture'],
      name: t('ดึงยางยืดโดยหลังตรง', 'Seated band row'),
      amount: t('10 ครั้ง 2 รอบ', '10 times, 2 rounds'),
      howTo: t('นั่งหลังตรงบนเก้าอี้ คล้องยางยืดไว้กับที่ยึดมั่นคงระดับอก จับปลายยางทั้งสองข้าง ดึงศอกไปด้านหลังพร้อมหนีบสะบัก ค้าง 2 วินาที แล้วผ่อนกลับช้า ๆ โดยไม่โน้มตัวตาม', 'Sit tall on the chair with the band anchored securely at chest height. Hold both ends and pull your elbows back, squeezing your shoulder blades. Hold 2 seconds, then release slowly without letting your body lean forward.')
    }
  ];

  /**
   * Only exercises listed here with a non-empty src render a media area, so a
   * half-finished upload never leaves a broken box on the Move tab.
   * Where a clip exists the still shows first and a button swaps the clip in.
   * w/h are the still's pixel size and clipW/clipH the clip's, so the page can
   * reserve the right frame before the file arrives instead of jumping.
   * media/all-media-prompts.md has the prompt behind every file.
   */
  var MEDIA_MANIFEST = {
    backward_walk: { type: 'image', src: 'media/exercises/backward_walk.jpg', w: 1050, h: 1400 },
    chin_tuck: { type: 'image', src: 'media/exercises/chin_tuck.jpg', w: 1200, h: 1200 },
    heel_raises: { type: 'video', src: 'media/exercises/heel_raises.mp4', poster: 'media/exercises/heel_raises.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    hip_abduction: { type: 'image', src: 'media/exercises/hip_abduction.jpg', w: 1050, h: 1400 },
    hip_hinge: { type: 'video', src: 'media/exercises/hip_hinge.mp4', poster: 'media/exercises/hip_hinge.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    safe_pickup: { type: 'video', src: 'media/exercises/safe_pickup.mp4', poster: 'media/exercises/safe_pickup.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    scapular_squeeze: { type: 'image', src: 'media/exercises/scapular_squeeze.jpg', w: 1200, h: 1200 },
    seated_row_band: { type: 'video', src: 'media/exercises/seated_row_band.mp4', poster: 'media/exercises/seated_row_band.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    single_leg_stand_chair: { type: 'video', src: 'media/exercises/single_leg_stand_chair.mp4', poster: 'media/exercises/single_leg_stand_chair.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    sit_to_stand: { type: 'video', src: 'media/exercises/sit_to_stand.mp4', poster: 'media/exercises/sit_to_stand.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    sit_to_stand_hold: { type: 'video', src: 'media/exercises/sit_to_stand_hold.mp4', poster: 'media/exercises/sit_to_stand_hold.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    standing_marching: { type: 'image', src: 'media/exercises/standing_marching.jpg', w: 1050, h: 1400 },
    step_ups: { type: 'image', src: 'media/exercises/step_ups.jpg', w: 1050, h: 1400 },
    tandem_stand: { type: 'video', src: 'media/exercises/tandem_stand.mp4', poster: 'media/exercises/tandem_stand.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    tandem_walk: { type: 'image', src: 'media/exercises/tandem_walk.jpg', w: 1050, h: 1400 },
    wall_pushups: { type: 'video', src: 'media/exercises/wall_pushups.mp4', poster: 'media/exercises/wall_pushups.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 },
    weight_shifts: { type: 'video', src: 'media/exercises/weight_shifts.mp4', poster: 'media/exercises/weight_shifts.jpg', w: 1050, h: 1400, clipW: 720, clipH: 1280 }
  };

  function getExerciseMedia(exerciseId) {
    var entry = MEDIA_MANIFEST[exerciseId];
    return entry && entry.src ? entry : null;
  }

  function hasExerciseMedia(exerciseId) {
    return getExerciseMedia(exerciseId) !== null;
  }

  /**
   * The same gating for the self-care pictures on the Medicine, Track, Safety
   * and Food tabs. Keys are fixed strings the tabs ask for by name:
   *
   *   med_<careImage or id>       one per medicine; the three oral
   *                               bisphosphonates share med_oral_bisphosphonate
   *   test_chair_stand, test_tug  the two self-tests
   *   safety_<room id>            the five rooms of the home check
   *   food_calcium, food_vitamin_d
   *
   * SELFCARE_MEDIA_KEYS lists every key a tab can ask for, so a test can
   * check the manifest never carries a key nothing renders - a file that
   * would be uploaded, forgotten, and never shown.
   */
  var SELFCARE_MEDIA = {
    food_calcium: { type: 'image', src: 'media/selfcare/food_calcium.jpg', w: 1400, h: 1050 },
    food_vitamin_d: { type: 'image', src: 'media/selfcare/food_vitamin_d.jpg', w: 1400, h: 1050 },
    med_denosumab: { type: 'image', src: 'media/selfcare/med_denosumab.jpg', w: 1400, h: 1050 },
    med_oral_bisphosphonate: { type: 'image', src: 'media/selfcare/med_oral_bisphosphonate.jpg', w: 1400, h: 1050 },
    med_romosozumab: { type: 'image', src: 'media/selfcare/med_romosozumab.jpg', w: 1400, h: 1050 },
    med_teriparatide: { type: 'image', src: 'media/selfcare/med_teriparatide.jpg', w: 1400, h: 1050 },
    med_zoledronate: { type: 'image', src: 'media/selfcare/med_zoledronate.jpg', w: 1400, h: 1050 },
    safety_bathroom: { type: 'image', src: 'media/selfcare/safety_bathroom.jpg', w: 1400, h: 1050 },
    safety_bedroom: { type: 'image', src: 'media/selfcare/safety_bedroom.jpg', w: 1400, h: 1050 },
    safety_kitchen: { type: 'image', src: 'media/selfcare/safety_kitchen.jpg', w: 1400, h: 1050 },
    safety_outdoors: { type: 'image', src: 'media/selfcare/safety_outdoors.jpg', w: 1400, h: 1050 },
    safety_stairs: { type: 'image', src: 'media/selfcare/safety_stairs.jpg', w: 1400, h: 1050 },
    test_chair_stand: { type: 'image', src: 'media/selfcare/test_chair_stand.jpg', w: 1400, h: 1050 },
    test_tug: { type: 'image', src: 'media/selfcare/test_tug.jpg', w: 1400, h: 1050 }
  };

  function getSelfcareMedia(key) {
    var entry = SELFCARE_MEDIA[key];
    return entry && entry.src ? entry : null;
  }

  /**
   * Anatomy pictures and animations, one per topic, each with the caption the
   * app prints under it: the files themselves carry no words. The caption says
   * "simulated" because these are generated, not scans of anybody.
   * ANATOMY_MEDIA is filled in by tools/import-media.js once a file has been
   * approved; until then its place in the app shows nothing.
   */
  var ANATOMY_CAPTIONS = {
    bone_loss: t('ภาพจำลอง: กระดูกปกติมีเนื้อกระดูกสานกันแน่น เมื่อกระดูกพรุน เส้นกระดูกจะบางลงและขาดจากกัน', 'Simulated picture: healthy bone is a dense mesh inside. In osteoporosis the strands thin and break apart.'),
    spine_fracture: t('ภาพจำลอง: กระดูกสันหลังที่พรุนอาจยุบตัวลง ทำให้หลังค่อมและตัวเตี้ยลง', 'Simulated picture: a weakened spine bone can collapse, which rounds the back and makes you shorter.'),
    hip_fracture: t('ภาพจำลอง: การล้มอาจทำให้กระดูกสะโพกที่พรุนหักบริเวณคอกระดูก', 'Simulated picture: a fall can break a weakened hip bone at its narrow neck.'),
    dxa_scan: t('ภาพจำลอง: ตรวจความหนาแน่นกระดูกโดยนอนนิ่ง ๆ แขนของเครื่องเลื่อนผ่านด้านบน ไม่เจ็บ', 'Simulated picture: you lie still while the scanner arm passes above you. It does not hurt.'),
    slow_breakdown: t('ภาพจำลอง: ยากลุ่มนี้ทำให้เซลล์ที่สลายกระดูกทำงานช้าลง เนื้อกระดูกจึงไม่หายไปเร็ว', 'Simulated picture: this kind of medicine slows the cells that dissolve bone, so less bone is lost.'),
    build_bone: t('ภาพจำลอง: ยานี้ช่วยให้เซลล์สร้างกระดูกเติมเนื้อกระดูกใหม่', 'Simulated picture: this medicine helps the bone-building cells lay down new bone.'),
    calcium_absorption: t('ภาพจำลอง: วิตามินดีช่วยให้ลำไส้ดูดซึมแคลเซียมเข้าสู่เลือดไปยังกระดูก', 'Simulated picture: vitamin D helps the gut take calcium into the blood, which carries it to the bones.'),
    muscle_support: t('ภาพจำลอง: กล้ามเนื้อสะโพกและต้นขาที่แข็งแรงช่วยพยุงกระดูกและทำให้ทรงตัวได้ดี', 'Simulated picture: strong hip and thigh muscles support the bones and keep you steady.')
  };

  var ANATOMY_MEDIA = {
    bone_loss: { type: 'video', src: 'media/anatomy/anat_bone_loss.mp4', poster: 'media/anatomy/anat_bone_loss.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    build_bone: { type: 'video', src: 'media/anatomy/anat_build_bone.mp4', poster: 'media/anatomy/anat_build_bone.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    calcium_absorption: { type: 'video', src: 'media/anatomy/anat_calcium_absorption.mp4', poster: 'media/anatomy/anat_calcium_absorption.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    dxa_scan: { type: 'video', src: 'media/anatomy/anat_dxa_scan.mp4', poster: 'media/anatomy/anat_dxa_scan.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    hip_fracture: { type: 'video', src: 'media/anatomy/anat_hip_fracture.mp4', poster: 'media/anatomy/anat_hip_fracture.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    muscle_support: { type: 'video', src: 'media/anatomy/anat_muscle_support.mp4', poster: 'media/anatomy/anat_muscle_support.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    slow_breakdown: { type: 'video', src: 'media/anatomy/anat_slow_breakdown.mp4', poster: 'media/anatomy/anat_slow_breakdown.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 },
    spine_fracture: { type: 'video', src: 'media/anatomy/anat_spine_fracture.mp4', poster: 'media/anatomy/anat_spine_fracture.jpg', w: 1280, h: 720, clipW: 1280, clipH: 720 }
  };

  function getAnatomyMedia(key) {
    var entry = ANATOMY_MEDIA[key];
    return entry && entry.src ? entry : null;
  }

  /** Romosozumab also slows breakdown, but building is what sets these two apart. */
  function medAnatomyKey(med) {
    return med.id === 'teriparatide' || med.id === 'romosozumab' ? 'build_bone' : 'slow_breakdown';
  }

  function getExercisesForPatient(level, avoidTags) {
    avoidTags = avoidTags || [];
    return EXERCISE_LIST.filter(function (ex) {
      if (ex.levels.indexOf(level) === -1) return false;
      return !ex.avoidIf.some(function (tag) { return avoidTags.indexOf(tag) !== -1; });
    });
  }

  var SAFETY_ITEMS = [
    { id: 'bedroom_nightlight', room: 'bedroom', priority: 4, icon: '💡', name: t('มีไฟกลางคืนหรือไฟหัวเตียงที่เปิดได้ง่าย', 'A night light or bedside lamp within easy reach') },
    { id: 'bedroom_clear_path', room: 'bedroom', priority: 5, icon: '🚶', name: t('ทางเดินจากเตียงไปห้องน้ำโล่ง ไม่มีของวางกีดขวาง', 'A clear path from the bed to the bathroom') },
    { id: 'bedroom_phone_reach', room: 'bedroom', priority: 3, icon: '📱', name: t('มีโทรศัพท์วางใกล้เตียง หยิบถึงขณะนอน', 'A phone beside the bed you can reach lying down') },
    { id: 'bedroom_bed_height', room: 'bedroom', priority: 2, icon: '🛏️', name: t('เตียงสูงพอดี นั่งแล้วเท้าแตะพื้น ลุกง่าย', 'The bed is the right height — feet touch the floor when sitting') },

    { id: 'bathroom_grab_bar', room: 'bathroom', priority: 5, icon: '🦯', name: t('มีราวจับข้างโถส้วมและในที่อาบน้ำ', 'Grab bars beside the toilet and in the shower') },
    { id: 'bathroom_nonslip_mat', room: 'bathroom', priority: 5, icon: '🧼', name: t('มีแผ่นกันลื่นในที่อาบน้ำ', 'A non-slip mat in the shower area') },
    { id: 'bathroom_dry_floor', room: 'bathroom', priority: 4, icon: '💧', name: t('พื้นห้องน้ำแห้งเสมอ ไม่มีน้ำขังหรือคราบสบู่', 'The bathroom floor is kept dry, with no puddles or soap film') },
    { id: 'bathroom_raised_toilet', room: 'bathroom', priority: 3, icon: '🚽', name: t('โถส้วมแบบนั่งราบ สูงพอดี ลุกได้สะดวก', 'A sitting toilet at a height you can get up from easily') },
    { id: 'bathroom_lighting', room: 'bathroom', priority: 3, icon: '🔆', name: t('ห้องน้ำสว่างเพียงพอทั้งกลางวันและกลางคืน', 'The bathroom is bright enough day and night') },

    { id: 'stairs_handrail', room: 'stairs', priority: 5, icon: '🪜', name: t('มีราวจับบันไดที่มั่นคง อย่างน้อยหนึ่งข้างตลอดแนว', 'A firm handrail running the full length, on at least one side') },
    { id: 'stairs_edge_marking', room: 'stairs', priority: 4, icon: '📏', name: t('ขอบขั้นบันไดเห็นชัด หรือมีแถบสีตัดกันติดไว้', 'Step edges are easy to see, or marked with contrasting tape') },
    { id: 'stairs_lighting', room: 'stairs', priority: 4, icon: '🔦', name: t('บันไดมีแสงสว่างพอ และมีสวิตช์ไฟทั้งบนและล่าง', 'The stairs are well lit, with a switch at the top and bottom') },
    { id: 'stairs_no_clutter', room: 'stairs', priority: 3, icon: '📦', name: t('ไม่มีของวางบนขั้นบันได', 'Nothing is left sitting on the steps') },

    { id: 'kitchen_reachable_shelf', room: 'kitchen', priority: 4, icon: '🥫', name: t('ของที่ใช้บ่อยอยู่ในระดับเอวถึงไหล่ ไม่ต้องปีนหรือเขย่ง', 'Everyday items sit between waist and shoulder height — no climbing or stretching') },
    { id: 'kitchen_nonslip_mat', room: 'kitchen', priority: 3, icon: '🧽', name: t('มีแผ่นกันลื่นหน้าอ่างล้างจาน', 'A non-slip mat in front of the sink') },
    { id: 'kitchen_cord_clutter', room: 'kitchen', priority: 3, icon: '🔌', name: t('ไม่มีสายไฟหรือสายอุปกรณ์พาดผ่านทางเดิน', 'No cords or cables run across the walkway') },
    { id: 'kitchen_spill_clean', room: 'kitchen', priority: 3, icon: '🧹', name: t('เช็ดน้ำหรือน้ำมันที่หกทันที', 'Spills of water or oil are wiped up straight away') },

    { id: 'outdoors_no_rugs', room: 'outdoors', priority: 4, icon: '🪞', name: t('ไม่มีพรมเช็ดเท้าเลื่อนได้หรือของวางขวางทางเข้าบ้าน', 'No sliding door mats or clutter at the entrance') },
    { id: 'outdoors_stepedge', room: 'outdoors', priority: 3, icon: '⚠️', name: t('ทางต่างระดับหรือธรณีประตูเห็นชัด หรือทำเครื่องหมายไว้', 'Steps and door thresholds are easy to see, or marked') },
    { id: 'outdoors_lighting', room: 'outdoors', priority: 3, icon: '🌙', name: t('ทางเข้าบ้านและบริเวณรอบบ้านมีไฟส่องสว่างตอนกลางคืน', 'The entrance and surrounds are lit at night') }
  ];

  function computeSafetyScore(checkedIds) {
    checkedIds = checkedIds || [];
    var checkedSet = {};
    checkedIds.forEach(function (id) { checkedSet[id] = true; });
    var unchecked = SAFETY_ITEMS.filter(function (item) { return !checkedSet[item.id]; });
    unchecked.sort(function (a, b) { return b.priority - a.priority; });
    return {
      score: SAFETY_ITEMS.length - unchecked.length,
      max: SAFETY_ITEMS.length,
      priorityFixes: unchecked.slice(0, 3)
    };
  }

  var SAFETY_REAUDIT_DAYS = 182;
  function isSafetyAuditDue(lastAuditDate, todayStr) {
    if (!lastAuditDate) return true;
    return daysBetween(lastAuditDate, todayStr || formatYMD(new Date())) >= SAFETY_REAUDIT_DAYS;
  }

  var HEIGHT_CHECK_DAYS = 182;
  var HEIGHT_LOSS_FLAG_CM = 2;

  function checkHeightLoss(baselineCm, currentCm) {
    if (typeof baselineCm !== 'number' || typeof currentCm !== 'number') return false;
    return (baselineCm - currentCm) >= HEIGHT_LOSS_FLAG_CM;
  }

  function isHeightCheckDue(lastHeightDate, todayStr) {
    if (!lastHeightDate) return true;
    return daysBetween(lastHeightDate, todayStr || formatYMD(new Date())) >= HEIGHT_CHECK_DAYS;
  }

  function isSelfTestDue(lastSelfTestDate, todayStr) {
    if (!lastSelfTestDate) return true;
    return daysBetween(lastSelfTestDate, todayStr || formatYMD(new Date())) >= SELF_TEST_FRESH_DAYS;
  }

  var CHECKIN_INTERVAL_DAYS = 28;
  function isMonthlyCheckinDue(lastCheckinDate, todayStr) {
    if (!lastCheckinDate) return true;
    return daysBetween(lastCheckinDate, todayStr || formatYMD(new Date())) >= CHECKIN_INTERVAL_DAYS;
  }

  function computeAdherenceStreak(isoDates, todayIsoDate) {
    isoDates = isoDates || [];
    if (!isoDates.length) return 0;
    var dateSet = {};
    isoDates.forEach(function (d) { dateSet[d] = true; });
    var cursor = todayIsoDate || formatYMD(new Date());
    var streak = 0;
    while (dateSet[cursor]) {
      streak += 1;
      cursor = addDaysSafe(cursor, -1);
    }
    return streak;
  }

  function monthKey(dateStr) {
    return String(dateStr).slice(0, 7);
  }

  function recentMonthKeys(count, todayStr) {
    var today = todayStr ? parseYMD(todayStr) : new Date();
    var keys = [];
    for (var i = count - 1; i >= 0; i--) {
      var d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      keys.push(formatYMD(d).slice(0, 7));
    }
    return keys;
  }

  function buildMonthlyCounts(dates, monthsBack, todayStr) {
    var keys = recentMonthKeys(monthsBack || 6, todayStr);
    var counts = {};
    (dates || []).forEach(function (d) {
      var key = monthKey(d);
      counts[key] = (counts[key] || 0) + 1;
    });
    return keys.map(function (key) {
      return { label: key, value: counts[key] || 0 };
    });
  }

  function buildTimeSeries(entries, valueKey) {
    return (entries || []).map(function (entry) {
      return { label: entry.date, value: entry[valueKey] };
    }).filter(function (point) {
      return typeof point.value === 'number' && !isNaN(point.value);
    });
  }

  // ---- submission rules: shared with apps-script/Code.gs, keep both copies identical ----
  // What the backend accepts, checked the same way in the app (before a record
  // is queued) and in the Apps Script (because anyone can post to it). A test
  // compares the two copies line by line.

  var PROTOCOL_VERSION = 3;
  var HN_PATTERN = /^[A-Za-z0-9][A-Za-z0-9\/-]{0,19}$/;
  // 32 random bytes, base64url: the phone's key, made at registration.
  var DEVICE_KEY_PATTERN = /^[A-Za-z0-9_-]{43}$/;
  // 'pdpa-' + the first 12 hex digits of SHA-256 over the consent notice as
  // shown (title, body and checkbox; Thai then English). A new wording needs a
  // new entry here; older entries stay so records queued offline still arrive.
  var CONSENT_VERSIONS = ['pdpa-068d6b909058'];
  var CONSENT_LANGS = ['th', 'en'];
  var CONSENT_MAX_AGE_DAYS = 400;
  var CLOCK_SKEW_MS = 2 * 24 * 60 * 60 * 1000;
  var PATIENT_SEXES = ['female', 'male'];
  var PATIENT_AGE = { min: 18, max: 120 };
  var EARLIEST_RECORD_DATE = '2020-01-01';
  var EARLIEST_SCAN_DATE = '1990-01-01';
  var BONE_STATUSES = ['unknown', 'normal', 'osteopenia', 'osteoporosis', 'severeOsteoporosis'];
  var FALL_RISKS = ['low', 'moderate', 'high'];
  // bisphosphonate_weekly is the pre-2026-09 id, still possible in an old queue.
  var MEDICATIONS = ['alendronate', 'risedronate', 'ibandronate', 'denosumab', 'zoledronate', 'teriparatide', 'romosozumab', 'bisphosphonate_weekly'];
  var FRAX_TOOLS = ['incomplete', 'FRAX-official', 'app-estimate'];

  var REGISTRATION_FIELDS = ['token', 'schemaVersion', 'patientId', 'hn', 'yearOfBirth', 'age', 'sex',
    'consent', 'consentVersion', 'consentAt', 'consentLang', 'deviceKey'];
  var RECORD_ENVELOPE = ['token', 'schemaVersion', 'patientId', 'deviceKey', 'date', 'type'];

  // Ranges are the app's own input limits: nothing the app lets a patient
  // enter is refused, and nothing outside what a body can measure is stored.
  var RECORD_SCHEMAS = {
    checkin: {
      atLeastOne: true,
      fields: {
        heightCm: { type: 'number', min: 100, max: 210 },
        chairStandReps: { type: 'integer', min: 0, max: 60 },
        tugSeconds: { type: 'number', min: 4, max: 300 },
        safetyScore: { type: 'integer', min: 0, max: 50 },
        falls: { type: 'integer', min: 0, max: 1 },
        missedDoses: { type: 'integer', min: 0, max: 1 },
        balanceLevel: { type: 'integer', min: 1, max: 3 },
        boneStatus: { type: 'enum', values: BONE_STATUSES },
        fallRisk: { type: 'enum', values: FALL_RISKS }
      }
    },
    falls: {
      fields: {
        injured: { type: 'integer', min: 0, max: 1, required: true },
        cause: { type: 'text', max: 200 }
      }
    },
    adherence: {
      fields: {
        medication: { type: 'enum', values: MEDICATIONS, required: true },
        doseNumber: { type: 'integer', min: 1, max: 5000, required: true }
      }
    },
    // Estimates from the food-frequency answers (0-21 servings a week of each
    // food), so the ceiling is what those answers can produce, not intake.
    nutrition: {
      atLeastOne: true,
      fields: {
        calciumIntakeMg: { type: 'number', min: 0, max: 10000 },
        calciumSupplementMg: { type: 'number', min: 0, max: 3000 },
        vitaminDSupplementIu: { type: 'number', min: 0, max: 10000 },
        proteinIntakeG: { type: 'number', min: 0, max: 1500 }
      }
    },
    bmd: {
      fields: {
        scanDate: { type: 'scanDate', required: true },
        spineT: { type: 'number', min: -6, max: 6 },
        hipT: { type: 'number', min: -6, max: 6 },
        lowestT: { type: 'number', min: -6, max: 6, required: true },
        boneStatus: { type: 'enum', values: BONE_STATUSES }
      }
    },
    frax: {
      fields: {
        tool: { type: 'enum', values: FRAX_TOOLS, required: true },
        weightKg: { type: 'number', min: 25, max: 200 },
        heightCm: { type: 'number', min: 100, max: 210 },
        bmi: { type: 'number', min: 10, max: 80 },
        majorFractureRisk: { type: 'number', min: 0, max: 100 },
        hipFractureRisk: { type: 'number', min: 0, max: 100 }
      }
    }
  };

  function isPresent(value) {
    return value !== undefined && value !== null && value !== '';
  }

  /** A yyyy-MM-dd string naming a day that exists: 2026-02-30 is refused. */
  function isRealDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    var y = Number(value.slice(0, 4));
    var m = Number(value.slice(5, 7));
    var d = Number(value.slice(8, 10));
    var t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  function shiftDate(ymd, days) {
    var t = new Date(Date.UTC(Number(ymd.slice(0, 4)), Number(ymd.slice(5, 7)) - 1, Number(ymd.slice(8, 10)) + days));
    return t.toISOString().slice(0, 10);
  }

  function isWholeNumber(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
  }

  function fieldIsValid(rule, value, payload) {
    if (rule.type === 'number' || rule.type === 'integer') {
      if (typeof value !== 'number' || !isFinite(value)) return false;
      if (rule.type === 'integer' && Math.floor(value) !== value) return false;
      return value >= rule.min && value <= rule.max;
    }
    if (rule.type === 'enum') return rule.values.indexOf(value) !== -1;
    if (rule.type === 'text') return typeof value === 'string' && value.length <= rule.max;
    if (rule.type === 'scanDate') return isRealDate(value) && value >= EARLIEST_SCAN_DATE && value <= payload.date;
    return false;
  }

  /** Checks that need two fields at once. */
  function crossCheck(payload) {
    var errors = [];
    if (payload.type === 'bmd') {
      var scores = [payload.spineT, payload.hipT].filter(isPresent);
      if (!scores.length) errors.push('missing spineT');
      else if (Math.abs(Math.min.apply(null, scores) - payload.lowestT) > 0.001) errors.push('invalid lowestT');
    }
    if (payload.type === 'frax') {
      var hasWeight = isPresent(payload.weightKg);
      var hasHeight = isPresent(payload.heightCm);
      if (isPresent(payload.bmi)) {
        var metres = payload.heightCm / 100;
        if (!hasWeight || !hasHeight) errors.push('invalid bmi');
        else if (Math.abs(Math.round(payload.weightKg / (metres * metres) * 10) / 10 - payload.bmi) > 0.15) errors.push('invalid bmi');
      }
      var hasMajor = isPresent(payload.majorFractureRisk);
      var hasHip = isPresent(payload.hipFractureRisk);
      // On a real FRAX report the hip figure is never the larger: a hip fracture
      // is one of the major osteoporotic fractures. The app's own estimate can
      // put it above for high-risk profiles, and is sent as it is shown.
      if (payload.tool === 'FRAX-official' && hasMajor && hasHip && payload.hipFractureRisk > payload.majorFractureRisk) {
        errors.push('invalid hipFractureRisk');
      }
      if (payload.tool !== 'incomplete' && !hasMajor && !hasHip) errors.push('missing majorFractureRisk');
    }
    return errors;
  }

  /**
   * Every reason a record would be refused, first one first. todayYmd is the
   * checker's own date; a record may be dated up to one day ahead of it, for
   * the phone and the script sitting either side of midnight.
   */
  function checkRecord(payload, todayYmd) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return ['invalid request'];
    if (payload.schemaVersion !== PROTOCOL_VERSION || typeof payload.deviceKey !== 'string' ||
        !DEVICE_KEY_PATTERN.test(payload.deviceKey)) return ['app update required'];
    var schema = Object.prototype.hasOwnProperty.call(RECORD_SCHEMAS, payload.type) ? RECORD_SCHEMAS[payload.type] : null;
    if (!schema) return ['unknown record type'];

    var errors = [];
    if (typeof payload.token !== 'string' || !payload.token) errors.push('missing token');
    if (typeof payload.patientId !== 'string' || !HN_PATTERN.test(payload.patientId)) errors.push('invalid patientId');
    if (!isRealDate(payload.date) || payload.date < EARLIEST_RECORD_DATE || payload.date > shiftDate(todayYmd, 1)) {
      errors.push('invalid date');
    }
    Object.keys(payload).forEach(function (key) {
      if (RECORD_ENVELOPE.indexOf(key) === -1 && !Object.prototype.hasOwnProperty.call(schema.fields, key)) {
        errors.push('unexpected field ' + key);
      }
    });
    var present = 0;
    Object.keys(schema.fields).forEach(function (name) {
      var rule = schema.fields[name];
      if (!isPresent(payload[name])) {
        if (rule.required) errors.push('missing ' + name);
        return;
      }
      present += 1;
      if (!fieldIsValid(rule, payload[name], payload)) errors.push('invalid ' + name);
    });
    if (schema.atLeastOne && present === 0) errors.push('missing measurement');
    return errors.length ? errors : crossCheck(payload);
  }

  /**
   * Every reason a registration would be refused. The consent fields are the
   * evidence of what was agreed to, in which language and when; they say
   * nothing about who agreed (see "Identity" in the README).
   */
  function checkRegistration(payload, nowMs) {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return ['invalid request'];
    if (payload.schemaVersion !== PROTOCOL_VERSION || typeof payload.deviceKey !== 'string' ||
        !DEVICE_KEY_PATTERN.test(payload.deviceKey)) return ['app update required'];

    var errors = [];
    Object.keys(payload).forEach(function (key) {
      if (REGISTRATION_FIELDS.indexOf(key) === -1) errors.push('unexpected field ' + key);
    });
    if (typeof payload.token !== 'string' || !payload.token) errors.push('missing token');
    if (typeof payload.patientId !== 'string' || !HN_PATTERN.test(payload.patientId)) errors.push('invalid patientId');
    else if (payload.hn !== payload.patientId) errors.push('invalid hn');

    // The calendar year in Bangkok, as on the patient's phone: in the first
    // hours of 1 January the UTC year is still the old one.
    var year = new Date(nowMs + 7 * 3600000).getUTCFullYear();
    var yob = payload.yearOfBirth;
    if (!isPresent(yob)) errors.push('missing yearOfBirth');
    else if (!isWholeNumber(yob) || year - yob < PATIENT_AGE.min || year - yob > PATIENT_AGE.max) errors.push('invalid yearOfBirth');
    if (!isPresent(payload.age)) errors.push('missing age');
    else if (!isWholeNumber(payload.age) || (isWholeNumber(yob) && Math.abs(year - yob - payload.age) > 1)) errors.push('invalid age');
    if (!isPresent(payload.sex)) errors.push('missing sex');
    else if (PATIENT_SEXES.indexOf(payload.sex) === -1) errors.push('invalid sex');

    if (payload.consent !== true) errors.push('missing consent');
    if (CONSENT_VERSIONS.indexOf(payload.consentVersion) === -1) errors.push('invalid consentVersion');
    var at = typeof payload.consentAt === 'string' &&
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.test(payload.consentAt)
      ? Date.parse(payload.consentAt) : NaN;
    if (isNaN(at) || at > nowMs + CLOCK_SKEW_MS || at < nowMs - CONSENT_MAX_AGE_DAYS * 86400000) errors.push('invalid consentAt');
    if (CONSENT_LANGS.indexOf(payload.consentLang) === -1) errors.push('invalid consentLang');
    return errors;
  }
  // ---- end submission rules ----

  /** The notice a patient agrees to at registration; see CONSENT_VERSIONS. */
  var PDPA_NOTICE_VERSION = CONSENT_VERSIONS[CONSENT_VERSIONS.length - 1];

  /**
   * What the app sends to register. consent is the evidence the patient
   * ticked: which notice (consentVersion), in which language and when. The
   * device key is what later records are checked against.
   */
  function buildRegistrationPayload(fields, token, deviceKey) {
    fields = fields || {};
    var birthYear = normalizeBirthYear(fields.yearOfBirth);
    var consent = fields.consent && typeof fields.consent === 'object' ? fields.consent : null;
    return {
      schemaVersion: PROTOCOL_VERSION,
      token: token,
      patientId: fields.hn || null,
      hn: fields.hn || null,
      yearOfBirth: birthYear,
      age: deriveAge(fields.yearOfBirth),
      sex: fields.sex || null,
      consent: !!consent,
      consentVersion: consent ? consent.version : null,
      consentAt: consent ? consent.at : null,
      consentLang: consent ? consent.lang : null,
      deviceKey: deviceKey || null
    };
  }

  /**
   * An HN is the patient's key in the doctor's Google Sheet. Letters, digits,
   * '-' and '/', starting with a letter or digit, at most 20 characters — so it
   * can never begin with '=', '+', '-' or '@', which a spreadsheet would read
   * as the start of a formula. The Apps Script checks the same rule, because
   * anyone can post to it directly.
   */
  function isValidHn(hn) {
    return typeof hn === 'string' && HN_PATTERN.test(hn);
  }

  /**
   * An HN as a patient might type or paste it, made regular before it is
   * checked: Thai digits become 0-9 and spaces go ("๐๐๑ ๒๓๔๕" is 0012345).
   * Nothing else changes, so an HN already registered still matches.
   */
  function normalizeHn(raw) {
    var thaiDigits = '\u0e50\u0e51\u0e52\u0e53\u0e54\u0e55\u0e56\u0e57\u0e58\u0e59';
    return String(raw === undefined || raw === null ? '' : raw)
      .replace(/[\u0e50-\u0e59]/g, function (d) { return String(thaiDigits.indexOf(d)); })
      .replace(/\s+/g, '');
  }

  function validateRegistrationPayload(payload, nowMs) {
    var errors = checkRegistration(payload, nowMs === undefined ? Date.now() : nowMs);
    return { valid: errors.length === 0, errors: errors };
  }

  /** The record as the Apps Script will judge it; todayYmd defaults to the phone's date. */
  function validateRecord(payload, todayYmd) {
    var errors = checkRecord(payload, todayYmd || formatYMD(new Date()));
    return { valid: errors.length === 0, errors: errors };
  }

  /** 32 random bytes as base64url, the phone's registration key. */
  function encodeDeviceKey(bytes) {
    var alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    var out = '';
    var bits = 0;
    var value = 0;
    for (var i = 0; i < bytes.length; i++) {
      value = (value << 8) | bytes[i];
      bits += 8;
      while (bits >= 6) {
        bits -= 6;
        out += alphabet.charAt((value >> bits) & 63);
      }
      value &= (1 << bits) - 1;
    }
    if (bits > 0) out += alphabet.charAt((value << (6 - bits)) & 63);
    return out;
  }

  function renderResourceCard(link, lang) {
    lang = lang === 'en' ? 'en' : 'th';
    var titleEntry = CONTENT[link.titleKey];
    var descEntry = CONTENT[link.descKey];
    return {
      title: titleEntry ? titleEntry[lang] : '',
      description: descEntry ? descEntry[lang] : ''
    };
  }

  function buildDedupKey(patientId, dateStr, type) {
    return patientId + '_' + dateStr + '_' + type;
  }

  function dedupeRecords(records) {
    var seen = {};
    var result = [];
    (records || []).forEach(function (r) {
      var key = buildDedupKey(r.patientId, r.date, r.type);
      if (!seen[key]) {
        seen[key] = true;
        result.push(r);
      }
    });
    return result;
  }

  var MERGEABLE_RECORD_TYPES = ['checkin', 'nutrition', 'bmd'];

  /**
   * A day can produce several check-in measurements (height, then a
   * self-test, then a safety score). They belong in one record, so a new
   * one merges into a queued record with the same dedup key rather than
   * queuing a second request that the backend would have to reconcile.
   * Falls are left alone: two falls in one day are two real events.
   */
  function queueRecord(queue, record) {
    queue = queue || [];
    if (MERGEABLE_RECORD_TYPES.indexOf(record.type) !== -1) {
      var key = buildDedupKey(record.patientId, record.date, record.type);
      for (var i = 0; i < queue.length; i++) {
        var queued = queue[i];
        if (queued.kind === 'record' && buildDedupKey(queued.payload.patientId, queued.payload.date, queued.payload.type) === key) {
          queue[i] = { kind: 'record', payload: Object.assign({}, queued.payload, record) };
          return queue;
        }
      }
    }
    queue.push({ kind: 'record', payload: record });
    return queue;
  }

  var RESOURCE_LINKS = [
    { id: 'topf', titleKey: 'resTopfTitle', descKey: 'resTopfDesc', url: 'https://www.topf.or.th' },
    { id: 'otago', titleKey: 'resOtagoTitle', descKey: 'resOtagoDesc', url: 'https://www.otago.ac.nz' },
    { id: 'steadi', titleKey: 'resSteadiTitle', descKey: 'resSteadiDesc', url: 'https://www.cdc.gov/steadi' },
    { id: 'who_falls', titleKey: 'resWhoTitle', descKey: 'resWhoDesc', url: 'https://www.who.int' }
  ];

  /**
   * Dr. Sorawut's own patient-education site. The app links the home page and
   * the three articles that match what the app covers; the English pages live
   * under /en with the same paths.
   */
  var DOCTOR_SITE = {
    base: 'https://easybone.org',
    name: t('รู้เรื่องกระดูกและข้อ', 'Easyortho'),
    pages: [
      { id: 'osteoporosis', icon: '🦴', path: '/conditions/osteoporosis', title: t('โรคกระดูกพรุน', 'Osteoporosis') },
      { id: 'dxa', icon: '🩻', path: '/examinations/bone-density-scan', title: t('การตรวจความหนาแน่นกระดูก (DXA)', 'Bone density scan (DXA)') },
      { id: 'balance', icon: '⚖️', path: '/rehabilitation/balance-and-fall-prevention', title: t('การฝึกการทรงตัวและการป้องกันการล้ม', 'Balance training and preventing falls') }
    ]
  };

  function doctorSiteUrl(path, lang) {
    return DOCTOR_SITE.base + (lang === 'en' ? '/en' : '') + (path || (lang === 'en' ? '' : '/'));
  }

  var RED_FLAGS = [
    { id: 'hip_pain', severity: 'critical', icon: '🦴', key: 'alertHipPain', actionKey: 'alertHipPainAction', call: 'ems' },
    { id: 'head_injury', severity: 'critical', icon: '🩸', key: 'alertHeadInjury', actionKey: 'alertHeadInjuryAction', call: 'ems' },
    { id: 'neuro', severity: 'critical', icon: '⚡', key: 'alertNeuro', actionKey: 'alertNeuroAction', call: 'ems' },
    { id: 'back_pain', severity: 'serious', icon: '🔥', key: 'alertBackPain', actionKey: 'alertBackPainAction', call: 'hospital' }
  ];

  var ALERT_CONTACTS = {
    hospitalPhone: '02 839 6000',
    emsPhone: '1669'
  };

  var DOCTOR = {
    name: t('รศ.นพ.สรวุฒิ ธรรมยงค์กิจ', 'Assoc. Prof. Sorawut Thamyongkit, M.D.'),
    hospitalPhone: ALERT_CONTACTS.hospitalPhone
  };

  var BMD_SITES = [
    { id: 'spine', labelKey: 'bmdSpine', color: 'var(--series-1)' },
    { id: 'hip', labelKey: 'bmdHip', color: 'var(--series-2)' }
  ];

  function buildBmdSeries(bmdLogs, site) {
    return (bmdLogs || []).map(function (entry) {
      return { label: entry.date, value: entry[site + 'T'] };
    }).filter(function (point) {
      return typeof point.value === 'number' && !isNaN(point.value);
    });
  }

  function hasBmdData(bmdLogs) {
    return buildBmdSeries(bmdLogs, 'spine').length > 0 || buildBmdSeries(bmdLogs, 'hip').length > 0;
  }

  /**
   * Bone status follows the lowest T-score of the sites measured, which is
   * how a DXA report is read, so recording a scan updates the diagnosis.
   */
  function lowestTScore(bmdEntry) {
    if (!bmdEntry) return null;
    var values = [bmdEntry.spineT, bmdEntry.hipT].filter(function (v) {
      return typeof v === 'number' && !isNaN(v);
    });
    return values.length ? Math.min.apply(null, values) : null;
  }

  function latestBmdEntry(bmdLogs) {
    var withScores = (bmdLogs || []).filter(function (e) { return lowestTScore(e) !== null; });
    if (!withScores.length) return null;
    return withScores.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).pop();
  }

  /**
   * FRAX is the reference tool, but its coefficients are licensed and not
   * published, so this file cannot reproduce it. The card therefore works in
   * two modes:
   *
   *   1. The official result. A clinician runs frax.shef.ac.uk and records
   *      the two percentages here. These are shown as the official figures.
   *   2. The app's own estimate, used only when no official result exists.
   *      It is a multiplicative model - a population baseline for the
   *      patient's age and sex, multiplied by a relative risk for each factor
   *      present - and it is labelled everywhere as the app's estimate, never
   *      as FRAX.
   *
   * Source of the multipliers: the pooled relative risks published in the
   * meta-analyses behind FRAX (Kanis and colleagues), and for bone density
   * the per-standard-deviation gradient of risk (Marshall and colleagues).
   *
   * Applied naively this reads two to three times above FRAX. Three
   * corrections bring it back into range, the first two following from the
   * same fact: the baseline is a population *average*, not a risk-free
   * person.
   *
   *   - Each published relative risk compares people with the factor against
   *     people without it. Applying it whole to an average that already
   *     contains people with the factor counts that risk twice. So each is
   *     rescaled against the average: rr / (1 + prevalence * (rr - 1)).
   *     A factor of average prevalence therefore multiplies by roughly its
   *     excess over the average, not by its full published figure.
   *   - The T-score is measured against the average score for that age, not
   *     against a young adult's. A 75-year-old with a T-score of -1.9 is
   *     typical of her age, so she gets no bone-density multiplier, while a
   *     better-than-average scan lowers the estimate.
   *   - Stacked factors are pulled back by ESTIMATE_STACKING_EXPONENT,
   *     because they overlap rather than compound cleanly.
   *
   * t13_frax_medication checks the result against published FRAX ranges for
   * three reference profiles, so this cannot drift off by multiples again.
   * It is still coarse - no competing-mortality or dose-response terms -
   * hence the caps below, and the range rather than a single figure.
   */
  var FRAX_URL = 'https://frax.shef.ac.uk/FRAX/tool.aspx?country=57';

  /**
   * majorRr / hipRr are the published relative risks. prevalence is roughly
   * how common the factor is among older people here, and is only used to
   * rescale the relative risk against the population average - see above.
   */
  var FRAX_FACTORS = [
    { id: 'previousFracture', labelKey: 'fraxPreviousFracture', fromProfile: 'priorFragilityFracture', majorRr: 1.86, hipRr: 1.85, prevalence: 0.20 },
    { id: 'parentHipFracture', labelKey: 'fraxParentHipFracture', majorRr: 1.54, hipRr: 2.27, prevalence: 0.12 },
    { id: 'currentSmoking', labelKey: 'fraxSmoking', majorRr: 1.29, hipRr: 1.84, prevalence: 0.10 },
    { id: 'glucocorticoids', labelKey: 'fraxGlucocorticoids', fromProfile: 'longTermSteroid', majorRr: 2.31, hipRr: 2.48, prevalence: 0.03 },
    { id: 'rheumatoidArthritis', labelKey: 'fraxRheumatoid', majorRr: 1.95, hipRr: 1.95, prevalence: 0.02 },
    { id: 'secondaryOsteoporosis', labelKey: 'fraxSecondary', majorRr: 1.45, hipRr: 1.66, prevalence: 0.08 },
    { id: 'alcohol3Units', labelKey: 'fraxAlcohol', majorRr: 1.38, hipRr: 1.68, prevalence: 0.05 }
  ];

  /**
   * Ten-year probability (%) of a major osteoporotic fracture and of a hip
   * fracture for an *average* person of this age and sex - not a risk-free
   * one, which is why each relative risk is rescaled against it above.
   * meanTScore is the femoral neck T-score typical at that age, which the
   * bone-density step measures a patient's own scan against.
   *
   * These are approximate figures for an Asian population and are the one
   * part of this model that most needs local validation before a pilot -
   * replace them with Thai epidemiology and the estimate improves at once.
   */
  var FRAX_BASELINE_RISK = {
    female: [
      { minAge: 0, maxAge: 54, major: 4.0, hip: 0.4, meanTScore: -0.4 },
      { minAge: 55, maxAge: 59, major: 5.0, hip: 0.6, meanTScore: -0.7 },
      { minAge: 60, maxAge: 64, major: 6.5, hip: 1.0, meanTScore: -1.0 },
      { minAge: 65, maxAge: 69, major: 8.0, hip: 1.6, meanTScore: -1.3 },
      { minAge: 70, maxAge: 74, major: 10.0, hip: 2.6, meanTScore: -1.6 },
      { minAge: 75, maxAge: 79, major: 12.0, hip: 4.2, meanTScore: -1.9 },
      { minAge: 80, maxAge: 84, major: 13.5, hip: 6.0, meanTScore: -2.2 },
      { minAge: 85, maxAge: 200, major: 15.0, hip: 8.0, meanTScore: -2.5 }
    ],
    male: [
      { minAge: 0, maxAge: 54, major: 2.5, hip: 0.3, meanTScore: -0.2 },
      { minAge: 55, maxAge: 59, major: 3.0, hip: 0.4, meanTScore: -0.4 },
      { minAge: 60, maxAge: 64, major: 3.5, hip: 0.6, meanTScore: -0.6 },
      { minAge: 65, maxAge: 69, major: 4.2, hip: 1.0, meanTScore: -0.9 },
      { minAge: 70, maxAge: 74, major: 5.0, hip: 1.6, meanTScore: -1.2 },
      { minAge: 75, maxAge: 79, major: 6.0, hip: 2.6, meanTScore: -1.5 },
      { minAge: 80, maxAge: 84, major: 7.0, hip: 3.8, meanTScore: -1.8 },
      { minAge: 85, maxAge: 200, major: 8.0, hip: 5.0, meanTScore: -2.1 }
    ]
  };

  var FRAX_ESTIMATE_SOURCE = 'Kanis et al. (FRAX meta-analyses); Marshall et al. (BMD gradient of risk)';
  var LOW_BMI_THRESHOLD = 20;
  var LOW_BMI_RR = { major: 1.35, hip: 1.95, prevalence: 0.15 };
  var T_SCORE_RR_PER_SD = { major: 1.5, hip: 2.0 };
  /**
   * Risk factors overlap: someone with a previous fracture is also more
   * likely to have thin bone, so multiplying their relative risks whole
   * compounds the same underlying frailty several times. FRAX models the
   * overlap; this cannot, so the combined multiplier is raised to a power
   * below one instead. A single factor is left almost untouched, while
   * stacked ones are pulled back towards the published FRAX range.
   */
  var ESTIMATE_STACKING_EXPONENT = 0.75;
  var ESTIMATE_MULTIPLIER_CAP = { major: 8, hip: 12 };
  var ESTIMATE_RISK_CAP = { major: 90, hip: 70 };
  var ESTIMATE_RANGE_SPREAD = 0.3;

  function computeBmi(weightKg, heightCm) {
    var w = parseFloat(weightKg);
    var h = parseFloat(heightCm);
    if (!w || !h || h <= 0) return null;
    var meters = h / 100;
    return Math.round((w / (meters * meters)) * 10) / 10;
  }

  function baselineRiskFor(age, sex) {
    var table = FRAX_BASELINE_RISK[sex === 'male' ? 'male' : 'female'];
    for (var i = 0; i < table.length; i++) {
      if (age >= table[i].minAge && age <= table[i].maxAge) return table[i];
    }
    return table[table.length - 1];
  }

  function fraxFactorValue(factor, profile, answers) {
    if (factor.fromProfile === 'priorFragilityFracture') return !!profile.priorFragilityFracture;
    if (factor.fromProfile === 'longTermSteroid') return !!profile.longTermSteroid;
    return !!answers[factor.id];
  }

  function buildFraxWorksheet(profile, answers, bmdLogs) {
    profile = profile || {};
    answers = answers || {};
    var latest = latestBmdEntry(bmdLogs);
    return {
      age: profile.age === undefined ? null : profile.age,
      sex: profile.sex || null,
      weightKg: answers.weightKg === undefined ? null : answers.weightKg,
      heightCm: answers.heightCm === undefined ? null : answers.heightCm,
      bmi: computeBmi(answers.weightKg, answers.heightCm),
      femoralNeckTScore: latest && typeof latest.hipT === 'number' ? latest.hipT : null,
      factors: FRAX_FACTORS.map(function (factor) {
        return {
          id: factor.id,
          labelKey: factor.labelKey,
          fromAssessment: !!factor.fromProfile,
          value: fraxFactorValue(factor, profile, answers)
        };
      }),
      // FRAX never gives 0 % for a major fracture: a 0 there is a box filled in
      // for want of a result, so neither figure counts as the doctor's.
      recordedMajorRisk: fraxRecordUsable(answers) && typeof answers.majorFractureRisk === 'number' ? answers.majorFractureRisk : null,
      recordedHipRisk: fraxRecordUsable(answers) && typeof answers.hipFractureRisk === 'number' ? answers.hipFractureRisk : null,
      recordedOn: answers.recordedOn || null
    };
  }

  function fraxRecordUsable(answers) {
    if (answers.majorFractureRisk === 0) return false;
    return typeof answers.majorFractureRisk === 'number' || typeof answers.hipFractureRisk === 'number';
  }

  function fraxWorksheetComplete(worksheet) {
    return !!(worksheet && worksheet.age !== null && worksheet.sex && worksheet.bmi !== null);
  }

  function roundTo(value, places) {
    var factor = Math.pow(10, places || 1);
    return Math.round(value * factor) / factor;
  }

  /**
   * The app's own estimate, for when no official FRAX result has been
   * recorded. Returns the working as well as the numbers, so the card can
   * show exactly how it was arrived at rather than asking to be trusted.
   */
  /**
   * A published relative risk compares people who have the factor against
   * people who do not. The baseline is an average of both groups, so applying
   * the whole figure to it counts the factor twice. This rescales it against
   * that average.
   */
  function rrAboveAverage(rr, prevalence) {
    return rr / (1 + prevalence * (rr - 1));
  }

  function estimateFractureRisk(worksheet) {
    if (!fraxWorksheetComplete(worksheet)) return null;

    var baseline = baselineRiskFor(worksheet.age, worksheet.sex);
    var steps = [];
    var majorMultiplier = 1;
    var hipMultiplier = 1;

    function applyStep(labelKey, majorRr, hipRr, prevalence, extra) {
      var major = roundTo(rrAboveAverage(majorRr, prevalence), 2);
      var hip = roundTo(rrAboveAverage(hipRr, prevalence), 2);
      majorMultiplier *= major;
      hipMultiplier *= hip;
      var step = { labelKey: labelKey, majorRr: major, hipRr: hip };
      if (extra) Object.keys(extra).forEach(function (k) { step[k] = extra[k]; });
      steps.push(step);
    }

    FRAX_FACTORS.forEach(function (factor) {
      var present = worksheet.factors.filter(function (f) { return f.id === factor.id; })[0];
      if (!present || !present.value) return;
      applyStep(factor.labelKey, factor.majorRr, factor.hipRr, factor.prevalence);
    });

    if (worksheet.bmi !== null && worksheet.bmi < LOW_BMI_THRESHOLD) {
      applyStep('fraxLowBmi', LOW_BMI_RR.major, LOW_BMI_RR.hip, LOW_BMI_RR.prevalence);
    }

    // Measured against the average score for this age, so a typical scan
    // changes nothing and a better-than-average one lowers the estimate.
    if (typeof worksheet.femoralNeckTScore === 'number') {
      var sdBelowAverage = baseline.meanTScore - worksheet.femoralNeckTScore;
      if (Math.abs(sdBelowAverage) >= 0.1) {
        var majorBmdRr = roundTo(Math.pow(T_SCORE_RR_PER_SD.major, sdBelowAverage), 2);
        var hipBmdRr = roundTo(Math.pow(T_SCORE_RR_PER_SD.hip, sdBelowAverage), 2);
        majorMultiplier *= majorBmdRr;
        hipMultiplier *= hipBmdRr;
        steps.push({ labelKey: 'fraxBmdStep', majorRr: majorBmdRr, hipRr: hipBmdRr, tScore: worksheet.femoralNeckTScore });
      }
    }

    var overlapAdjusted = steps.length > 1 && majorMultiplier > 1;
    majorMultiplier = Math.pow(majorMultiplier, ESTIMATE_STACKING_EXPONENT);
    hipMultiplier = Math.pow(hipMultiplier, ESTIMATE_STACKING_EXPONENT);

    // A backstop for profiles that stack every factor at once.
    majorMultiplier = Math.min(majorMultiplier, ESTIMATE_MULTIPLIER_CAP.major);
    hipMultiplier = Math.min(hipMultiplier, ESTIMATE_MULTIPLIER_CAP.hip);

    var major = Math.min(baseline.major * majorMultiplier, ESTIMATE_RISK_CAP.major);
    var hip = Math.min(baseline.hip * hipMultiplier, ESTIMATE_RISK_CAP.hip);

    return {
      isEstimate: true,
      source: FRAX_ESTIMATE_SOURCE,
      baseline: { major: baseline.major, hip: baseline.hip },
      steps: steps,
      overlapAdjusted: overlapAdjusted,
      major: roundTo(major, 1),
      hip: roundTo(hip, 1),
      majorRange: [roundTo(major * (1 - ESTIMATE_RANGE_SPREAD), 1), roundTo(Math.min(major * (1 + ESTIMATE_RANGE_SPREAD), ESTIMATE_RISK_CAP.major), 1)],
      hipRange: [roundTo(hip * (1 - ESTIMATE_RANGE_SPREAD), 1), roundTo(Math.min(hip * (1 + ESTIMATE_RANGE_SPREAD), ESTIMATE_RISK_CAP.hip), 1)],
      usedTScore: typeof worksheet.femoralNeckTScore === 'number'
    };
  }

  /**
   * What the card should show: the official result when there is one, the
   * app's estimate otherwise, and never both as though they were equal.
   */
  function fractureRiskToShow(worksheet) {
    if (!worksheet) return null;
    if (worksheet.recordedMajorRisk !== null || worksheet.recordedHipRisk !== null) {
      return {
        isOfficial: true,
        major: worksheet.recordedMajorRisk,
        hip: worksheet.recordedHipRisk,
        recordedOn: worksheet.recordedOn
      };
    }
    var estimate = estimateFractureRisk(worksheet);
    return estimate ? Object.assign({ isOfficial: false }, estimate) : null;
  }

  function monthsBetween(fromDateStr, toDateStr) {
    if (!fromDateStr) return null;
    var from = parseYMD(fromDateStr);
    var to = parseYMD(toDateStr || formatYMD(new Date()));
    var months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    if (to.getDate() < from.getDate()) months -= 1;
    return Math.max(0, months);
  }

  /**
   * How long the patient has been on this drug, how many doses they have
   * recorded, and — for a fixed course such as romosozumab — where they are
   * in it.
   */
  function medicationProgress(medication, todayStr) {
    medication = medication || {};
    if (!medication.classId || !medication.startDate) return null;
    var med = getMedClass(medication.classId);
    if (!med) return null;
    var doses = (medication.adherenceLog || []).length;
    return {
      med: med,
      months: monthsBetween(medication.startDate, todayStr),
      doses: doses,
      isInjection: med.route.en.indexOf('njection') !== -1 || med.route.en.indexOf('rip into') !== -1,
      courseTotalDoses: med.courseTotalDoses || null,
      nextDoseNumber: med.courseTotalDoses ? Math.min(doses + 1, med.courseTotalDoses) : null,
      courseComplete: med.courseTotalDoses ? doses >= med.courseTotalDoses : false
    };
  }

  function archiveMedication(medication, endDateStr) {
    if (!medication || !medication.classId) return null;
    var end = endDateStr || formatYMD(new Date());
    return {
      classId: medication.classId,
      startDate: medication.startDate || null,
      endDate: end,
      months: medication.startDate ? monthsBetween(medication.startDate, end) : null,
      doses: (medication.adherenceLog || []).length
    };
  }

  /**
   * Change between the first and last reading, so the chart can state the
   * trend in words instead of leaving the patient to eyeball the slope.
   */
  function seriesChange(points, decimals) {
    if (!points || points.length < 2) return null;
    var first = points[0].value;
    var last = points[points.length - 1].value;
    var delta = last - first;
    var places = typeof decimals === 'number' ? decimals : 1;
    return {
      first: first,
      last: last,
      delta: delta,
      deltaText: (delta > 0 ? '+' : delta < 0 ? '−' : '') + Math.abs(delta).toFixed(places),
      direction: delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat',
      fromLabel: points[0].label,
      toLabel: points[points.length - 1].label
    };
  }

  var ONBOARDING_QUESTIONS = [
    { id: 'priorFragilityFracture', field: 'priorFragilityFracture', type: 'boolean', labelKey: 'qPriorFracture' },
    {
      id: 'fractureSite', field: 'fractureSite', type: 'choice', labelKey: 'qFractureSite',
      dependsOn: { field: 'priorFragilityFracture', value: true },
      options: [
        { value: 'hip', labelKey: 'siteHip' },
        { value: 'spine', labelKey: 'siteSpine' },
        { value: 'wrist', labelKey: 'siteWrist' },
        { value: 'humerus', labelKey: 'siteHumerus' },
        { value: 'other', labelKey: 'siteOther' }
      ]
    },
    { id: 'tScoreKnown', field: 'tScoreKnown', type: 'boolean', labelKey: 'qTScoreKnown' },
    { id: 'tScore', field: 'tScore', type: 'number', labelKey: 'qTScoreValue', helpKey: 'qTScoreHelp', dependsOn: { field: 'tScoreKnown', value: true } },
    // One tap per answer; 5 stands for "5 or more", which grades the same.
    { id: 'fallsLast12mo', field: 'fallsLast12mo', type: 'count', max: 5, labelKey: 'qFalls', helpKey: 'qFallsHelp' },
    { id: 'fallWithInjury', field: 'fallWithInjury', type: 'boolean', labelKey: 'qFallWithInjury', dependsOn: { field: 'fallsLast12mo', min: 1 } },
    { id: 'feelsUnsteady', field: 'feelsUnsteady', type: 'boolean', labelKey: 'qFeelsUnsteady' },
    { id: 'longTermSteroid', field: 'longTermSteroid', type: 'boolean', labelKey: 'qSteroid' },
    {
      id: 'currentMedClass', field: 'currentMedClass', type: 'choice', labelKey: 'qCurrentMed',
      options: [{ value: 'none', labelKey: 'none' }].concat(MED_CLASSES.map(function (m) {
        return { value: m.id, labelKey: null, label: m.name };
      }))
    },
    { id: 'walksWithAid', field: 'walksWithAid', type: 'boolean', labelKey: 'qWalkAid' },
    { id: 'fearOfFalling', field: 'fearOfFalling', type: 'boolean', labelKey: 'qFearFalling' }
  ];

  /**
   * Every key a tab can ask getSelfcareMedia for. Built from the medication
   * and safety data rather than typed out, so adding a medicine or a room
   * cannot leave its picture silently unreachable.
   */
  /** The three oral bisphosphonates share one "how to take it" picture. */
  function medCareImageKey(med) { return 'med_' + (med.careImage || med.id); }

  var SELFCARE_MEDIA_KEYS = ['test_chair_stand', 'test_tug', 'food_calcium', 'food_vitamin_d']
    .concat(MED_CLASSES.map(medCareImageKey).filter(function (k, i, all) { return all.indexOf(k) === i; }))
    .concat(SAFETY_ITEMS.reduce(function (rooms, item) {
      if (rooms.indexOf(item.room) === -1) rooms.push(item.room);
      return rooms;
    }, []).map(function (room) { return 'safety_' + room; }));

  return {
    SCHEMA_VERSION: SCHEMA_VERSION,
    BONE_STATUS: BONE_STATUS,
    FALL_RISK: FALL_RISK,
    T_SCORE_NORMAL: T_SCORE_NORMAL,
    T_SCORE_OSTEOPOROSIS: T_SCORE_OSTEOPOROSIS,
    CONTENT: CONTENT,
    LISTS: LISTS,
    parseYMD: parseYMD,
    formatYMD: formatYMD,
    addDaysSafe: addDaysSafe,
    addMonthsSafe: addMonthsSafe,
    daysBetween: daysBetween,
    normalizeBirthYear: normalizeBirthYear,
    deriveAge: deriveAge,
    resolveBoneStatus: resolveBoneStatus,
    resolveFallRisk: resolveFallRisk,
    defaultBalanceLevelForProfile: defaultBalanceLevelForProfile,
    resolveBalanceLevel: resolveBalanceLevel,
    canAdvanceBalanceLevel: canAdvanceBalanceLevel,
    CHAIR_STAND_NORMS: CHAIR_STAND_NORMS,
    chairStandNorm: chairStandNorm,
    meetsChairStandNorm: meetsChairStandNorm,
    TUG_THRESHOLD_SECONDS: TUG_THRESHOLD_SECONDS,
    isUsableTUG: isUsableTUG, meetsTUG: meetsTUG,
    SELF_TEST_FRESH_DAYS: SELF_TEST_FRESH_DAYS,
    LEVEL_SETTLE_DAYS: LEVEL_SETTLE_DAYS,
    MED_CLASSES: MED_CLASSES,
    getMedClass: getMedClass,
    computeNextDue: computeNextDue,
    resolveSchedule: resolveSchedule,
    medCadenceLabel: medCadenceLabel,
    migrateMedicationId: migrateMedicationId,
    MED_ID_MIGRATION: MED_ID_MIGRATION,
    NUTRITION_REVIEW_MONTHS: NUTRITION_REVIEW_MONTHS,
    isNutritionReviewDue: isNutritionReviewDue,
    CALCIUM_FOODS: CALCIUM_FOODS,
    CALCIUM_EXAMPLE_DAY: CALCIUM_EXAMPLE_DAY,
    VITD_FOODS: VITD_FOODS,
    FOOD_AVOID_ITEMS: FOOD_AVOID_ITEMS,
    DAY_SHORT: DAY_SHORT,
    BASELINE_DIET_CALCIUM_MG: BASELINE_DIET_CALCIUM_MG,
    estimateDailyCalciumMg: estimateDailyCalciumMg,
    calciumTargetMg: calciumTargetMg,
    recommendCalciumSupplement: recommendCalciumSupplement,
    VITAMIN_D_FOODS: VITAMIN_D_FOODS,
    VITAMIN_D_SUN_LOW_MINUTES: VITAMIN_D_SUN_LOW_MINUTES,
    estimateDailyVitaminDIu: estimateDailyVitaminDIu,
    recommendVitaminD: recommendVitaminD,
    PROTEIN_FOODS: PROTEIN_FOODS,
    BASELINE_DIET_PROTEIN_G: BASELINE_DIET_PROTEIN_G,
    estimateDailyProteinG: estimateDailyProteinG,
    proteinTargetG: proteinTargetG,
    recommendProtein: recommendProtein,
    buildNutritionResult: buildNutritionResult,
    EXERCISE_LIST: EXERCISE_LIST,
    MEDIA_MANIFEST: MEDIA_MANIFEST,
    getExerciseMedia: getExerciseMedia,
    SELFCARE_MEDIA: SELFCARE_MEDIA,
    SELFCARE_MEDIA_KEYS: SELFCARE_MEDIA_KEYS,
    getSelfcareMedia: getSelfcareMedia,
    ANATOMY_CAPTIONS: ANATOMY_CAPTIONS,
    ANATOMY_MEDIA: ANATOMY_MEDIA,
    getAnatomyMedia: getAnatomyMedia,
    medAnatomyKey: medAnatomyKey,
    medCareImageKey: medCareImageKey,
    hasExerciseMedia: hasExerciseMedia,
    getExercisesForPatient: getExercisesForPatient,
    SAFETY_ITEMS: SAFETY_ITEMS,
    computeSafetyScore: computeSafetyScore,
    isSafetyAuditDue: isSafetyAuditDue,
    HEIGHT_LOSS_FLAG_CM: HEIGHT_LOSS_FLAG_CM,
    checkHeightLoss: checkHeightLoss,
    isHeightCheckDue: isHeightCheckDue,
    isSelfTestDue: isSelfTestDue,
    CHECKIN_INTERVAL_DAYS: CHECKIN_INTERVAL_DAYS,
    isMonthlyCheckinDue: isMonthlyCheckinDue,
    computeAdherenceStreak: computeAdherenceStreak,
    buildMonthlyCounts: buildMonthlyCounts,
    buildTimeSeries: buildTimeSeries,
    buildRegistrationPayload: buildRegistrationPayload,
    validateRegistrationPayload: validateRegistrationPayload,
    isValidHn: isValidHn,
    normalizeHn: normalizeHn,
    PROTOCOL_VERSION: PROTOCOL_VERSION,
    CONSENT_VERSIONS: CONSENT_VERSIONS,
    PDPA_NOTICE_VERSION: PDPA_NOTICE_VERSION,
    RECORD_SCHEMAS: RECORD_SCHEMAS,
    MEDICATIONS: MEDICATIONS,
    BONE_STATUSES: BONE_STATUSES,
    FALL_RISKS: FALL_RISKS,
    PATIENT_AGE: PATIENT_AGE,
    isRealDate: isRealDate,
    checkRecord: checkRecord,
    checkRegistration: checkRegistration,
    validateRecord: validateRecord,
    encodeDeviceKey: encodeDeviceKey,
    renderResourceCard: renderResourceCard,
    buildDedupKey: buildDedupKey,
    dedupeRecords: dedupeRecords,
    MERGEABLE_RECORD_TYPES: MERGEABLE_RECORD_TYPES,
    queueRecord: queueRecord,
    RESOURCE_LINKS: RESOURCE_LINKS,
    DOCTOR_SITE: DOCTOR_SITE,
    doctorSiteUrl: doctorSiteUrl,
    RED_FLAGS: RED_FLAGS,
    ALERT_CONTACTS: ALERT_CONTACTS,
    DOCTOR: DOCTOR,
    DOSE_REMINDER_LEAD_DAYS: DOSE_REMINDER_LEAD_DAYS,
    doseReminderState: doseReminderState,
    shouldShowDoseReminder: shouldShowDoseReminder,
    doseCycleProgress: doseCycleProgress,
    BMD_SITES: BMD_SITES,
    buildBmdSeries: buildBmdSeries,
    hasBmdData: hasBmdData,
    lowestTScore: lowestTScore,
    latestBmdEntry: latestBmdEntry,
    FRAX_URL: FRAX_URL,
    FRAX_FACTORS: FRAX_FACTORS,
    FRAX_BASELINE_RISK: FRAX_BASELINE_RISK,
    FRAX_ESTIMATE_SOURCE: FRAX_ESTIMATE_SOURCE,
    ESTIMATE_STACKING_EXPONENT: ESTIMATE_STACKING_EXPONENT,
    computeBmi: computeBmi,
    buildFraxWorksheet: buildFraxWorksheet,
    fraxWorksheetComplete: fraxWorksheetComplete,
    estimateFractureRisk: estimateFractureRisk,
    fractureRiskToShow: fractureRiskToShow,
    monthsBetween: monthsBetween,
    medicationProgress: medicationProgress,
    archiveMedication: archiveMedication,
    seriesChange: seriesChange,
    ONBOARDING_QUESTIONS: ONBOARDING_QUESTIONS
  };
});
