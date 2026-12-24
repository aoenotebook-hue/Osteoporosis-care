# Prompts for every picture and clip

One photographic style, the same two people throughout, and 10-second clips.
The files in the app now are still the older drawings; each stays until its
replacement has been approved by the doctor.

Nothing here is in the app until `tools/import-media.js` has put it there.

## Making them with Google AI Pro

These steps can be followed by a person, or by Claude working in Chrome on the
Mac where Google is already signed in.

1. Open Google Flow, and read the credits left this month and the price of one
   clip **on the screen**. Prices change; do not rely on a figure written down.
2. **Never buy credits, turn on top-ups or change the plan.** Stop at 100
   credits left and carry on next month.
3. Make the two reference pictures below first. The doctor approves them before
   anything else is made, because everyone in the app will look like them.
4. Make each picture, attaching the matching reference picture. Look at it
   against its "must be" lines and make it again if it is wrong.
5. Make a clip only from an approved picture. Use the cheapest model that takes
   a starting picture; where the prompt says LAST frame, one that takes an end
   picture. Choose 10 seconds, or 8 where 10 is not offered: the
   import tool slows 8 to 10. Turn sound off.
6. If one clip is wrong twice in the same way, stop and film it instead
   (`osteo-video-clip-list.md`).
7. Save every file into one folder, named exactly as below without the folder
   part: `heel_raises.png`, `heel_raises.mp4`, `anat_bone_loss.png`.
8. Run `node tools/import-media.js <folder>`. It checks shape and length and
   makes a review sheet for each clip.
9. The doctor looks at every picture and clip. Only then run it again with
   `--write`, which replaces the old files, and run `node tests/run_all.js`.

Never upload a patient's photograph, name or scan to any of these tools.

## Order to make them in

Pictures first, all of them, so the app changes style once. Then clips:

1. Clips that replace a missing or weak one: `standing_marching`, `tandem_walk`, `single_leg_stand_chair`, `sit_to_stand_hold`, `hip_hinge`.
2. Anatomy: `anat_bone_loss`, `anat_spine_fracture`, `anat_hip_fracture`, `anat_dxa_scan`, `anat_slow_breakdown`, `anat_build_bone`, `anat_calcium_absorption`, `anat_muscle_support`.
3. Exercises that have never had a clip: `backward_walk`, `heel_raises`, `hip_abduction`, `sit_to_stand`, `step_ups`, `tandem_stand`, `wall_pushups`.
4. The remaining exercises: `chin_tuck`, `safe_pickup`, `scapular_squeeze`, `seated_row_band`, `weight_shifts`.

That is 25 clips. The self-care clips at the end of this file are optional.

## The two people

### `reference_woman.png` (kept outside the app)

```
Photorealistic full-length photograph of one Thai woman aged about 75, seen from the front, and beside it the same woman from the side and from behind, on a plain very light blue-grey background. Grey hair in a chin-length bob, kind lined face, average build, upright posture. Pale blue long-sleeved top, loose navy trousers, navy flat closed shoes with non-slip soles. Hands relaxed and visible. Soft daylight, natural skin. A fictional person who does not resemble anyone famous. No text, no logos.
```

### `reference_man.png` (kept outside the app)

```
Photorealistic full-length photograph of one Thai man aged about 72, seen from the front, and beside it the same man from the side and from behind, on a plain very light blue-grey background. Short grey hair, kind lined face, average build, upright posture. Pale blue short-sleeved polo shirt, loose navy trousers, navy flat closed shoes with non-slip soles. Hands relaxed and visible. Soft daylight, natural skin. A fictional person who does not resemble anyone famous. No text, no logos.
```

The photographs of medicine boxes in `media/meds/` are real and stay as they
are. Never generate a medicine box.

## Anatomy

Each one appears in the app, with a caption saying it is a simulated picture,
as soon as its file is imported:

| File | Where it shows |
|---|---|
| `anat_bone_loss` | Learn, "what is osteoporosis" |
| `anat_dxa_scan` | Learn, who should be scanned |
| `anat_spine_fracture` | Track, height |
| `anat_hip_fracture` | Safety, above the rooms |
| `anat_slow_breakdown` | Medicine, for the oral bisphosphonates, denosumab and zoledronate |
| `anat_build_bone` | Medicine, for teriparatide and romosozumab |
| `anat_calcium_absorption` | Food, vitamin D |
| `anat_muscle_support` | Move, introduction |

### `anat_bone_loss.png`

**Healthy bone and porous bone** · image · 16:9 landscape

```
Two cut-open blocks of the same spongy bone from inside a human vertebra, side by side at the same scale. LEFT: healthy bone, a dense connected honeycomb of thick plates and rods with small gaps. RIGHT: osteoporotic bone, thin rods, many of them broken or missing, with large empty gaps.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: the two blocks stay the same outer size; nothing bleeds, melts or crumbles away.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_bone_loss.mp4`

**Healthy bone and porous bone** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
Both blocks begin equally dense and healthy. From 2 to 8 seconds only the RIGHT block changes: its strands slowly get thinner, some separate, the gaps get larger. The LEFT block never changes. Hold still from 8 seconds.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: the two blocks stay the same outer size; nothing bleeds, melts or crumbles away. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_spine_fracture.png`

**A spine bone collapsing** · image · 16:9 landscape

```
Side view of the lower chest and upper lumbar part of a human spine, about six vertebrae with their discs, in correct anatomical proportion. The FRONT of one middle vertebra is squashed into a wedge while its back edge keeps its height, so the spine above it tips forward.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: only one vertebra changes; the number of vertebrae stays the same; the wedge is narrow at the FRONT, never at the back; no bone enters the spinal canal.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_spine_fracture.mp4`

**A spine bone collapsing** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
The spine begins straight with every vertebra full height. From 2 to 7 seconds the FRONT edge of the one middle vertebra slowly loses height until it is wedge-shaped, and the spine above it tips forward a little. Hold still from 7 seconds.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: only one vertebra changes; the number of vertebrae stays the same; the wedge is narrow at the FRONT, never at the back; no bone enters the spinal canal. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_hip_fracture.png`

**A hip fracture** · image · 16:9 landscape

```
Front view of the right side of a human pelvis and the upper thigh bone, correct anatomy: the ball in its socket, the narrow neck, the bony knob on the outer side, the shaft. One clean fracture line runs across the NARROW NECK just below the ball.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: the ball stays in its socket; the break is across the neck, not the shaft or the pelvis; no person falling, no blood.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_hip_fracture.mp4`

**A hip fracture** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
The hip begins whole and still. At about 3 seconds one thin fracture line appears across the NARROW NECK of the thigh bone, and by 6 seconds the shaft side has shifted slightly upward and outward. The camera stays still. Hold from 6 seconds.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: the ball stays in its socket; the break is across the neck, not the shaft or the pelvis; no person falling, no blood. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_dxa_scan.png`

**Having a bone density scan** · image · 16:9 landscape

```
A picture in which the SAME WOMAN as in the attached woman reference picture lies flat on her back on a padded bone density scanner table, fully dressed, calm, her lower legs resting on a square foam block. The slim scanner arm is above her hips without touching her. A Thai technician in light blue scrubs sits at a desk nearby.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin and fabric. White and pale blue clinic room.

Must be right: an open table with an arm, NOT a tunnel as in CT or MRI; she stays dressed; no needles; no readable screen.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_dxa_scan.mp4`

**Having a bone density scan** · video · 16:9 landscape · start from the approved picture

```
She lies still. The scanner arm glides slowly and steadily along above her, from her waist to her hips, and never touches her. Nothing else moves.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin and fabric. White and pale blue clinic room.

Must be right for the whole clip: an open table with an arm, NOT a tunnel as in CT or MRI; she stays dressed; no needles; no readable screen. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_slow_breakdown.png`

**Medicine that slows bone loss** · image · 16:9 landscape

```
Microscopic view of the surface of spongy bone. A large rounded bone-dissolving cell with several nuclei sits in a shallow pit it has made in the pale bone. Beside it, more cells of the same kind are lifted off the bone, pale and inactive, and the bone under them is smooth.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: the pit stops growing but does NOT fill in, because this medicine slows loss; the cell does not burst.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_slow_breakdown.mp4`

**Medicine that slows bone loss** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
The large bone-dissolving cell begins working, and its shallow pit deepens slightly for the first 3 seconds. Tiny soft blue glowing particles then drift in and settle on the bone. The cell slows, pales and stops, and the pit stops growing. Hold from 8 seconds.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: the pit stops growing but does NOT fill in, because this medicine slows loss; the cell does not burst. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_build_bone.png`

**Medicine that builds bone** · image · 16:9 landscape

```
Microscopic view of the surface of spongy bone. A neat row of small plump bone-building cells sits side by side along a thin strand, and a fresh, slightly lighter layer of new bone lies directly under them, making that strand visibly thicker than its neighbour.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: the new layer grows on the existing strand; no new strands appear in empty space.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_build_bone.mp4`

