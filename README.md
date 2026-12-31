# ดูแลกระดูกพรุน — Osteoporosis Care

A bilingual (Thai/English) osteoporosis self-care PWA. Lifelong and
risk-tier driven rather than calendar driven: registration → risk
assessment → daily/weekly habits → monthly check-in → yearly nutrition
review, all built around a **risk-tier + balance-level resolver**.

## Structure

- `index.html` — the page: markup, styles and the Content-Security-Policy.
- `app-ui.js` — the interface: eight tabs, forms, charts, sync, and state in
  `localStorage` under `OSTEO_STATE`. No build step. It was inline in
  `index.html` until 2026-09-24; it is a file so the CSP can be
  `script-src 'self'` — never put a `<script>` block or an `onclick="…"`
  back into the page, the browser will refuse to run it.
- `app-core.js` — pure, dependency-free logic and content shared by the
  browser and the Node test suite: the `CONTENT` TH/EN dictionary, the
  tier and balance-level resolvers, medication schedules and care
  information, the nutrition estimators, exercise/safety data, tracking
  helpers and sync queueing.
- `tests/t*.js` — regression suites, run with `node tests/run_all.js`.
  `tests/fake_backend.js` runs the real `Code.gs` against a stand-in Sheet.
- `apps-script/Code.gs` — Google Apps Script backend (`doPost`): binds each
  phone to its HN, checks every record, and appends to the Devices /
  Registrations / CheckIns / Falls / Adherence / Nutrition / Bmd /
  FractureRisk / Audit tabs. It never overwrites a row.
- `docs/SECURITY.md` — identity, audit trail, limits, hosting, moving and
  keeping patients' local data, and the clinic decisions still open.
- `tools/verify-backend.js` — checks the deployed script after a redeploy.
- `vercel.json` — security headers for the app's own origin
  (`osteoporosis-care.vercel.app`).
- `manifest.webmanifest`, `sw.js`, `icon.svg` — installability (Add to
  Home Screen) and offline app-shell caching.
- `media/all-media-prompts.md` — prompts for replacing every picture and clip
  in one photographic style, with anatomy, and how to do it within Google AI Pro.
- `tools/import-media.js` — checks new pictures and clips and puts the approved
  ones into the app.

- `media/osteo-video-clip-list.md` — filming checklist, and how to add a
  clip to the Move tab's media manifest.

## The eight tabs

| Tab | What it holds |
|---|---|
| หน้าหลัก / Home | Bone condition and fall risk with what each means and what to do, the 10-year fracture risk card, a countdown ring to the next dose, due prompts and a safety tip |
| ยา / Medicine | The patient's own drug, picked from icon cards: next dose, how long they have been on it, doses received, course position for romosozumab, how to take it, missed doses, side effects, dental note, do-not-stop warning, and past medicines with their durations |
| อาหาร / Food | Yearly nutrition review and its calcium, vitamin D and protein recommendations, plus bulleted guides to where calcium and vitamin D come from and what to cut down |
| ออกกำลัง / Move | Exercises scoped to the balance level, each with written how-to steps; information only, no logging |
| กันล้ม / Safety | 20-item home safety check with per-item icons; done items turn blue, outstanding ones stay highlighted |
| ติดตาม / Track | Spine and hip T-scores, height, chair-stand, TUG, falls and adherence — each with a progression chart, a change-since-first chip and a table view, with past scan results listed at the bottom |
| ความรู้ / Learn | Explainer panels (what osteoporosis is, the T-score, who should be scanned, why medication matters, what to expect) and the reading list |
| ฉุกเฉิน / Urgent | Red flags as severity cards, each with the action to take, and one-tap hospital/1669 calling |

The header carries the patient's HN. Every page ends with a footer
naming the supervising doctor and an "erase and start over" link that
clears this phone's data behind a confirmation. When records are stuck in
the queue, a quiet line appears there with a retry button.

## The engine

Two separate judgements, because they are managed differently and mixing
them misleads the patient:

