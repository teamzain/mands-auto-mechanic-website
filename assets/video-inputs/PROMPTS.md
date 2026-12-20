# Hero van: image and video prompts

Files to upload:
- Logo reference: `assets/logo/ms-logo-on-white.png`. Use `ms-logo.png` (transparent background) if the tool handles transparency.
- Black start frame for the video: `assets/video-inputs/start-frame-black.png` (1920×1080).

The plan: the hero video is 16:9 and fills the whole hero. The left side stays pure black so the headline sits on it, and the van drives in from the right edge and parks on the right side.

---

## Step 1: the van image (this becomes the video's last frame)

Aspect ratio **16:9**, highest resolution available. Attach the logo image as a reference.

```
The attached image is the company logo: a red slanted badge with white "M&S" text. Use it exactly as given on the van. Widescreen 16:9 landscape image (1920x1080). Photorealistic studio shot of a clean white high-roof cargo van, generic design with no manufacturer badges or grille logos, seen from a 3/4 front angle. The front of the van points to the LEFT side of the image. The van is parked on the RIGHT third of the frame and is fully visible inside the frame with black space around it, nothing cropped. Pure black seamless background (#000000), the entire left half of the image is empty black space. A thin bright red horizontal stripe runs along the lower side of the van. On the van's side panel, place the attached logo image, reproduced exactly with the same shape, colors and lettering, large and centered on the side panel as a flat vinyl decal. Do not redesign or change the logo. Under the logo, clean bold text "MOBILE MECHANIC". Small amber light bar on the roof. Headlights on, soft warm glow. Dark glossy floor with a subtle reflection of the van and a soft shadow. Dramatic low-key rim lighting, a faint deep-red glow behind the van. Commercial automotive advertising photography, sharp detail, 85mm lens.
```

Negative prompt (if the tool has one):
```
text errors, misspelled letters, extra logos, brand badges, Ford, Mercedes, people, background scenery, street, buildings, grey background, gradient background, watermark, blurry, cropped van
```

Tips:
- Check the "M&S" spelling on the van. AI often garbles lettering, so generate 3–4 versions and keep the cleanest.
- The phone number is left off on purpose, because AI gets digits wrong. The page already shows it next to the van.
- If the logo comes out wrong, use an edit or inpaint tool on that area with the logo image again.

---

## Step 2: the drive-in video

Use a model that takes **both a start frame and an end frame**, for example Kling, Veo or Seedance on Higgsfield.
- Start frame: `start-frame-black.png`
- End frame: the van image from step 1
- Length: 5 s, 16:9, 1080p

```
Widescreen 16:9 landscape video, 1920x1080, 5 seconds. Static locked-off camera, no camera movement. The white M&S service van enters from beyond the right edge of the frame, driving slowly to the left with headlights on, and smoothly brakes to a stop on the right side of the frame, in exactly the final position. The front of the van dips slightly as it brakes, then settles. The wheels turn while moving and stop when the van stops. The amber roof light gently pulses. Pure black background throughout, the glossy floor reflection follows the van. The van stays still for the last second. Realistic motion, commercial car advert, no text changes.
```

Negative prompt:
```
camera pan, camera zoom, shaking, van turning around, driving to the right, morphing logo, changing text, extra vehicles, people, background changes, flicker
```

If your model only takes ONE image: use the van image as the frame and change the first sentence to "The van starts outside the frame on the right, drives in from the right edge and stops in the position shown".

---

## When you have the video

Put the file in `assets/` (for example `assets/hero-van.mp4`) and tell me. I'll set it up to:
- play once and hold on the parked van
- autoplay, muted, with no controls
- show the step 1 image while it loads, and to anyone who has reduced motion turned on
- use the drawn SVG van as a fallback if the video doesn't load

Keep the file under about 3 MB if you can, or send the original and I'll compress it.