**Medicine that builds bone** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
A thin strand of bone carries a few small bone-building cells. Soft blue glowing particles drift in; from 3 to 8 seconds more cells line up side by side and a lighter layer of new bone slowly grows beneath them, so the strand becomes thicker. Hold from 8 seconds.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: the new layer grows on the existing strand; no new strands appear in empty space. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_calcium_absorption.png`

**Vitamin D and calcium** · image · 16:9 landscape

```
Cutaway view of the wall of the small intestine with its finger-like folds, a small blood vessel running inside the folds. White calcium particles in the intestine pass through the wall into the blood vessel, helped by warm golden vitamin D particles at the wall.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: the calcium moves one way only, from the intestine into the blood; the intestine wall stays whole.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_calcium_absorption.mp4`

**Vitamin D and calcium** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
White calcium particles float in the intestine and few of them pass. From 2 seconds warm golden vitamin D particles arrive in the wall, and then many white particles pass steadily through the wall into the blood vessel and are carried away along it.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: the calcium moves one way only, from the intestine into the blood; the intestine wall stays whole. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

### `anat_muscle_support.png`

**Muscles that protect the hip** · image · 16:9 landscape

```
A picture in which the SAME WOMAN as in the attached woman reference picture stands upright in side view beside a chair, one hand on its back. Over her hip and thigh, as if seen through the clothes, the large buttock muscle, the front thigh muscle and the thigh bone and hip joint inside them are shown in correct position.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right: the muscles are attached where real ones are; the bones stay inside the leg; one woman, two legs.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

Aspect ratio 16:9 landscape.
```

### `anat_muscle_support.mp4`

**Muscles that protect the hip** · video · 16:9 landscape · start from the approved picture as the LAST frame

```
She rises slowly from the chair to standing, one hand on its back. As she rises, the buttock and front thigh muscles seen through her clothes tighten and glow gently, holding the hip and thigh bone. She stands tall and still from 7 seconds.

Camera completely still. One continuous shot, no cuts. Slow, even speed. Silent.

Style: photorealistic medical visualisation, the look of a high-end anatomy film. Ivory bone with real surface texture, muted natural tissue colours, soft studio light, plain very light blue-grey background #eaf1fb. Calm and clean, not frightening.

Must be right for the whole clip: the muscles are attached where real ones are; the bones stay inside the leg; one woman, two legs. Shapes must not morph or change number.

Do not include: text, letters, numbers, labels, arrows, watermarks, logos, blood, gore or surgical tools.

16:9 landscape.
```

# Icons, exercises and self-care

## 1. `icon-192.png`

**App icon, 192x192** · icon · 192px square

```
A flat vector app icon for a Thai osteoporosis self-care app, to be exported as a 192x192 pixel PNG.