- **Bone condition** — a diagnosis, from bone density and fracture
  history *only*: unknown → normal (T ≥ -1.0) → thinning bone (between
  -1.0 and -2.5) → osteoporosis (T ≤ -2.5, or any fragility fracture) →
  osteoporosis with a fracture. A hip or spine fragility fracture counts
  as osteoporosis on clinical grounds whatever the scan says. Age,
  steroids and falls raise *risk* but never by themselves create this
  label. Recording a DXA result updates it, using the lowest T-score of
  the sites measured.
- **Chance of falling** — STEADI-style: high with two or more falls, any
  fall that caused injury, or a TUG of 12 seconds or more; moderate with
  one uninjured fall, unsteadiness, worry about falling, or a walking
  aid; otherwise low. Each grade carries its own management advice on
  the Home tab.
- **Balance level** — 1 (always supported) → 3 (independent), starting
  from the fall-risk grade. It drops automatically after any fall, and
  only rises when *all* of: both self-tests pass the age/sex norm and the
  TUG threshold, the results are less than 90 days old, no fall in 4
  weeks, and at least 4 weeks at the current level.
- **Nutrition** — a yearly food-frequency review estimates daily
  calcium, vitamin D and protein and turns each shortfall into a
  suggested supplement amount, labelled as an estimate to confirm with
  the doctor.
- **Dose reminders** — from 7 days before the next dose: a pop-up once a
  day, a phone notification where the browser allows it, and a calendar
  file with an alarm a week ahead and another on the day.

### About the 10-year fracture risk (FRAX)

The card gathers everything the official FRAX calculator asks for — age,
sex, weight, height and BMI, a previous fracture from a small fall, a
parent who broke a hip, current smoking, regular steroid tablets,
rheumatoid arthritis, another illness that thins bone, three or more
alcoholic drinks a day, and the femoral neck T-score when a DXA has been
recorded. Anything the assessment already asked is carried over and shown
read-only rather than asked twice. The card links straight to the Thai
FRAX tool (`frax.shef.ac.uk`, country 57), and the two percentages that
come back are recorded, dated, and synced to the FractureRisk sheet.

The card then works in one of two modes, and never mixes them:

1. **The official result.** Once the doctor's two percentages are
   recorded, the card shows them under a green *"Result from the official
   FRAX calculator"*, exactly as entered.
2. **The app's own estimate**, used only while no official result exists.
   It appears under an amber *"The app's own estimate — not an official
   FRAX result"* banner, as a range rather than a single figure, with a
   "How this was worked out" panel showing the starting point, every
   multiplier applied, the total, and the source.

**FRAX itself is not and cannot be computed here.** Its coefficients are
licensed and unpublished, so no code in this repo reproduces them. The
estimate is a deliberately simple stand-in: a published population
baseline for the patient's age and sex, multiplied by a relative risk for
each factor present.

- **Where the multipliers come from:** the pooled relative risks in the
  meta-analyses behind FRAX (Kanis et al.) and, for bone density, the
  per-standard-deviation gradient of risk (Marshall et al.). The exact
  string shown on screen is in `FRAX_ESTIMATE_SOURCE`.

Applied naively, that model reads two to three times above FRAX — it put
a 74-year-old with a previous fracture, a parental hip fracture and a
femoral neck T-score of −2.6 at 55%, against roughly 20–25% from the real
tool. Three corrections bring it back into range, all following from the
fact that the baseline is a population *average* rather than a risk-free
person:

- **Each relative risk is rescaled against that average**
  (`rr / (1 + prevalence × (rr − 1))`). A published RR compares people
  who have the factor against people who do not; applying it whole to an
  average that already contains both counts the risk twice.
- **The T-score is judged against the average for that age**, not against
  a young adult. A 75-year-old with a T-score of −1.9 is typical of her
  age and gets no bone-density multiplier; a better-than-average scan
  lowers the estimate.
