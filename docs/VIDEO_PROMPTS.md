# Scroll Video: Prompts for Google Flow (Veo)

Use Google Flow (flow.google) or the Gemini app with your Google AI Pro plan. Flow only accepts English prompts.

## Technical plan
- Make 6 clips of 8 seconds each (one per scene below) and join them into one video of about 40 to 48 seconds.
- Chain the clips: in Flow use "Frames to video" and start each new clip from the last frame of the previous one, so the camera never jumps.
- Export 16:9, 1080p or 720p, no audio needed.
- Join the clips with CapCut, DaVinci Resolve or ffmpeg, then run `npm run frames -- your-video.mp4 --fps 8 --width 1280`.
- Keep the total under about 350 frames so the page stays light.

## Style block (add to the end of every scene prompt)
Cinematic, continuous slow camera movement, no cuts, no camera shake. Deep Kandyan red and maroon shadows, warm temple-gold highlights, flickering oil-lamp light, floating golden embers, shallow depth of field, rich film grain, 24 fps, shot on a 35mm anamorphic lens. Dark vignette at the edges and a calm, darker area in the center of the frame so website text stays readable. No text, no subtitles, no logos, no watermarks, no recognisable real people, no fast motion.

## Scene 1: Lamps at dusk (0 to 8 s) -> Hero, About
A Kandyan temple courtyard at dusk. In the foreground a carved stone moonstone (sandakada pahana) with concentric rings of lotus petals. A hand lights a row of brass oil lamps one by one, flames growing warm gold. Slow push-in toward the glow while the camera tilts up past carved wooden pillars with red and white fabric. Golden embers drift upward.

## Scene 2: Geta bera drummers (8 to 16 s) -> Vision, Messages
Inside a pillared Kandyan dance hall, a line of geta bera drummers in white and red costume with silver ornaments, shown mostly from the side and from behind. Close shots of hands striking the drums, skin vibrating, dust lifting in shafts of gold light. The camera glides slowly along the line of drummers at drum height.

## Scene 3: Ves dancers (16 to 24 s) -> Natum
Kandyan Ves dancers in red, white and silver costume with tall headdresses, seen from behind and in silhouette, spinning in slow motion on a polished wooden floor lit by oil lamps. Anklet bells flash, silver ornaments glitter, fabric swirls. The camera orbits slowly around the dancers.

## Scene 4: Band and music (24 to 32 s) -> Sangeethaya, Band
The hall transitions into a modern stage. Silhouetted musicians: a guitarist, a violinist, a keyboardist and a drummer, with a geta bera drum beside the drum kit. Hands on strings and keys, warm gold and deep red stage lights, haze in the air. The camera dollies forward toward the lights.

## Scene 5: Kolam masks and drama (32 to 40 s) -> Natya, Gallery
A wall of hand-painted Kolam masks lit by flickering torchlight. Behind a translucent crimson curtain, actors in silhouette turn and gesture slowly. The curtain parts as the camera pushes through, revealing the stage.

## Scene 6: Finale (40 to 48 s) -> Team, Follow
All stage lights converge into a glowing golden lotus that forms a moonstone pattern made of light. Lanterns and embers rise into a dark maroon night sky. The camera pulls up and back until the frame settles on a deep maroon darkness with a soft gold glow in the center.

## Image prompts for consistency (Nano Banana, then "Ingredients to video")
1. "Kandyan Ves dancer costume on a mannequin, red and white fabric, silver ornaments, tall headdress, studio lighting, dark background."
2. "Geta bera drum, close-up, hand-carved wood, red cloth ties, warm lamp light."
3. "Kolam mask, hand-painted, ornate crown, dark background."
Use these as reference images in Flow so costumes stay the same in every clip.

## Quick negative checklist
No text or captions. No flags or logos. No close-up faces of real people. No sudden cuts. No modern city skyline.