Design: a solid medium-blue rounded square (colour #1c5cab, corner radius roughly one fifth of the width) completely filling the canvas edge to edge, with no transparent margin and no white border.

On it, centred, a simple white stylised BONE seen from the front: a horizontal shaft with two rounded knobs at each end — four circles in total, one pair at the left end and one pair at the right — in the classic simplified bone silhouette.

Inside the white shaft, four small circular holes in the same blue as the background, of slightly different sizes, scattered irregularly across the shaft. These holes are the whole point of the design: they show bone that has become porous, which is what osteoporosis means.

Style: completely flat. No gradients, no drop shadows, no highlights, no outlines, no texture, no 3D shading. Only two colours in the entire image — the blue #1c5cab and pure white. Bold, simple shapes that stay legible when the icon is shrunk to 32 pixels on a phone home screen.

The bone must sit comfortably inside the square with clear blue margin on all four sides, so that nothing is clipped when the operating system applies a circular or rounded mask.

Do not include: any text, letters, numbers, words, watermarks or logos; no realistic or anatomical bone drawing; no medical cross, pill, heart or stethoscope; no gradient or glossy effect; no drop shadow; no transparent background.

Square 1:1, exported at 192 by 192 pixels.
```

## 2. `icon-512.png`

**App icon, 512x512** · icon · 512px square

```
A flat vector app icon for a Thai osteoporosis self-care app, to be exported as a 512x512 pixel PNG. This is the same design as the 192-pixel icon at a larger size — generate it from the identical description so the two match exactly.

Design: a solid medium-blue rounded square (colour #1c5cab, corner radius roughly one fifth of the width) completely filling the canvas edge to edge, with no transparent margin and no white border.

On it, centred, a simple white stylised BONE seen from the front: a horizontal shaft with two rounded knobs at each end — four circles in total, one pair at the left end and one pair at the right — in the classic simplified bone silhouette.

Inside the white shaft, four small circular holes in the same blue as the background, of slightly different sizes, scattered irregularly across the shaft. These holes are the whole point of the design: they show bone that has become porous, which is what osteoporosis means.

Style: completely flat. No gradients, no drop shadows, no highlights, no outlines, no texture, no 3D shading. Only two colours in the entire image — the blue #1c5cab and pure white. Bold, simple shapes. Do not add extra detail just because the canvas is larger; the 512 version must be the same drawing, only bigger.

The bone must sit comfortably inside the square with clear blue margin on all four sides, so that nothing is clipped when the operating system applies a circular or rounded mask.

Do not include: any text, letters, numbers, words, watermarks or logos; no realistic or anatomical bone drawing; no medical cross, pill, heart or stethoscope; no gradient or glossy effect; no drop shadow; no transparent background.

Square 1:1, exported at 512 by 512 pixels.
```

## 3. `media/exercises/backward_walk.jpg`

**Backward walking** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes. A second figure - a younger adult family member - stands close beside and slightly behind her, one hand hovering near her back ready to steady her without touching.

Scene: a completely clear, empty home hallway with a plain wall alongside. Nothing on the floor at all.

Pose - this is the key teaching point: she is walking BACKWARDS with short, careful steps. The stepping foot reaches back with the TOES coming down first. Her posture is upright and her steps are visibly short, not long strides.

Camera: side view of the hallway, both figures full body in frame, the emptiness of the floor behind her clearly visible.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background - hallway, wall and floor only.

Must be clearly visible: the backward direction of travel, the toe-first foot contact, the short step length, the completely clear floor, and the companion standing ready nearby.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no rugs, furniture, cables or clutter anywhere on the floor; no gym equipment or yoga clothing; no young or athletic model as the patient.

Aspect ratio 3:4 portrait.
```

## 4. `media/exercises/backward_walk.mp4`

**Backward walking** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, in a completely empty home hallway with a plain wall alongside. A younger adult family member stands close beside and slightly behind her throughout, one hand hovering near her back, ready to steady her without touching. The floor behind her is entirely clear.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side view of the hallway, both figures full body in frame, with the empty floor behind her clearly visible. No pan, no zoom, no dolly, no tracking, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — five slow backward steps:
0.0-1.0s  Standing still, upright, the companion beside her.
1.0-9.0s  She takes FIVE slow, short backward steps, roughly one every 1.6 seconds. On each step the stepping foot reaches back and the TOES come down first, then the heel settles. The steps are visibly SHORT — never long reaching strides. The companion moves with her, staying at her side and keeping the same ready posture.
9.0-10.0s She brings her feet together and stops, standing still and upright.

Throughout, the following must never break: the toes touch down before the heel on every step, the step length stays short, her posture stays upright and she does not twist round to look behind her, the floor behind her stays completely clear, and the companion stays within reach the entire time.

ANATOMY: both figures must stay consistent people for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Legs must not cross through each other or pass through the body. The two figures must not merge or overlap into one another. Hands keep five fingers. Faces stay the same faces.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No rugs, furniture, cables or clutter anywhere on the floor. No stumbling, tripping or near-fall.

10 seconds, 9:16 portrait.
```

## 5. `media/exercises/chin_tuck.jpg`

**Chin tuck** · image · 1:1 square

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt. Head, neck, shoulders and upper chest only.

Scene: plain very light blue-grey background, no room detail.

Pose - this is the key teaching point: he sits tall and draws his CHIN STRAIGHT BACKWARDS horizontally towards his throat, as if making a gentle double chin. The movement is purely backwards along a level line - his head does NOT tip up and does NOT nod down, and his eyes stay LEVEL looking straight ahead. His neck lengthens and the back of his head moves up and back. His shoulders stay relaxed and down.

Camera: strict side profile of head, neck and shoulders, filling most of the frame, chosen specifically so the backward chin movement and the level eye line are both obvious.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents.

Must be clearly visible: the chin drawn horizontally back creating a soft double chin, the eyes level and facing forward, the long tall neck, and relaxed shoulders.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no head tilting up or down; no hand pushing the chin; no neck stretching to the side; no young or athletic model.

Aspect ratio 1:1 square.
```

## 6. `media/exercises/chin_tuck.mp4`

**Chin tuck** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt. Head, neck, shoulders and upper chest only, sitting tall against a plain background.

CAMERA: completely locked off and motionless for the whole 10 seconds. STRICT SIDE PROFILE of head, neck and shoulders, filling most of the frame — this angle is chosen so the backward travel of the chin and the level eye line are both unmistakable. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one repetition with the full five-second hold:
0.0-1.0s  Sitting tall in a neutral position, looking straight ahead, eyes level, shoulders relaxed and down.
1.0-2.0s  He draws his CHIN STRAIGHT BACKWARDS, horizontally towards his throat, creating a gentle double chin. The back of his head travels up and back and his neck lengthens.
2.0-7.0s  He HOLDS the tuck for a full five seconds, completely steady.
7.0-8.0s  He releases slowly back to the neutral starting position.
8.0-10.0s Rests in neutral, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: the movement is PURELY BACKWARDS along a level line. His head must NEVER tip up and NEVER nod down — the eyes stay level and facing forward for all 10 seconds, and a viewer watching the eye line should see it hold perfectly horizontal. His shoulders stay relaxed and down and must not shrug or rise. No hand touches his face.

ANATOMY: the head, face and neck must stay one consistent person for all 10 seconds. The face must not morph, change age, or shift features between frames. The neck must not stretch unnaturally or bend in a way a neck cannot. The ears and jawline stay consistent.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No head tilting up or down. No hand pushing the chin. No neck stretching to the side. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions.

10 seconds, 9:16 portrait.
```

## 7. `media/exercises/heel_raises.jpg`

**Heel raises** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes.

Scene: a sturdy wooden dining chair on a plain floor in a simple home room.

Pose - this is the key teaching point: she stands behind the chair holding its back with both hands, and has risen UP ONTO HER TOES at the top of the movement - both heels clearly lifted well off the floor, weight on the balls of the feet. Her body is tall and straight from head to ankle, not leaning on the chair.

Camera: side view from her left, full body in frame, angled so the gap between her raised heels and the floor is unmistakable.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: both heels lifted high and clear of the floor, both hands on the chair, and the tall straight body line.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no gym equipment, exercise mats or yoga clothing; no young or athletic model; do not show her slumping or hanging her weight on the chair.

Aspect ratio 3:4 portrait.
```

## 8. `media/exercises/heel_raises.mp4`

**Heel raises** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, standing behind a sturdy wooden dining chair in a plain home room, holding the chair back with both hands.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side view from her left, full body in frame, angled so the gap between her heels and the floor is unmistakable. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — two repetitions, each with the full two-second hold:
0.0-1.0s  Standing tall, both feet flat on the floor, both hands on the chair back.
1.0-2.0s  She rises UP ONTO HER TOES, lifting both heels as high as she comfortably can.
2.0-4.0s  She HOLDS at the top for a full two seconds, heels clearly clear of the floor.
4.0-5.0s  She lowers her heels slowly back to the floor.
5.0-6.0s  She rises onto her toes again.
6.0-8.0s  A second two-second hold at the top.
8.0-9.0s  She lowers slowly.
9.0-10.0s Standing flat-footed in the starting position, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: both hands stay on the chair back, her body stays tall and straight from head to ankle and she never slumps or hangs her weight on the chair, and the lowering is slow and controlled rather than a drop.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing.

10 seconds, 9:16 portrait.
```

## 9. `media/exercises/hip_abduction.jpg`

**Standing hip abduction** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes.

Scene: a sturdy wooden dining chair on a plain floor in a simple home room.

Pose - this is the key teaching point: she stands tall holding the chair back with one hand, and has lifted her right leg OUT TO THE SIDE, away from her body. The lifted knee is STRAIGHT and the TOES POINT FORWARD, not turned outward or upward. Her torso stays completely UPRIGHT and vertical - she does NOT lean her body to the opposite side to get the leg higher. The lift is modest, roughly 30 degrees.

Camera: straight-on front view at chest height, full body in frame with both feet visible.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: the toes pointing forward on the lifted leg, the straight knee, and the upright torso with no sideways lean.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no leaning of the trunk; no high leg lift; no gym equipment, exercise mats or yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 10. `media/exercises/hip_abduction.mp4`

**Standing hip abduction** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, standing tall beside a sturdy wooden dining chair in a plain home room, one hand resting on the chair back.

CAMERA: completely locked off and motionless for the whole 10 seconds. Straight-on front view at chest height, full body and both feet in frame. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — three lifts on the same leg, so no confusing mid-clip side change:
0.0-1.0s  Standing tall, both feet flat, one hand on the chair.
1.0-2.5s  She lifts her RIGHT leg out to the side, away from her body, to roughly 30 degrees.
2.5-3.5s  She lowers it slowly back to the floor.
3.5-5.0s  Second lift, same height.
5.0-6.0s  Lower.
6.0-7.5s  Third lift.
7.5-9.0s  Lower.
9.0-10.0s Standing in the exact starting position, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: on the lifted leg the KNEE STAYS STRAIGHT and the TOES POINT FORWARD, never turning outward or upward; her torso stays completely UPRIGHT and vertical and she must NEVER lean to the opposite side to get the leg higher; and the lift stays modest at about 30 degrees rather than becoming a high kick.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing. No leaning of the trunk. No high leg lift or kick.

10 seconds, 9:16 portrait.
```

## 11. `media/exercises/hip_hinge.jpg`

**Hip hinge** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes.

Scene: plain floor in a simple home room, plain background wall.

Pose - this is the single most important detail in the whole set: she is bending forward by pushing her HIPS BACKWARDS while her knees stay only slightly bent. Her BACK IS PERFECTLY FLAT AND STRAIGHT LIKE A RULER from her tailbone to the top of her head, tilted forward at roughly 45 degrees. There is absolutely NO ROUNDING OR CURVE in her spine. Her neck continues the same straight line, so she looks at the floor a little ahead of her feet. Her arms hang relaxed or rest lightly on the fronts of her thighs. Feet hip-width apart, flat on the floor.

Camera: strict side profile at hip height, full body in frame, chosen specifically so the dead-straight spine is the most obvious thing in the picture.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background of floor and plain wall only.

Must be clearly visible: the ruler-straight flat back, the hips pushed backwards behind the heels, and the softly bent knees.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; absolutely no rounded, curved or hunched spine; no deep squat; no touching the toes; no gym equipment, exercise mats or yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 12. `media/exercises/hip_hinge.mp4`

**Hip hinge** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, standing on a plain floor against a plain wall, feet hip-width apart.

CAMERA: completely locked off and motionless for the whole 10 seconds. STRICT SIDE PROFILE at hip height, full body in frame — this angle is chosen precisely so the straightness of her spine is the most obvious thing in every frame. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — two slow hinges:
0.0-1.0s  Standing tall, feet hip-width apart, stomach gently braced.
1.0-3.0s  She pushes her HIPS BACKWARDS while her knees bend only slightly, tipping forward to roughly 45 degrees.
3.0-4.0s  She holds briefly at the bottom of the hinge.
4.0-6.0s  She drives her hips forward and returns to standing tall, the movement powered from the hips and buttocks.
6.0-7.0s  Standing tall.
7.0-9.0s  A second identical hinge, down and back up.
9.0-10.0s Standing tall in the exact starting position. Still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

THIS IS THE MOST IMPORTANT REQUIREMENT IN THE WHOLE SET: her BACK MUST STAY PERFECTLY FLAT AND STRAIGHT LIKE A RULER in every single frame, from tailbone to the top of her head, including at the very bottom of the hinge. There must be NO ROUNDING OR CURVE in her spine at any moment of the movement. Her neck continues the same straight line, so her gaze travels down to a point on the floor ahead of her feet as she hinges. Her hips must travel clearly BACKWARDS, behind her heels, rather than her simply bending at the waist.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. The spine must not bend in any way a spine cannot. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. Absolutely no rounded, curved or hunched spine at any point. No deep squat. No touching the toes. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions.

10 seconds, 9:16 portrait.
```

## 13. `media/exercises/safe_pickup.jpg`

**Picking things up safely** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes.

Scene: a simple home room, plain floor, with a small light object - a folded cloth - on the floor beside a sturdy chair.

Pose - this is the key teaching point: she is picking the object up the SAFE way. She has come right up close to it and KNELT DOWN ON ONE KNEE, her back kept PERFECTLY STRAIGHT AND UPRIGHT with no rounding of the spine at all. One hand SUPPORTS HER WEIGHT ON HER FRONT THIGH while the other hand reaches down to lift the object. Her shoulders and hips face the same direction - her back is not twisted.

Camera: side view at low height, full body in frame, chosen so the straight back and the supporting hand on the thigh are both obvious.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background of floor, chair and plain wall only.

Must be clearly visible: kneeling on one knee, the completely straight back, the supporting hand on the thigh, and the object close to her body.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; do NOT show the wrong technique anywhere in the image - no bending from the waist with straight legs, no rounded spine, no twisting; no heavy or large object; no gym equipment or yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 14. `media/exercises/safe_pickup.mp4`

**Picking things up safely** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, in a plain home room. A small light object — a folded cloth — lies on the floor beside a sturdy chair.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side view at low height, full body in frame, chosen so the straightness of her back and the supporting hand on her thigh are both clear throughout. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one complete safe lift:
0.0-1.0s  Standing upright near the cloth on the floor.
1.0-2.0s  She steps in CLOSE to the object, so it is right beside her feet rather than out at arm's reach.
2.0-4.5s  She lowers herself by KNEELING DOWN ONTO ONE KNEE, her back staying completely straight and upright throughout the descent, one hand travelling down to SUPPORT HER WEIGHT ON HER FRONT THIGH.
4.5-6.0s  Still kneeling with a straight back and the supporting hand on her thigh, she picks the cloth up with her free hand and brings it close to her body.
6.0-9.0s  She PUSHES UP WITH HER LEGS to return to standing, back still perfectly straight, using the hand on her thigh for support as she rises.
9.0-10.0s Standing upright holding the cloth close to her body. Still.

Throughout, the following must never break: her BACK STAYS COMPLETELY STRAIGHT with no rounding of the spine at any moment of the lower, the lift or the rise. Her shoulders and hips stay facing the same direction — her back must NEVER twist. The object stays close to her body. The whole movement is slow and controlled.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees bend only as knees bend. The spine must not bend in any way a spine cannot. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. CRITICALLY: do not show the wrong technique at any point in the clip — never bending from the waist with straight legs, never a rounded spine, never twisting. There is no "wrong way" demonstration in this video. No heavy or large object. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions.

10 seconds, 9:16 portrait.
```

## 15. `media/exercises/scapular_squeeze.jpg`

**Shoulder blade squeeze** · image · 1:1 square

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a fitted long-sleeved pale blue top through which the shape of the shoulder blades can be read. Upper body from the head to the mid-back.

Scene: plain very light blue-grey background, no room detail.

Pose - this is the key teaching point: seen FROM BEHIND, she sits or stands tall with her arms relaxed by her sides, and squeezes her SHOULDER BLADES TOGETHER towards her spine, as though gently holding a pencil between them. Crucially her SHOULDERS STAY DOWN and are NOT shrugged up towards her ears - the neck stays long. Her chest opens and her upper back flattens.

Camera: view from directly behind, upper body filling the frame, chosen specifically so the two shoulder blades drawing together is clearly readable.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents.

Must be clearly visible: the shoulder blades drawn together towards the spine, the shoulders held DOWN and not shrugged, and the long relaxed neck.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no shrugged or raised shoulders; no arms lifted or bent up; no resistance band; no young or athletic model.

Aspect ratio 1:1 square.
```

## 16. `media/exercises/scapular_squeeze.mp4`

**Shoulder blade squeeze** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, in a fitted pale blue long-sleeved top through which the shape of the shoulder blades can be read. Upper body from head to mid-back, sitting tall.

CAMERA: completely locked off and motionless for the whole 10 seconds. View from DIRECTLY BEHIND her, upper body filling the frame — this angle is chosen so the two shoulder blades drawing together is clearly readable. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one repetition with the full five-second hold:
0.0-1.0s  Sitting tall, arms relaxed by her sides, upper back neutral.
1.0-2.0s  She squeezes her SHOULDER BLADES TOGETHER towards her spine, as though gently holding a pencil between them. Her chest opens and her upper back flattens.
2.0-7.0s  She HOLDS the squeeze for a full five seconds, steady.
7.0-8.0s  She releases slowly back to neutral.
8.0-10.0s Rests in neutral, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: her SHOULDERS STAY DOWN and must NEVER shrug up towards her ears at any point — the neck stays long for all 10 seconds, and the shrug is the single most common error this clip has to avoid showing. Her arms stay relaxed by her sides and do not lift, bend or swing. Her head stays still and facing forward.

ANATOMY: the body must stay one consistent person for all 10 seconds. The shoulders, arms and back must not morph, stretch or change proportion. Arms must not change length or count. The movement in the upper back must stay within what a real shoulder blade can do.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No shrugged or raised shoulders. No arms lifting or bending. No resistance band. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions.

10 seconds, 9:16 portrait.
```

## 17. `media/exercises/seated_row_band.jpg`

**Seated band row** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: a sturdy wooden dining chair without armrests on a plain floor. A light green elastic resistance band runs forward from his hands and is anchored to a fixed point on the wall in front of him at CHEST HEIGHT.

Pose - this is the key teaching point: he sits TALL on the chair, feet flat on the floor, holding one end of the band in each hand. He pulls both ELBOWS BACK past his ribs, close to his sides, squeezing his shoulder blades together. Critically his TORSO STAYS UPRIGHT AND VERTICAL - he does NOT lean backwards to pull harder, and he does not round forward. His shoulders stay down, not shrugged.

Camera: side view at chest height, full body in frame, with the band's anchor point on the wall visible at chest height.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background of chair, wall and floor only.

Must be clearly visible: the band anchored at chest height, the elbows drawn back close to the body, the vertical upright torso, and the shoulders down.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no leaning back or rocking; no rowing machine or gym equipment; no yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 18. `media/exercises/seated_row_band.mp4`

**Seated band row** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, sitting tall on a sturdy wooden dining chair without armrests, feet flat on the floor. A light green elastic resistance band runs forward from his hands to a fixed anchor point on the wall in front of him at CHEST HEIGHT.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side view at chest height, full body in frame, with the band's anchor point on the wall visible. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — two rows, each with the full two-second hold:
0.0-1.0s  Sitting tall, arms extended forward, holding one end of the band in each hand, band under light tension.
1.0-2.5s  He pulls both ELBOWS BACK past his ribs, keeping them close to his sides, squeezing his shoulder blades together. The band stretches.
2.5-4.5s  He HOLDS for a full two seconds, blades squeezed, elbows back.
4.5-6.0s  He releases slowly forward under control, letting the band shorten — not letting it snap back.
6.0-7.5s  A second identical pull, elbows back past the ribs.
7.5-9.5s  A second two-second hold.
9.5-10.0s He begins the slow release, ending close to the extended starting position.

The clip must LOOP CLEANLY: the last frame is close to the first frame.

Throughout, the following must never break: his TORSO STAYS UPRIGHT AND VERTICAL for all 10 seconds — he must NEVER lean backwards to pull harder, and never round forward on the release. His shoulders stay DOWN and never shrug. His feet stay flat on the floor and his seat stays on the chair. The band stays anchored at chest height and does not drift up or down.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Elbows bend only as elbows bend. Hands keep five fingers and keep hold of the band throughout — the band must not detach, pass through his hands, or change into a different object. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No leaning back or rocking. No rowing machine or gym equipment. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions.

10 seconds, 9:16 portrait.
```

## 19. `media/exercises/single_leg_stand_chair.jpg`

**Single-leg stance** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: a sturdy wooden dining chair, on a plain floor in a simple home room.

Pose - this is the key teaching point: he stands BESIDE the chair, balancing on his left leg. His right foot is lifted just a few centimetres clear of the floor - a small lift, not a high knee raise. Only his FINGERTIPS rest lightly on the chair back: a light safety touch, not a grip. His body is tall and upright.

Camera: three-quarter front view, full body in frame, with the chair clearly within his arm's reach.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: the fingertips-only light touch on the chair, the foot lifted just off the floor, and the chair positioned within easy reach.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no gym equipment, exercise mats or yoga clothing; no young or athletic model; do not show him balancing with no support nearby; do not show the movement being done incorrectly.

Aspect ratio 3:4 portrait.
```

## 20. `media/exercises/single_leg_stand_chair.mp4`

**Single-leg stance** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, standing beside a sturdy wooden dining chair in a plain home room.

CAMERA: completely locked off and motionless for the whole 10 seconds. Three-quarter front view, full body in frame, with the chair clearly within his arm's reach. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — this exercise IS a ten-second hold, so the clip is almost entirely stillness:
0.0-1.0s  Standing tall beside the chair, both feet flat, only his FINGERTIPS resting lightly on the chair back — a light safety touch, never a grip.
1.0-2.0s  He lifts his RIGHT foot just a few centimetres clear of the floor. A small lift, not a knee raise.
2.0-9.0s  He HOLDS the single-leg balance for seven seconds. He is not frozen: allow small, natural, believable balance corrections — a slight ankle sway, a small shift at the hip, the fingertips brushing the chair a little more firmly for a moment and then easing off again. He stays composed and in control throughout.
9.0-10.0s He lowers the right foot back to the floor, returning to the starting stance.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: the contact with the chair stays FINGERTIPS ONLY and never becomes a grip or a lean, the lifted foot stays only a few centimetres off the floor, the body stays tall and upright, and he never stumbles, wobbles violently or looks unsafe — this is a confident, controlled hold that a patient should feel able to copy.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. The standing leg must stay a normal straight leg. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No falling, stumbling or near-fall.

10 seconds, 9:16 portrait.
```

## 21. `media/exercises/sit_to_stand.jpg`

**Sit-to-stand (no hands)** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: a sturdy wooden dining chair on a plain floor in a simple home room.

Pose - this is the key teaching point: he is halfway through standing up from the FRONT edge of the chair seat with his ARMS FOLDED ACROSS HIS CHEST - he is not using his hands at all. Feet flat, hip-width apart, drawn back under his knees. His torso leans forward from the hips and his BACK IS STRAIGHT, not rounded. The movement looks slow and controlled.

Camera: side view from his left at seated eye level, full body in frame including both feet.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: the folded arms, the straight back, the forward lean from the hips, and both feet flat on the floor.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no hands touching the chair or thighs; no gym equipment, exercise mats or yoga clothing; no young or athletic model; do not show a rounded, hunched back.

Aspect ratio 3:4 portrait.
```

## 22. `media/exercises/sit_to_stand.mp4`

**Sit-to-stand (no hands)** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, on a sturdy wooden dining chair in a plain home room.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side view from his left at seated eye level, full body and both feet in frame. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one slow, controlled repetition:
0.0-1.0s  Seated at the front edge of the chair, ARMS FOLDED ACROSS HIS CHEST, feet flat and pulled back so the ankles sit directly beneath the knees.
1.0-2.0s  He leans forward from the hips, back straight.
2.0-4.5s  He stands up fully WITHOUT USING HIS HANDS, rising slowly and evenly.
4.5-5.5s  Standing tall, arms still folded. Brief pause.
5.5-8.5s  He lowers himself back down under full control — as slow as the rise, never dropping into the seat.
8.5-10.0s Seated again in exactly the starting position, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: the arms stay FOLDED and the hands never touch the chair or his thighs, the back stays straight and never rounds, the feet stay flat and stay under the knees, and the descent is controlled rather than a drop.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing. No hands touching the chair at any point.

10 seconds, 9:16 portrait.
```

## 23. `media/exercises/sit_to_stand_hold.jpg`

**Sit-to-stand with support** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes.

Scene: a sturdy wooden dining chair with armrests, placed on a plain floor in a simple home room.

Pose - this is the key teaching point: she is caught halfway through standing up, hips just lifting clear of the seat, knees partly straightened, weight already over her feet - not still sitting down.

FOOT POSITION IS CRITICAL AND MOST IMAGES GET IT WRONG: her feet are pulled BACK towards the chair so that her ankles sit DIRECTLY BENEATH HER KNEES, or even slightly behind them. The shins slope backwards, not forwards. Feet must never be out in front of the knees.

She started from the FRONT edge of the seat, feet flat and hip-width apart, torso leaning forward from the hips, and BOTH HANDS GRIPPING THE ARMRESTS and pushing down. Her back is straight, not rounded.

Camera: three-quarter front view from her left, at seated eye level, full body in frame including both feet, angled so the position of the feet under the knees is unmistakable.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: both hands on the armrests, the forward lean, the straight back, and both feet flat on the floor.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no gym equipment, exercise mats or yoga clothing; no young or athletic model; no walking frame or walking stick; do not show the movement being done incorrectly.

Aspect ratio 3:4 portrait.
```

## 24. `media/exercises/sit_to_stand_hold.mp4`

**Sit-to-stand with support** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, on a sturdy wooden dining chair with armrests in a plain home room.

CAMERA: completely locked off and motionless for the whole 10 seconds. Three-quarter front view from her left, at seated eye level, full body and both feet in frame. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat:
0.0-1.0s  Seated at the front edge of the chair, feet flat and pulled back so her ankles sit directly beneath her knees, both hands gripping the armrests. Still.
1.0-2.0s  She leans forward from the hips, back straight, nose travelling towards her toes.
2.0-4.5s  She pushes through her hands and legs and rises slowly to full standing. Slow and even — no jerk, no bounce, no momentum swing.
4.5-5.5s  Standing tall, hands still resting on the armrests. Brief pause.
5.5-8.5s  She lowers herself back down under full control, bending at hips and knees, still holding the armrests. The descent is as slow as the rise — she does not drop into the seat.
8.5-10.0s Seated again in exactly the starting position, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: both hands stay on the armrests, the back stays straight and never rounds, the feet stay flat and stay under the knees, and the tempo stays slow and deliberate — the pace of a careful 75-year-old, not an athlete.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing.

10 seconds, 9:16 portrait.
```

## 25. `media/exercises/standing_marching.jpg`

**Standing marching** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: an ordinary low wooden dining chair, seen from behind, on a plain floor in a simple home room. The chair is SMALL in the frame and its back reaches only to his waist - it must not tower in front of him or hide his body.

Pose - this is the key teaching point: he stands BEHIND the chair with BOTH HANDS RESTING ON THE CHAIR BACK, and has lifted his right knee forward and up to roughly hip height, thigh close to horizontal, as if marching on the spot. His left foot is flat on the floor. His torso is completely UPRIGHT - not leaning forward over the chair or hunching.

THE RAISED KNEE MUST BE FULLY VISIBLE AND UNOBSTRUCTED. The whole point of the picture is the height of that knee lift, so the chair must not cross in front of the thigh, knee or shin at any point. Draw the raised leg entirely clear of the chair.

Camera: three-quarter view from his front-left, full body in frame including both feet, positioned so the raised thigh and knee read clearly against the plain background rather than against the chair.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: both hands on the chair back, the raised knee, and the upright posture.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no gym equipment, exercise mats or yoga clothing; no young or athletic model; do not show the movement being done incorrectly.

Aspect ratio 3:4 portrait.
```

## 26. `media/exercises/standing_marching.mp4`

**Standing marching** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, standing behind a low wooden dining chair in a plain home room. The chair is small in frame, its back only at his waist, and never crosses in front of his raised leg.

CAMERA: completely locked off and motionless for the whole 10 seconds. Three-quarter view from his front-left, full body and both feet in frame, positioned so the raised knee reads clearly against the plain background. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — four slow marching steps:
0.0-1.0s  Standing upright behind the chair, both hands resting on the chair back, both feet flat.
1.0-2.2s  He lifts his RIGHT knee forward and up until the thigh is close to horizontal, at hip height.
2.2-3.2s  He lowers the right foot back to the floor with control.
3.2-4.4s  He lifts his LEFT knee to the same height.
4.4-5.4s  He lowers the left foot.
5.4-6.6s  RIGHT knee again, same height.
6.6-7.6s  Lower.
7.6-8.8s  LEFT knee again.
8.8-10.0s Lower, returning to the exact starting stance. Still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: both hands stay on the chair back, the torso stays completely upright and never leans forward over the chair or hunches, the supporting foot stays flat, and each knee rises to roughly hip height — the height of the lift is the whole point of the clip and must be clearly visible.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No marching on the spot at speed — this is slow and deliberate.

10 seconds, 9:16 portrait.
```

## 27. `media/exercises/step_ups.jpg`

**Step-ups** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: the BOTTOM step of an indoor home staircase with a solid handrail running up the wall alongside it.

Pose - this is the key teaching point: he is stepping up onto the FIRST step only - his right foot planted on the step, left foot still on the floor, mid-movement. One HAND IS FIRMLY ON THE HANDRAIL. His posture is upright and he is looking ahead, not down at his feet.

Camera: side view, full body in frame, with the handrail and the bottom step both clearly visible and the rest of the staircase rising behind him.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the stairs, handrail and wall.

Must be clearly visible: the hand gripping the handrail, that he is on the bottom step only, and his upright posture.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no gym step platform or aerobics box; no climbing high up the staircase; no gym equipment or yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 28. `media/exercises/step_ups.mp4`

**Step-ups** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, at the BOTTOM step of an indoor home staircase with a solid handrail running up the wall alongside it.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side view, full body in frame, with the handrail and the bottom step both clearly visible. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one complete step-up cycle, led by the right foot:
0.0-1.0s  Standing on the floor at the foot of the stairs, ONE HAND FIRMLY ON THE HANDRAIL, looking ahead.
1.0-2.5s  He steps UP onto the first step with his RIGHT foot.
2.5-4.0s  He brings his LEFT foot up to join it, standing on the step.
4.0-5.5s  He steps DOWN to the floor with his RIGHT foot.
5.5-7.0s  He brings his LEFT foot down, standing on the floor again.
7.0-10.0s Standing at the foot of the stairs in the starting position, hand still on the rail, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: the hand STAYS ON THE HANDRAIL for the whole 10 seconds, he uses only the BOTTOM step and never climbs higher, his posture stays upright and he looks ahead rather than down at his feet, and each foot is placed deliberately rather than hopped.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing. No gym step platform or aerobics box. No climbing higher up the staircase.

10 seconds, 9:16 portrait.
```

## 29. `media/exercises/tandem_stand.jpg`

**Heel-to-toe stand** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes.

Scene: a plain interior wall in a simple home room, plain floor.

Pose - this is the key teaching point: she stands SIDE-ON to the wall with her nearest hand's fingertips brushing it for safety. Her feet are in a straight heel-to-toe line: the HEEL of her front foot is placed directly in front of the TOES of her back foot, touching, both feet on one line as if on a tightrope. Her arms are held slightly out from her sides for balance and her body is tall and upright.

Camera: front three-quarter view, full body in frame, angled so the heel-to-toe foot placement is unmistakably clear on the floor.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the wall and floor.

Must be clearly visible: the two feet in a single straight heel-to-toe line, the fingertips near the wall, and the arms held slightly out.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no painted floor line or tape; no gym equipment, exercise mats or yoga clothing; no young or athletic model; do not show the movement being done incorrectly.

Aspect ratio 3:4 portrait.
```

## 30. `media/exercises/tandem_stand.mp4`

**Heel-to-toe stand** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, standing side-on to a plain interior wall in a simple home room.

CAMERA: completely locked off and motionless for the whole 10 seconds. Front three-quarter view, full body in frame, angled so the heel-to-toe foot placement on the floor is unmistakable throughout. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — this exercise IS a ten-second hold:
0.0-1.5s  From a normal stance she places one foot forward into the heel-to-toe line: the HEEL of the front foot directly in front of the TOES of the back foot, touching, both feet on a single straight line as if on a tightrope. Her nearest hand's fingertips brush the wall for safety.
1.5-9.0s  She HOLDS the heel-to-toe stand, arms held slightly out from her sides for balance. Not frozen: allow small, natural balance corrections — gentle ankle sway, the arms adjusting a little, the fingertips touching the wall momentarily and easing off. Composed and in control.
9.0-10.0s She settles, still holding the line, ending in a stable held position.

Throughout, the following must never break: the two feet stay in one straight heel-to-toe line and never drift apart into a normal stance, the body stays tall and upright, the arms stay slightly out for balance, and she never stumbles or looks unsafe.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Feet stay a normal size and shape and stay on the floor. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No painted floor line or tape. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No falling or stumbling.

10 seconds, 9:16 portrait.
```

## 31. `media/exercises/tandem_walk.jpg`

**Heel-to-toe walking** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: a clear stretch of floor in a simple home hallway, with a plain wall close by on his right within arm's reach.

Pose - this is the key teaching point: he is mid-stride walking heel-to-toe in a straight line. His front heel is coming down directly in front of the toes of his back foot, both feet on one line. His head is UP and his eyes look AHEAD along the hallway, not down at his feet. Arms are slightly out from his sides for balance.

Camera: front three-quarter view from slightly ahead of him, full body in frame, showing both the foot placement and his forward gaze.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background - hallway, wall and floor only, completely clear of obstacles.

Must be clearly visible: the heel landing just in front of the opposite toes, the eyes looking ahead rather than down, and the wall close enough to touch if needed.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no painted floor line or tape; no rugs, furniture or clutter in the walking path; no gym equipment or yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 32. `media/exercises/tandem_walk.mp4`

**Heel-to-toe walking** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, in a clear home hallway with a plain wall close by on his right, within arm's reach. The floor is completely clear of rugs, cables and furniture.

CAMERA: completely locked off and motionless for the whole 10 seconds, positioned slightly ahead of him in three-quarter front view, framing his whole body — he walks gently towards the camera, which never moves to follow him. No pan, no zoom, no dolly, no tracking, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — six slow heel-to-toe steps:
0.0-1.0s  Standing at the start of the line, feet together, head up.
1.0-9.0s  He takes SIX slow heel-to-toe steps forward, roughly one every 1.3 seconds. On each step the heel of the stepping foot comes down directly in front of the toes of the other foot, both feet staying on a single straight line. Each step is placed deliberately, with a brief moment of balance before the next.
9.0-10.0s He brings his feet together and stops, standing still.

Throughout, the following must never break: his head stays UP and his eyes look AHEAD along the hallway, never down at his feet; the heel lands directly in front of the opposite toes on every single step; his arms stay slightly out from his sides for balance; the wall stays close enough to touch; and the pace stays slow and careful, never a normal walking speed.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Legs must not cross through each other or pass through the body. Feet stay a normal size and shape. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No painted floor line or tape. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No obstacles or clutter in the walking path.

10 seconds, 9:16 portrait.
```

## 33. `media/exercises/wall_pushups.jpg`

**Wall push-ups** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes.

Scene: a plain interior wall in a simple home room, plain floor.

Pose - this is the key teaching point: he faces the wall about an arm's length away, palms flat on the wall at SHOULDER HEIGHT and shoulder-width apart. His elbows are bent, bringing his chest towards the wall at the bottom of the movement. Critically, his BODY FORMS ONE STRAIGHT LINE from head through hips to heels - the hips do not sag forward and the bottom does not stick out. His heels stay down on the floor.

Camera: strict side view at chest height, full body in frame, chosen specifically so the straight head-to-heel body line is obvious.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the wall and floor.

Must be clearly visible: the straight line from head to heels, the hands flat on the wall at shoulder height, the bent elbows, and the heels down.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no sagging hips or arched back; no floor push-up position; no gym equipment, exercise mats or yoga clothing; no young or athletic model.

Aspect ratio 3:4 portrait.
```

## 34. `media/exercises/wall_pushups.mp4`

**Wall push-ups** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes, facing a plain interior wall about an arm’s length away in a simple home room, palms flat on the wall at shoulder height and shoulder-width apart.

CAMERA: completely locked off and motionless for the whole 10 seconds. STRICT SIDE VIEW at chest height, full body in frame — this angle is chosen so the straight head-to-heel body line is obvious in every frame. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — three slow repetitions:
0.0-1.0s  Arms straight, palms on the wall at shoulder height, body in one straight line from head to heels, heels down.
1.0-2.2s  He bends his elbows, bringing his chest towards the wall.
2.2-3.4s  He pushes back to straight arms.
3.4-4.6s  Second repetition, chest towards the wall.
4.6-5.8s  Push back.
5.8-7.0s  Third repetition down.
7.0-8.2s  Push back to straight arms.
8.2-10.0s Holding the straight-arm starting position, still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: his BODY STAYS ONE STRAIGHT LINE from head through hips to heels in every frame — the hips must never sag forward and the bottom must never stick out — his heels stay flat on the floor, and his hands stay at shoulder height on the wall.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing. No sagging hips or arched back. No floor push-up position.

10 seconds, 9:16 portrait.
```

## 35. `media/exercises/weight_shifts.jpg`

**Side-to-side weight shifts** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes. SEEN FROM BEHIND - the back of her head and back of her body face the viewer.

Scene: a sturdy wooden dining chair, on a plain floor in a simple home room.

Pose - this is the key teaching point, and it must be visibly happening rather than merely implied: she stands behind the chair holding its back with both hands, feet a clear SHOULDER-WIDTH apart. She has transferred her weight fully onto her LEFT leg. Show this three ways at once, or the picture says nothing:

1. Her HIPS AND PELVIS ARE SHIFTED SIDEWAYS to the left, clearly off centre, so her left hip sits out over her left foot.
2. Her LEFT LEG is straight and vertical and visibly carrying her, the left foot flat and firmly planted.
3. Her RIGHT FOOT IS LIGHT - the right heel lifted off the floor with only the toes still brushing it, the right leg relaxed and unloaded.

Her shoulders stay level and her torso stays upright - the movement comes from the hips shifting sideways, not from bending sideways at the waist.

Camera: straight-on view from directly BEHIND her at chest height, full body in frame with both feet clearly visible, chosen so the sideways hip shift and the lifted right heel are both obvious.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background containing only the chair and floor.

Must be clearly visible: the pelvis shifted sideways off centre, the loaded straight left leg, the lifted right heel with only the toe down, both hands on the chair back, and the level shoulders.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no gym equipment, exercise mats or yoga clothing; no young or athletic model; do not show the movement being done incorrectly.

Aspect ratio 3:4 portrait.
```

## 36. `media/exercises/weight_shifts.mp4`

**Side-to-side weight shifts** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes. SEEN FROM BEHIND, standing behind a sturdy wooden dining chair in a plain home room, holding the chair back with both hands, feet a clear shoulder-width apart.

CAMERA: completely locked off and motionless for the whole 10 seconds. Straight-on view from directly behind her at chest height, full body and both feet in frame. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one shift to each side, with the full three-second hold:
0.0-1.0s  Standing centred, weight even, both feet flat.
1.0-2.0s  Her HIPS AND PELVIS travel sideways to her LEFT, clearly off centre, until her left hip sits out over her left foot. Her RIGHT HEEL lifts off the floor, only the right toes still brushing it.
2.0-5.0s  She HOLDS there for a full three seconds. The pelvis stays off centre to the left, the left leg straight and loaded, the right heel clearly lifted.
5.0-6.0s  She returns smoothly to centre, both feet flat.
6.0-7.0s  Her hips travel sideways to her RIGHT, the left heel lifting, only the left toes touching.
7.0-10.0s She HOLDS there for a full three seconds, then begins returning to centre so the final frame is the centred starting stance.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: both hands stay on the chair back, the shoulders stay LEVEL, and the movement comes from the hips travelling sideways — she must never bend sideways at the waist to fake it. The unloaded heel must be visibly off the floor during each hold, and the weight transfer must be plainly visible rather than implied.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions.

10 seconds, 9:16 portrait.
```

## 37. `media/selfcare/food_calcium.jpg`

**Calcium-rich foods** · image · 4:3 landscape

```
Photorealistic photograph of food for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: no people - an appetising flat-lay arrangement of calcium-rich foods familiar in Thailand, laid out on a plain light surface.

Scene: an attractive, clearly separated arrangement showing: a glass of milk and a small pot of plain yoghurt; a block of firm tofu; small whole dried fish and dried shrimp; canned sardines with soft edible bones; a bunch of dark leafy greens such as kale and Chinese cabbage; sesame seeds; and a serving of soy milk. Each item is distinct and easily recognisable, not overlapping or piled up.

Camera: top-down flat-lay view, everything evenly lit and in focus.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric, appetising and fresh. Warm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents, with the foods in their own natural colours.

Must be clearly visible: each food item separate and individually recognisable, especially the tofu, the small dried fish and the dark leafy greens.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no supplement pills, tablets, capsules or supplement bottles; no packaged branded products; no cheese-heavy Western spread; no raw meat.

Aspect ratio 4:3 landscape.
```

## 38. `media/selfcare/food_vitamin_d.jpg`

**Vitamin D sources** · image · 4:3 landscape

```
Photorealistic photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: a split scene showing the two ways of getting vitamin D - no clutter, both halves equally weighted.

Scene: on one side, the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob sitting comfortably outdoors on a garden bench in gentle EARLY MORNING SUNLIGHT, forearms and lower legs uncovered, wearing a sun hat, relaxed and enjoying the warmth. On the other side, a flat-lay of vitamin D rich foods: oily fish such as mackerel and salmon, egg yolks, and mushrooms - each item separate and clearly recognisable.

Camera: a single balanced composition holding both halves, evenly lit.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents, with the foods and sunlight in their own natural colours.

Must be clearly visible: the gentle low morning sun, the uncovered forearms and lower legs, the sun hat, and each food item individually recognisable.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no supplement pills, tablets, capsules or supplement bottles; no harsh midday sun or sunburn; no sunbathing in swimwear; no beach scene; no packaged branded products.

Aspect ratio 4:3 landscape.
```

## 39. `media/selfcare/med_oral_bisphosphonate.jpg`

**Weekly tablet** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, in comfortable home clothing, sitting UPRIGHT on a dining chair at a table in the early morning - soft daylight through a window behind her.

Scene: a simple table holding ONE TALL GLASS OF PLAIN CLEAR WATER, filled to the top, and a single small white tablet in her other hand. A simple round wall clock in the background shows an early morning time.

Pose - this is the key teaching point: she has just taken the tablet and sits with a completely UPRIGHT BACK, not reclining or slumping. The full glass of plain water is the most prominent object on the table.

Camera: front three-quarter view from across the table, upper body and tabletop in frame.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background.

Must be clearly visible: the single tablet, the full glass of plain clear water, her upright seated posture, and the morning light.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; absolutely NO coffee cup, tea cup, milk, juice or any other drink; no food or breakfast anywhere in the scene; no bed or lying down; no pill bottles with labels.

Aspect ratio 4:3 landscape.
```

## 40. `media/selfcare/med_denosumab.jpg`

**6-monthly injection at hospital** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, sitting calmly and relaxed in a clinic chair with her sleeve rolled up. A Thai nurse in light blue scrubs stands beside her.

Scene: a clean, friendly, uncluttered hospital outpatient room.

Pose - this is the key teaching point: the nurse is giving a small SUBCUTANEOUS injection - a short fine needle at a shallow angle into the soft tissue of the patient's upper arm. The patient looks comfortable and unworried; this is a quick, routine, painless appointment.

Camera: three-quarter view of both figures from the waist up, close enough to see the injection site clearly.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background.

Must be clearly visible: the small syringe held at a shallow angle against the upper arm, the nurse's blue scrubs, and the patient's calm, relaxed expression.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no large or frightening needle; no blood; no intravenous drip, tubing or infusion stand; no anxious or pained expression; no hospital bed.

Aspect ratio 4:3 landscape.
```

## 41. `media/selfcare/med_romosozumab.jpg`

**Monthly injection at hospital** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, sitting calmly in a clinic chair. A Thai nurse in light blue scrubs stands beside her holding TWO small pre-filled syringes, indicating that this monthly dose is given as two injections at the same visit.

Scene: a clean, friendly, uncluttered hospital outpatient room.

Pose - this is the key teaching point: the nurse is giving a shallow SUBCUTANEOUS injection into the patient's abdomen or upper arm, with the SECOND syringe clearly visible in her other hand or on a small tray beside her - two injections, one appointment, once a month. The patient looks comfortable and unworried.

Camera: three-quarter view of both figures from the waist up, positioned so both syringes are clearly visible.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background.

Must be clearly visible: TWO small syringes, the shallow injection angle, and the patient's calm relaxed expression.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no large or frightening needles; no blood; no intravenous drip or infusion stand; no anxious or pained expression; no hospital bed.

Aspect ratio 4:3 landscape.
```

## 42. `media/selfcare/med_teriparatide.jpg`

**Daily self-injection at home** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, in comfortable home clothing, SITTING DOWN on a chair at home - seated, not standing, in case she feels light-headed.

Scene: a simple, calm home room. On the table beside her: a small pen-shaped injector device, and in the background a domestic refrigerator, indicating where the pen is kept between doses.

Pose - this is the key teaching point: she is calmly injecting herself with the pen device into the soft tissue of her ABDOMEN, just to the side of the navel, holding the pen at a shallow angle against a gently pinched fold of skin. Her expression is calm and matter-of-fact - this is an easy daily routine she is confident with.

Camera: three-quarter front view from the waist up, close enough that the pen and the injection site are clearly readable.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background.

Must be clearly visible: the pen injector held against the abdomen at a shallow angle, that she is seated, and the fridge in the background.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no visible long needle; no blood; no standing up while injecting; no anxious or pained expression; no hospital setting or nurse - this is done at home, alone.

Aspect ratio 4:3 landscape.
```

## 43. `media/selfcare/med_teriparatide.mp4`

**Daily teriparatide self-injection** · video · 9:16 portrait · 10s

```
A 10-second instructional clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, SITTING DOWN on a chair at home — seated, not standing, in case she feels light-headed. A small pen-shaped injector device is on the table beside her, with a domestic refrigerator visible in the background.

CAMERA: completely locked off and motionless for the whole 10 seconds. Three-quarter front view from the waist up, close enough that the pen and the injection site are clearly readable. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one calm, unhurried daily injection:
0.0-1.5s  Seated calmly, she picks up the pen injector from the table.
1.5-3.0s  She holds it upright and sets the dose, looking at the pen.
3.0-4.5s  She lifts her clothing slightly and gently pinches a fold of skin on her ABDOMEN, to the side of the navel.
4.5-6.5s  She places the pen against the pinched fold at a shallow angle and presses it.
6.5-8.5s  She holds the pen still against the skin while the dose goes in, counting quietly.
8.5-10.0s She lifts the pen away and relaxes, still seated and composed.

Throughout, the following must never break: she stays SEATED for the whole 10 seconds, her expression stays calm and matter-of-fact — this is an easy daily routine, not an ordeal — the pen stays at a shallow angle against the abdomen, and the movement is unhurried.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face. The pen must stay one consistent object and must not change shape, detach, or pass through her hand.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No visible long needle. No blood. No standing up while injecting. No anxious or pained expression. No hospital setting and no nurse — this is done at home, alone.

10 seconds, 9:16 portrait.
```

## 44. `media/selfcare/med_zoledronate.jpg`

**Yearly infusion at hospital** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, sitting comfortably and relaxed in a reclining infusion chair, one arm resting on the armrest. A Thai nurse in light blue scrubs checks the drip beside him.

Scene: a calm, clean hospital day-treatment room. An intravenous drip bag hangs on a stand, its line running down to a small dressing on the back of the patient's hand. A glass of water sits on a side table within his reach.

Pose - this is the key teaching point: this is a slow, comfortable, once-a-year appointment lasting 15-30 minutes. He looks at ease, perhaps reading; the drip is unremarkable and the glass of water beside him is clearly visible, since drinking plenty of water matters before and after.

Camera: three-quarter wide view showing the patient, the drip stand and the water glass together.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background.

Must be clearly visible: the drip bag and line, the comfortable reclining chair, the glass of water within reach, and the relaxed unworried patient.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no hospital bed or ward; no monitors, wires or alarming medical machinery; no blood; no anxious or pained expression; no syringe.

Aspect ratio 4:3 landscape.
```

## 45. `media/selfcare/safety_bathroom.jpg`

**A safe bathroom** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: no people - an empty room, shown as a "this is what good looks like" example.

Scene: a simple Thai bathroom set up safely for an older person. It must clearly show: a sturdy GRAB RAIL fixed to the wall beside the toilet and another in the shower area; a NON-SLIP MAT on the wet floor of the shower; a raised toilet seat height; a plastic SHOWER STOOL to sit on while washing; and bright, even lighting with no dark corners. The floor is dry elsewhere and completely clear.

Camera: wide room view from the doorway showing the toilet, the shower area and both grab rails together.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered interior.

Must be clearly visible: both wall-mounted grab rails, the non-slip mat, the shower stool, and the bright even lighting.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no wet or shiny puddled floor outside the shower; no loose towels or clutter on the floor; no dark corners; no hospital equipment; no bathtub with a high side to climb over.

Aspect ratio 4:3 landscape.
```

## 46. `media/selfcare/safety_bedroom.jpg`

**A safe bedroom** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: no people - an empty room, shown as a "this is what good looks like" example.

Scene: a simple, tidy Thai bedroom set up safely for an older person. It must clearly show: a warm NIGHT LIGHT or bedside lamp switched on within easy reach of the pillow; a clear, completely unobstructed walking path from the bed to the door; a bed at a sensible height so the feet reach the floor when sitting on the edge; and a floor entirely free of loose rugs, cables and clutter. A pair of flat non-slip slippers sits neatly beside the bed.

Camera: wide room view from the doorway, showing the bed, the bedside table and the clear floor path together.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered interior.

Must be clearly visible: the lit bedside lamp within reach, the completely clear floor path, and the slippers beside the bed.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no loose rugs or mats; no trailing electrical cables; no clutter, boxes or shoes on the floor; no dark or gloomy lighting; no hospital equipment.

Aspect ratio 4:3 landscape.
```

## 47. `media/selfcare/safety_kitchen.jpg`

**A safe kitchen** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: no people - an empty kitchen, shown as a "this is what good looks like" example.

Scene: a simple Thai kitchen set up safely for an older person. It must clearly show: everyday items - plates, pans, rice cooker - stored on LOW AND MIDDLE SHELVES at between waist and shoulder height so nothing needs reaching up for; a dry, clean, non-slip floor; bright lighting over the worktop; and a sturdy chair or stool to sit on while preparing food. No step stool is needed anywhere.

Camera: wide room view showing the worktop, the accessible shelves and the clear floor together.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered interior.

Must be clearly visible: the everyday items stored within easy reach at waist-to-shoulder height, the high shelves left empty, the dry clear floor, and the sturdy seat.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no step stool, ladder or chair used for climbing; no heavy items stored high up; no wet or greasy floor; no trailing cables; no clutter on the floor.

Aspect ratio 4:3 landscape.
```

## 48. `media/selfcare/safety_outdoors.jpg`

**Safe outdoors** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, walking confidently and comfortably.

Scene: the entrance path of a Thai home in bright daylight. It must clearly show: a smooth, even, dry path with no broken or uneven paving; a sturdy HANDRAIL beside the entrance steps; good daylight with no deep shadows; and the path completely clear of hoses, pots, tools and leaf litter.

Pose - this is the key teaching point: she wears well-fitting CLOSED-HEEL SHOES with flat non-slip soles - clearly not loose sandals or flip-flops - and walks upright, looking ahead along the even path, one hand near the handrail as she approaches the steps.

Camera: three-quarter view showing her full body, her shoes, the even path and the handrail together.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered outdoor scene.

Must be clearly visible: the closed-heel flat non-slip shoes, the handrail at the steps, the even unbroken dry path, and the clear ground.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no loose sandals, flip-flops, slippers or high heels; no wet, mossy or broken paving; no garden hoses, plant pots or tools on the path; no rain or poor light.

Aspect ratio 4:3 landscape.
```

## 49. `media/selfcare/safety_stairs.jpg`

**Safe stairs** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: no people - empty stairs, shown as a "this is what good looks like" example.

Scene: an indoor home staircase set up safely for an older person. It must clearly show: a solid HANDRAIL running the full length of the stairs, firmly fixed and easy to grip; BRIGHT EVEN LIGHTING with a light switch at both the bottom and the top; a contrasting colour strip on the EDGE OF EACH STEP so the steps are easy to tell apart; and steps completely clear of any objects.

Camera: view from the bottom of the staircase looking up, showing the full run of the handrail, the step edges and the light switch.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and inviting, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered interior.

Must be clearly visible: the full-length handrail, the contrasting edge marking on every step, the bright lighting, and the completely clear steps.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no objects, boxes or shoes left on any step; no missing or broken handrail; no loose stair carpet; no dark or shadowy stairwell.

Aspect ratio 3:4 portrait.
```

## 50. `media/selfcare/test_chair_stand.jpg`

**30-second chair stand test** · image · 3:4 portrait

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, wearing a comfortable long-sleeved pale blue top, loose dark trousers and flat non-slip shoes. A second figure - a younger adult family member - stands nearby holding a phone, timing her.

Scene: a sturdy wooden dining chair WITHOUT armrests, positioned with its BACK FIRMLY AGAINST A WALL so it cannot slide. Plain floor in a simple home room.

Pose - this is the key teaching point: she is halfway through standing up from the MIDDLE of the chair seat with her ARMS FOLDED ACROSS HER CHEST, using no hands. Her back is straight and her feet are flat on the floor. The companion stands within arm's reach, watching her, ready to help.

Camera: side three-quarter view, both figures full body in frame, with the chair pressed against the wall clearly visible.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background of chair, wall and floor only.

Must be clearly visible: the chair back against the wall, the folded arms, the straight back, and the companion standing ready nearby with a timer.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no stopwatch face showing digits; no chair with armrests; no chair standing free in the middle of the room; no patient testing alone; no gym equipment or yoga clothing.

Aspect ratio 3:4 portrait.
```

## 51. `media/selfcare/test_chair_stand.mp4`

**30-second chair stand test** · video · 9:16 portrait · 10s

```
A 10-second instructional exercise clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME WOMAN as in the attached woman reference picture: a Thai woman in her mid-70s, grey hair in a chin-length bob, pale blue long-sleeved top, dark trousers, flat non-slip shoes, on a sturdy wooden dining chair WITHOUT armrests whose back is pressed FIRMLY AGAINST A WALL so it cannot slide. A younger adult family member stands within arm’s reach holding a phone, timing her and watching.

CAMERA: completely locked off and motionless for the whole 10 seconds. Side three-quarter view, both figures full body in frame, with the chair against the wall clearly visible. No pan, no zoom, no dolly, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — this is a timed TEST, so the pace is brisker than the exercise: four repetitions at roughly two seconds each.
0.0-1.0s  Seated in the MIDDLE of the chair seat, ARMS FOLDED ACROSS HER CHEST, feet flat.
1.0-2.0s  She stands up FULLY, hips and knees straight.
2.0-3.0s  She sits back down, touching the seat.
3.0-4.0s  Stands fully.
4.0-5.0s  Sits.
5.0-6.0s  Stands fully.
6.0-7.0s  Sits.
7.0-8.0s  Stands fully.
8.0-10.0s She sits and stays seated, arms still folded. Still.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: the arms stay FOLDED and the hands never push off the chair or her thighs, she stands FULLY UPRIGHT at the top of every repetition rather than half-rising, the chair stays hard against the wall, and the companion stays within reach the whole time, watching her rather than the phone.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face. The two figures must not merge or overlap into one another.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No gym setting or athletic clothing. No chair with armrests. No chair standing free in the middle of the room. No stopwatch face showing digits. No patient testing alone.

10 seconds, 9:16 portrait.
```

## 52. `media/selfcare/test_tug.jpg`

**Timed Up and Go test** · image · 4:3 landscape

```
Photorealistic instructional photograph for an osteoporosis self-care app used by Thai adults aged 65-85.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, wearing a comfortable short-sleeved pale blue polo shirt, loose dark trousers and flat non-slip shoes. A second figure - a younger adult family member - stands to one side holding a phone, timing him.

Scene: a simple home room showing the whole test course at once: a sturdy chair with its back against a wall, a clear straight walking path of about three metres leading away from it, and a small floor marker cone at the far end to turn around.

Pose - this is the key teaching point: he has stood up from the chair and is walking at his normal comfortable pace along the clear path towards the turning marker, upright and looking ahead. The whole route between chair and marker is completely free of rugs, furniture and clutter.

Camera: wide side view of the whole course, showing the chair, the clear three-metre path, the turning marker and both figures.

Style: photorealistic photograph, 50 mm lens, soft natural daylight, natural skin texture and fabric. Warm, calm and reassuring, like a photograph in a good hospital handbook. White and pale blue room with medium blue #1c5cab accents. Simple uncluttered background.

Must be clearly visible: the chair against the wall at one end, the turning marker at the other, the completely clear walking path between them, and the companion timing nearby.

Do not include, under any circumstances: ARROWS or motion lines of any kind, and no text, letters, numbers, captions, measurements, labels, watermarks or logos anywhere in the picture — the app prints its own instructions beside the image, so an arrow both duplicates them and looks wrong; no stopwatch face showing digits; no rugs, cables or furniture in the walking path; no running or hurrying; no gym equipment or yoga clothing.

Aspect ratio 4:3 landscape.
```

## 53. `media/selfcare/test_tug.mp4`

**Timed Up and Go test** · video · 9:16 portrait · 10s

```
A 10-second instructional clip for an osteoporosis app used by Thai adults aged 65-85. Photorealistic, filmed on a 50 mm lens in soft daylight, natural skin and fabric, white and pale blue room, matching the still image exactly.

Subject: the SAME MAN as in the attached man reference picture: a Thai man in his early 70s, short grey hair, pale blue polo shirt, dark trousers, flat non-slip shoes. A younger adult family member stands to one side holding a phone, timing him.

Scene: a simple home room laid out as the whole test course — a sturdy chair with its back against a wall, a clear straight walking path of about three metres, and a small floor marker cone at the far end. The path is completely free of rugs, cables and furniture.

CAMERA: completely locked off and motionless for the whole 10 seconds. WIDE side view holding the chair, the full three-metre path and the marker all in frame at once, so the entire course is visible without the camera ever moving. No pan, no zoom, no dolly, no tracking, no orbit, no handheld drift. One continuous shot, no cuts.

MOTION, beat by beat — one complete test, which fits the 10 seconds almost exactly:
0.0-1.0s  Seated in the chair, feet flat, hands on his thighs.
1.0-2.0s  He stands up from the chair.
2.0-5.0s  He walks the three metres to the marker at his normal comfortable pace, upright and looking ahead.
5.0-6.0s  He turns around at the marker.
6.0-9.0s  He walks back to the chair at the same pace.
9.0-10.0s He turns and sits back down, ending seated as he began.

The clip must LOOP CLEANLY: the last frame matches the first frame.

Throughout, the following must never break: the walking pace stays NORMAL AND COMFORTABLE — he must never hurry, jog or race the clock — his posture stays upright, the path stays completely clear, and the companion stays to the side without ever blocking the view of the course.

ANATOMY: the body must stay one consistent person for all 10 seconds. Limbs must not morph, stretch, swap length or change count. Knees and elbows bend only in the directions human joints bend. Hands keep five fingers. The face stays the same face. Legs must not cross through each other or pass through the body. The two figures must not merge or overlap into one another.

Do not include: arrows, motion lines, text, letters, numbers, captions, labels, measurements, watermarks, logos, or any audio. No camera movement of any kind. No slow-motion or speed ramping. No cuts or transitions. No stopwatch face showing digits. No rugs, cables or furniture in the walking path. No running or hurrying.

10 seconds, 9:16 portrait.
```