- **Stacked factors are pulled back** (combined multiplier raised to the
  power 0.75). Risks overlap — someone with a previous fracture likely
  also has thin bone — so multiplying them whole compounds the same
  frailty several times. A single factor is barely touched.

`t13_frax_medication` checks the result against published FRAX ranges for
three reference profiles, so the estimate cannot silently drift off by
multiples again.

- **What it still does not model:** competing mortality and the
  dose-response detail FRAX carries. It stays coarse, so the multiplier
  is capped (×8 major, ×12 hip), the probability is capped (90% / 70%),
  and the figure is always shown as a ±30% range rather than a point.
- **What most needs your review:** `FRAX_BASELINE_RISK` in
  `app-core.js`. Those age/sex baselines, and the `meanTScore` column
  beside them, are approximate figures for an Asian population.
  Replacing them with Thai epidemiology is the single change that would
  most improve the estimate, and the card says on screen that a doctor
  should check them first. The `prevalence` figures on `FRAX_FACTORS`
  are the second such guess and deserve the same look.

So the intended flow stays: fill in the details → open the FRAX site →
enter them → record the two percentages back in the app, which then
replaces the estimate with the real thing.

## Copy protection — what this does and does not do

The app blocks the everyday ways content leaves it: text selection, right-click,
the iOS long-press "Save Image" menu, dragging pictures out, Ctrl+C, the video
player's Download and picture-in-picture options, and printing to paper or PDF.
Form fields stay fully selectable so a patient can still fix a mistyped HN.

**This is friction, not protection.** Be clear-eyed about it before relying on it:

- **Screenshots cannot be blocked.** No web app or PWA can stop a screenshot —
  there is no browser API for it, on any platform. Only a native app can
  (`FLAG_SECURE` on Android; iOS can detect one after the fact but not prevent
  it). If blocking screen capture is a real requirement, it means shipping a
  native app, not a web app.
- **The page source is readable.** Every Thai string is in `app-core.js`, which
  the browser must download to run. Anyone can open developer tools and read it.
- **Images and video are ordinary URLs.** `media/exercises/heel_raises.jpg`
  fetched directly returns the picture, whatever the app does.
- **This repository is public.** The entire app, all its text, and every image
  can be downloaded by anyone from GitHub with no reliance on the app at all.
  Nothing in the browser changes that. If the content genuinely must not be
  redistributed, make the repository private first — that is the change that
  actually matters, and the copy deterrents in the app are cosmetic beside it.

So the deterrents are worth having — they stop a patient casually forwarding a
medication instruction into a chat app, which is the realistic risk — but they
are not a licensing or confidentiality control, and should not be described to
anyone as one.

## Running the tests

```
node tests/run_all.js
```

## Running the app locally

Any static server, e.g. `python3 -m http.server 8080`, then open
`http://localhost:8080/index.html`. Service workers and the install
prompt need a real HTTP(S) origin, not `file://`.

## Deploying the backend

`apps-script/Code.gs` is self-contained — paste the whole file in,
replacing anything already there.

1. Open your Google Sheet → **Extensions → Apps Script**.
2. Select everything in the editor, delete it, paste in `Code.gs`, save.
   In **Project Settings**, set the time zone to (GMT+07:00) Bangkok.
3. **Deploy → Manage deployments → pencil icon → Version: New version →
   Deploy.** This step is the one that matters: saving alone does **not**
   change what the live `/exec` URL runs, so an older copy of the script
   keeps answering.
4. Confirm it took: open the `/exec` URL in a browser. It answers

   ```json
   {"ok":true,"service":"osteoporosis-care","protocol":3,"tokenConfigured":true,"sheets":[...],"version":"2026-12-31"}
   ```

5. **Check the deployed backend**, from any computer with Node 18 or later:

   ```
   node tools/verify-backend.js https://script.google.com/macros/s/…/exec
   ```

   Every probe must pass. They send requests the script must refuse, so they
   write nothing (and they stop at once if the version is wrong, before an
   older script could accept anything). **Then run it once more with
   `--write`:** only that round trip — two made-up `ZZTEST-` patients —
   proves the script accepts records, and it prints the rows to delete
   afterwards. **Until both pass, the fixes are not live.**

