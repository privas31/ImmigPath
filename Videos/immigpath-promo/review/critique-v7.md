# Critique: draft-v7 (30 s, 9:16)

## Three biggest problems, worst first

1. **10.8-13.9 s · the asylum clock is wrong.** María's card reads "128 DE 180 DÍAS · Puede pedir permiso en 52 días", then "147 · en 33 días", then "152 · en 28 días". Those countdowns run to day 180, but she can *apply* at day 150, so at 152 she can already apply and the card says she has 28 days to wait. Any immigration attorney watching (the buyer) will spot this, and in an ad for a case-tracking product it undercuts trust in the product itself. **Smallest fix:** keep the numbers and change the label to "Permiso posible en 52 / 33 / 28 días" (granted at 180). Or keep the label and count to 150: "en 22 días" at 128, "en 3 días" at 147, and at 152 "Ya puede pedir permiso" in green. The phone row "Permiso de trabajo · Día 152 de 180" is fine either way.

2. **23.0-26.2 s · nothing new happens for over 3 s.** "LLAMADAS HOY 0" sits over the quiet desk phone with only a slow drift (the 24, 25 and 26 s tiles are almost the same picture). That is 10% of the ad spent on a beat already made at 23 s. Meanwhile the offer "Prueba 15 días gratis" only arrives at about 27.7 s and gets roughly 2.3 s on screen, too short to read and act on. **Smallest fix:** hold the "0" for about 1.2 s and start the white wipe at about 24.3 s, so the CTA and immigpath.com hold for about 4 s.

3. **17.0-17.3 s and 21.5-21.8 s · things pass through the phone UI.** When the screen scrolls, "Hola, María" slides up *under* the "11:04 p. m." status bar and is shown half-overlapped instead of masked. At 21.6 s the WhatsApp-style notice leaves upward past the phone's top bezel, out of the device. From 18 s on, the zoomed phone's bottom bezel also sits on the frame edge. **Smallest fix:** clip the scrolling content (and the notice) to the screen area below the status bar, or fade "Hola, María" out before it reaches the bar. Then scale the phone about 4% smaller so the bezel clears the bottom edge.

## Spanish, read as a native speaker
- 3.0 s "¿Me llegó carta?" reads clipped. Use "¿Me llegó alguna carta?"
- 18.6-21.6 s "Tu biometría es el 12 de diciembre" is understood, but nobody says "your biometrics is". Use "Tu cita de biometría es el 12 de diciembre".
- 11-13 s "Puede pedir permiso" (usted) on the client's own card clashes with "Hola, María" / "Te avisamos por WhatsApp" (tú). Pick one register: "Puedes pedir el permiso…".
- The rest is natural: "Llamadas hoy", "¿Ya llegó mi permiso?", "¿Cuándo es mi cita?", "¿Ya pagué todo?", "¿Y mi biometría?", "En proceso", "Recibo de USCIS", "Tu oficina, organizada.", "Prueba 15 días gratis".

## Other notes
- The 26.1-26.3 s wipe (a white band opening across the dark frame for 2-3 frames) reads as intended, but on a phone it flashes close to a glitch. A 6-8 frame ease would read as design.
- The opening question (the phone that won't stop ringing) is answered: calls fall 43 → 0 and the phone goes quiet. "Tu oficina, organizada." makes it clear the film is for the office. This works.
- Sound numbers are in spec: -13.8 LUFS integrated, -1.3 dBFS peak, LRA 2.4, no unscripted silences, no scene flagged.

Verdict: FIX
Red items:
- 10.8-13.9 s "Puede pedir permiso en 52/33/28 días" contradicts the 150-day asylum work-permit rule (at day 152 she can already apply); a factual legal error in an immigration-law ad
Polish: trim the 23-26 s "0" hold and give the CTA about 4 s; mask the scroll and notice inside the phone screen and pull the bezel off the bottom edge; "Tu cita de biometría…", "¿Me llegó alguna carta?", consistent tú; lengthen the 26.2 s band wipe by a few frames; the card text at 11-13 s (about 12 px rows) and "Te avisamos por WhatsApp" are small for a phone, so bump them about 1.3x.
Evidence: review/qc-draft-v7/sheet.jpg (1 s tiles 0-29 s); strips at 4 s, 10 s, 17 s, 20.5 s, 26 s (2 s / 12 frames) and 26.25 s (0.5 s / 6 frames); report.txt: 0 cuts, 0 pops, 0 duplicates, 0 repeats, scene #3 flagged camera-led (the card does act, its counter ticks 118→152), I -13.8 LUFS, peak -1.3 dBFS, LRA 2.4, no silences, very dark 87.5%.
