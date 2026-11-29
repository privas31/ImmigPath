# Critique: draft-v8.mp4 (30 s, 9:16, 540x960)

The story reads on first watch: the counter climbs (31 to 47) under a cloud of client questions, cards land, María's asylum clock passes 150 ("Ya puede pedirlo"), her own phone shows her case, the counter falls to 0, logo and "Prueba 15 días gratis · immigpath.com". The ending answers the opening, since the calls go to 0. The facts hold: day 128 + 22 = 150 for the work-permit request, and "Día 152 de 180" is right. The WhatsApp notice drops at about 18.6 s and covers the "Tu caso" card as intended. There are no black frames, freezes, duplicates or one-frame pops. The Spanish is natural throughout.

## Three biggest problems, worst first

1. **26.1-26.5 s · the jump to the end card looks like a render glitch.** A 2 px white line cuts across the dark frame. It opens into a white bar, then a white box with dark bands at top and bottom, and the frame goes from about L* 15 to L* 99 in four frames. Out of context it reads as a broken frame or a flash, not a designed wipe. **Fix:** replace it with a 0.4-0.5 s crossfade, or a soft radial bloom from the warm glow behind the phone, into the white card.

2. **22.8-26.0 s (and 14.0-18.5 s) · nothing new happens.** "LLAMADAS HOY 0" is reached by about 22.8 s. After that the same dim phone and "0" sit for about 3.2 s with only a slow push-in. Earlier, the client phone screen holds almost still for about 4.5 s (14-18.5 s) before the notice arrives. **Fix:** cut the 0 hold to about 1.2 s (let the desk phone's glow go out as the one beat) and give the time to the end card, so the CTA is up from about 25 s instead of 27.6 s. Bring the WhatsApp notice in about 1.5 s earlier, or scroll the timeline once during 14-17 s.

3. **6-21 s · most of the type is unreadable on a phone.** Card names, "Asilo · I-589", the status chips (6-10 s), the María card rows (11-13 s: "Recibo USCIS", "en 22 días", "Ya puede pedirlo") and the phone screen ("12 de diciembre", "Día 152 de 180", "Te avisamos por WhatsApp", the notice text) render at about 5-8 px tall in a 960 px frame. **Fix:** scale the client phone to about 85 % of frame width (it uses about 55 % now). Make "Ya puede pedirlo" and the notice line at least 24 px. Let the card grid stay texture and keep its text out of the story.

Spanish (all lines checked, none awkward): "LLAMADAS HOY", "¿Ya llegó mi permiso?", "¿Cuándo es mi cita?", "¿Ya pagué todo?", "¿Cómo va mi caso?", "¿Me llegó alguna carta?", "¿Y mi biometría?", "Hola, María", "Tu caso · En proceso", "Tu cita de biometría: 12 dic", "Te avisamos por WhatsApp", "Tu oficina, organizada.", "Prueba 15 días gratis". All read native. Optional: "Pedir permiso de trabajo · en 22 días" could be "Puede pedir permiso de trabajo en 22 días" so it matches "Ya puede pedirlo".

Verdict: FIX
Red items: none
Polish: The counter jumps from the top (6-9 s) to the bottom (10 s on) and loses its label for 4-7 s. Keep it in one place. Hold the "152 · Ya puede pedirlo" beat about 0.5 s longer, because it is the product's proof moment. The URL "immigpath.com" is small on the end card, so set it bigger. The sound is fine on the numbers: I -13.8 LUFS, TP -1.3 dBFS, LRA 2.4, no silences, no scene flagged.
Evidence: sheet.jpg (1 s tiles, 0-29 s); strips at 3.5 s (2 s), 9.5 s (4 s), 17 s (2 s), 26 s (2 s), 26.1 s (0.5 s); report.txt (no black, no freezes, 0 duplicates, 0 pops, 0 repeats, scene #3 camera-led, brightness mean L* 15.6 with 87.5 % very dark, loudness -13.8 LUFS / -1.3 dBFS, per-scene sound all ok)