Access must be **Anyone**, not "Anyone with a Google account" — the
latter answers with a login page the app cannot follow. `SHARED_TOKEN`
must be identical in `Code.gs` and `app-ui.js`.

When a version changes a tab's columns, the first request after deploying
moves the old tab aside as "<Name> (before <that version>)" — intact — and
starts a fresh one. 2026-09-25.2 did this for the tabs from before it (phones
register again on their own, and one registered before it first asks its
patient to confirm consent once); later versions change no columns.

The tabs are append-only. A change to a day's check-in, nutrition, BMD or
FRAX record is a new row with the next `version`, naming the row it
supersedes; the highest version is current. A second fall on one day is a
second event; an exact repeat is skipped. The Audit tab logs every accepted
change, conflict and refusal from a registered phone.

### Reading patients' results in the sheet

The data tabs above are the record, written for the script: English column
names, codes such as `severeOsteoporosis`, every version, and the phone each
row came from. For reading, the script builds two more tabs, first in the
file:

- **สรุปผู้ป่วย** — one row per patient, newest activity first: age and sex,
  a **ควรดู (Needs attention)** column highlighted in red, bone condition,
  latest BMD and FRAX, fall risk, falls in the past 12 months, height and its
  change, chair stand and TUG against their cut-offs, balance level, home
  safety, the latest dose, missed doses and nutrition.
- **ผลรายครั้ง** — every result, newest first, one line each in words, noting
  when a day's record was corrected or came from another of the patient's
  phones. Filter the HN column to see one patient's history.

Everything is in Thai as the app shows it to the patient, with headers in
Thai and English and dates in the Buddhist era (25 ก.ย. 2569). "Needs
attention" uses only the app's own cut-offs: an injured fall or two falls in
12 months, height down 2 cm or more since the first measurement, TUG of
12 seconds or more, chair stands below the norm for age and sex, missed
doses at the last check-in, a phone waiting in Devices, and a FRAX result
of 0 % (boxes filled in without a real result).

The two tabs are rebuilt each time a patient's record arrives, each time the
spreadsheet is opened in a browser (the Sheets phone app does not do this),
and from the menu **ดูแลกระดูกพรุน → อัปเดตผลผู้ป่วย** while it is open. They show only
each record's current version and nothing from a `revoked` phone. They hold
nothing of their own: an edit made there is gone at the next rebuild, so
correct a result in the app, not in the sheet. Rebuilding never changes the
data tabs. Rows in the "(before …)" tabs are not included.

### Security — read before the pilot

The short version; `docs/SECURITY.md` has the detail.

- **`SHARED_TOKEN` is not a password.** It ships inside the app and the code
  is public. What protects a patient's rows is the phone's own key: made at
  registration, stored only as a hash in the Devices tab, and required for
  every record. Knowing someone's HN is not enough to write to their rows,
  and the script has no way to read rows back out.
- **Patients need only their HN; staff hand out no codes.** The first phone
  to register an HN holds it. Another phone for the same HN (a new phone, a
  reset app, a tablet) is accepted without staff when its year of birth and
  sex match the HN's registration; otherwise it waits as `pending`. Each phone
  keeps its own records, so no phone can change another's. This proves
  knowledge of those details, not identity — `docs/SECURITY.md` has the
  trade-off.
- **Nothing is overwritten, and everything is checked** against the same
  rules the app uses: required fields, types, real dates, clinical ranges,
  consent evidence. Every piece of text is stored as text: a formula never
  runs, and an HN such as `0012345` is not turned into a number.
  Submissions are rate-limited per phone and per HN.
