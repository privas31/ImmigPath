# Critique: draft-v2.mp4 (30 s, 540x960, 24 fps)

## 1. The end card hides the offer (26.3-30.0)
- **What a viewer sees:** at 26.3 "Prueba 15 días gratis" pops up alone on the dark phone scene before the logo exists (strip-26s, frame 3). A white band then wipes open and the "ImmigPath" letters tumble in ("ImmigPa_th", sheet 27 s). From 27.0 to about 28.3 the tagline and the CTA are pale yellow on white and you cannot read them (sheet 27 s, strip-26s frames 7-9). The dark CTA button only fills in at about 28.5, and "immigpath.com" only becomes readable at about 29.5, so it is on screen for roughly 0.5 s before the film ends. In an ad, the offer and the URL are the payoff, and here they are barely shown.
- **Fix:** remove the early CTA flash at 26.3. Draw the tagline and the CTA in their final dark colours as soon as the white card lands. Show the button by 27.3 and the URL by 27.6, so both hold for at least 2.4 s. Settle the logo letters within 0.4 s. Take the time from problem 2's quiet hold, which can lose 1.5 s.

## 2. Two long stretches where nothing new happens (13.9-21.8 and 22.0-26.3)
- **What a viewer sees:** the client-portal phone (María: "En proceso", Recibo, Biometría, Permiso de trabajo) sits almost still for 8 s. The report flags scene 4 as "nothing moves" (residual 0.94). Sheets 15-21 s show the same picture with a slow push-in. The text inside the phone is around 8-10 px at 540 wide ("Recibido", "12 de diciembre", "Día 152 de 180"), so it is unreadable on a phone. Then the counter reads "LLAMADAS HOY 0" over the quiet phone from 23 to 26 s with no new event (sheets 23-26 s). The question "will the phone stop ringing?" is answered at 22.5, and nothing new is open for about 4 s.
- **Fix:** cut the portal hold from 8 s to about 4.5 s, and make it act. Show one beat, for example a WhatsApp alert "Tu biometría es el 12 de diciembre" sliding in, or the progress bar filling. Scale the phone UI about 1.3x so the body text is 14 px or larger. Cut the "0" hold from about 4 s to 1.5 s.

## 3. Cut-off framing and a smear that reads as a glitch (6.0-7.2 and 13.9-14.3)
- **What a viewer sees:** at 6-7 s the client cards are sliced by the frame edges ("…ruz" at left, "Car…" and "Asil…" at right). At 7.0 the counter "38" is clipped by the top edge with its label off-frame (sheet 7 s, strip-6s frames 1-6). At about 14.0 the María card dissolves into a stack of ghosted copies ("152152152…" smeared sideways, strip-13s frames 6-7; sheet 14 s), which looks like a render fault rather than a transition.
- **Fix:** keep the cards and counter inside a 40 px safe margin during the swarm: start the grid about 15% smaller and move the counter's y position down about 60 px. Replace the multi-copy smear with a single 8-frame scale/crossfade from card to phone.

## Spanish on screen
- 11-14 s, ring "DÍAS DE 180" (under 128/147/152): the word order is wrong. Use "152 de 180 días" or put "de 180 días" under the number.
- 11-14 s, "Fecha límite EAD": EAD is an English acronym that clients don't use. Use "Vence permiso de trabajo · en 28 días".
- The rest reads naturally: "¿Ya llegó mi permiso?", "¿Cuándo es mi cita?", "¿Ya pagué todo?", "¿Cómo va mi caso?", "¿Y mi biometría?", "Hola, María", "Te avisamos por WhatsApp", "Tu oficina, organizada.", "Prueba 15 días gratis". "¿Me llegó carta?" is fine as speech.

## Sound (numbers only)
- Integrated -13.8 LUFS, sample peak -1.7 dBFS, LRA 4.1, no silences. That is on target.
- Scene 1 (0-4 s) is 3.9 LU louder than the median (-10.6 LUFS). The ringing open is hot, so pull it down about 2.5 dB.

Verdict: FIX
Red items:
- 27.0-29.5 the CTA and URL can't be read (pale on white, URL readable only for the last ~0.5 s)
- 6.0-7.2 cards and the "38" counter cut by the frame edges
- 13.9-14.3 ghosted multi-copy smear that reads as a glitch
- 11-14 "DÍAS DE 180" has the wrong word order
Polish: counter jumps from 21 straight to 9 across the cut (19→9 at ~21.8); smooth it. Portal body text should be 14 px or larger. Lower the scene 1 level by about 2.5 dB. Change "Fecha límite EAD" to "Vence permiso de trabajo". The navy, gold and white palette is coherent and the line-art phone has a clear reason to be there, so nothing reads as stock.
Evidence: review/qc-draft-v2/sheet.jpg (0-29 s, 1/s), strip-6s.jpg, strip-13s.jpg, strip-26s.jpg; report.txt: scene 4 residual 0.94 "nothing moves", scene 3 camera-led, scene 1 +3.9 LU, I -13.8 LUFS, peak -1.7 dBFS, 0 cuts, 0 black, 0 freezes, 0 pops; ffprobe 540x960, 24 fps, 30.0 s.