- **A wrong HN.** Registration shows the HN large and asks the patient to
  check it against their hospital card before anything is sent. A patient
  who still typed it wrong taps "กรอกเลข HN ผิด? เปลี่ยนเลข HN" in the footer:
  the phone tells the script the old HN was a mistake (its Devices row
  becomes `wrong-hn`), registers the right one and sends its whole history
  again. The rows already sent under the wrong HN stay in the data tabs but
  are left out of that HN's summary. Staff can do the same by setting a
  phone's status to `wrong-hn`; its app then asks the patient to change HN.
  The HN's real owner, held back as `pending`, is let in as soon as no other
  phone holds the HN.
- **A wrong year of birth or sex.** "ปีเกิดหรือเพศผิด? แก้ไข" in the footer
  (and a button in the banner when the details do not match) lets the same
  phone send corrected details, keeping everything on it. The script keeps
  the earlier registration as history.
- **Typing a status.** The script reads `Active`, `wrong hn`, `Wrong_HN` and
  the like as `active` and `wrong-hn`.
- **A lost phone, or one that is not the patient's:** in Devices, set its
  status to `revoked`. A `pending` phone (details did not match) can be let
  in by setting it to `active`.
- **Share the Google Sheet only with the care team** — it holds HNs and
  health data. The app keeps its own copy on the phone in `localStorage`;
  "ล้างข้อมูลและเริ่มใหม่" in the footer erases it on a shared phone.

### If data still does not arrive

Records that are not accepted stay queued and a line appears in the page
footer with a retry button — nothing is silently dropped. The likely
causes, in order:

1. **The script was never redeployed** (step 3) — `tools/verify-backend.js`
   says so in its first line.
2. **"year of birth or sex does not match"** — a second phone for the HN
   sent details that differ from the registration. Check them with the
   patient; set the phone to `active` in Devices to let it in.
3. **"consent needed"** — a phone from before this version is waiting for
   its patient to confirm consent (a button in the footer).
4. **Token mismatch** — the script answers `invalid token` with HTTP 200.
5. **Access set to "Anyone with a Google account"**.

This sandbox blocks `script.google.com`, so the live endpoint cannot be
called from here. The client sync path is verified end to end in a browser
against the real `Code.gs` running on a stand-in Sheet.

## Deploying the app

Static hosting: `index.html`, `app-core.js`, `app-ui.js`,
`manifest.webmanifest`, `sw.js`, `icon*` and `media/`. Every push to `main`
deploys to both GitHub Pages and Vercel.

**Use `https://osteoporosis-care.vercel.app`** as the address patients get.
It is an origin of its own, and `vercel.json` sends the anti-framing and
other security headers. GitHub Pages shares one origin, and so one
`localStorage`, with every other Pages site on the account, and it cannot
send headers; there the app only protects itself by refusing to draw inside
a frame. `docs/SECURITY.md` has the plan for moving existing patients' data
across, and for how long it is kept.

## Giving patients the app

- **Show, print or send `https://osteoporosis-care.vercel.app/start.html`.** It
  has a QR code, the address and four steps in Thai and English, and prints on
  one A4 page. `app-qr.png` is the same QR code as a picture to send in LINE
  (the page offers it for saving). The QR code opens
  `https://osteoporosis-care.vercel.app/`; it was checked by decoding it.
- **Patients need only their HN, year of birth (พ.ศ.) and sex.** Staff hand out
  no code. An HN typed with spaces or Thai digits (๔๔๐๕ ๑๒๓) is taken as the
  same HN (4405123).
- **Opened from LINE**, the app says so and offers "เปิดในเบราว์เซอร์": inside
  LINE it cannot be added to the home screen, works only online, and may lose
  what it saves. The button uses LINE's `openExternalBrowser=1`.
- **Home screen:** Android shows an install button; on iPhone, where Safari has
  none, the app explains the Share → "เพิ่มไปยังหน้าจอโฮม" steps. Both appear
  only after the first questionnaire, never over it.
- **A second phone for the same HN** (a new phone, a reset app, a tablet)
  works straight away if the patient enters the same year of birth and sex as
  before. If they differ, the app says so and the phone waits as `pending` in
  the Devices tab for staff.

## Before a real pilot (do not skip)

1. **Every Thai clinical string** — medication instructions, red flags,
   the do-not-stop and dental warnings, and the supplement figures —
   needs your clinical read-through. The content is a complete, careful
   v1 draft, not clinically validated copy.
2. **Supplement recommendations** are computed from a food-frequency
   estimate (with a background-diet baseline) and rounded to common
   tablet sizes. Confirm the baselines, targets and rounding steps match
   what you would actually prescribe.
3. **Medication list** covers the classes in the build plan. Trim or
   extend it to what is actually prescribed.
4. **The classification thresholds** — T ≥ -1.0 normal, -2.5 osteoporosis,
   hip/spine fragility fracture as clinical osteoporosis, and the STEADI
   fall-risk cut-offs — are the standard ones, but confirm they match
   your practice.
5. **Self-tests** are offered to all tiers with an on-screen "have
   someone with you" warning, not gated to supervised-only.
6. **Icons are PNG-free** — the app ships an SVG icon. Add real
   192×192 and 512×512 PNGs before a production deploy for the best
   home-screen result on older iOS.
7. **Media** — all 17 exercises have a picture and 10 have a 10-second clip;
   the other 7 stay as pictures because the clips made for them did not
   show the movement correctly. All 8 anatomy topics have a picture and a
   clip. The Medicine, Food, Safety and Track tabs carry 14 self-care
   pictures and 7 drug photos; see `media/all-media-prompts.md`.
8. **Your name in the footer** is set in `app-core.js` → `DOCTOR`:
   รศ.นพ.สรวุฒิ ธรรมยงค์กิจ / Assoc. Prof. Sorawut Thamyongkit, M.D.,
   matching easybone.org. The build plan listed
   the ธรรมยงค์กิจ vs. ธำรงค์กิจ spelling as an open decision — it is now
   confirmed as ธรรมยงค์กิจ, so reuse that across the other three apps.
9. **BMD entry** takes the spine and hip T-scores off the DXA report, and
   the lowest of them updates the bone status. Confirm you want patients
   entering these themselves rather than staff.
10. **The BMD screening criteria** in the Learn tab follow common
   international guidance; confirm them against the Thai guideline you
   use before the pilot.
11. **The fracture-risk estimate** shown when no official FRAX result
   has been recorded uses approximate Asian baselines
   (`FRAX_BASELINE_RISK`). Review those figures, and decide whether you
   want the estimate shown to patients at all or only the official
   result — it is one `else if` in `renderFraxCard()`. Note that for
   high-risk profiles (for example 75, T-score −4, two risk factors) the
   estimate shows a **hip** figure above the **major** one, which a real
   FRAX result never does; the multiplier caps in `estimateFractureRisk`
   are the place to look.

## Writing for patients

The app is read by people in their seventies and eighties, often on a
small screen, so the content follows a few rules the test suite enforces:

- No patient-facing string runs past 260 characters. Anything longer
  belongs in `LISTS` in `app-core.js`, rendered as bullets.
- Everyday words over medical ones: "กระดูกบาง" rather than
  "ภาวะมวลกระดูกต่ำ", "broken a bone in a small fall" rather than
  "fragility fracture". Where a clinical term has to appear (T-score),
  the sentence explains it.
- Both languages are written for the patient, not translated word for
  word from each other — `t1_i18n_parity` catches any string where the
  two are identical, which usually means one was never really written.

## Accessibility

- 19px base text, ≥48px tap targets, high-contrast blue palette.
- Chart colours were validated for colour-vision deficiency and contrast
  against the app surface; every chart also has a "view as table" twin
  so no value is available only as colour or hover.
- Verified end-to-end in headless Chromium (registration → assessment →
  all eight tabs → nutrition review → self-tests → fall logging →
  monthly check-in → BMD entry → reminders → reset) with zero console
  errors. A pass on real iPhone
  Safari and Android Chrome hardware is still needed before a pilot.
- No separate high-contrast mode in v1.
