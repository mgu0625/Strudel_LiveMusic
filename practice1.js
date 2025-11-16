/**
 * setting cycles per second (tempo) 
 * */ 
// 140 BPM
// div by 60 to get beats per second
// divide by 4 so 1 cycle = 1 bar of 4 beats
setCps(140/60/4)

// acid music tutorial with Switch Angel
// https://www.youtube.com/watch?v=HkgV_-nJOuE

/**
 * kick/sidechain track
 */
// $: applies pattern to main output
// sbd: sample name
// !4 = repeeat 4 times in a bar
// distortion effect: 3:.3 is a pattern of parameters (dive = 3, mix = ~0.3)
// scope shows ocilloscope visualization
$: s("sbd!4").distort("3:.3")._scope()

// duck sets up ducking (sidechain compression) and which beats to duck in
// .duckattack shows how fask ducking kicks in
// duckdepth is how deep the volume dips when ducked
.duck("2:3:4").duckattack(.2).duckdepth(.8)

/**
 * base note pattern
 */
// bass defines a named pattern variable
// irand(10) gives random intergers from 0 to 9
// .sub(7) subtracts 7 (range roughly -7 to +2)
// .seg(16) stretches/chops sound into 16 steps over a bar
// n(...) interprets those numbers as note values
// .scale("c:minor") – snap those notes to the C minor scale.
$bass : n(irand(10).sub(7).seg(16)).scale("c:minor")

/**
 * turning bass into a saw synth line
 */
// chains from bass
// .rib(46,1) – “ribbon” / glide/slide between notes (portamento style).
// .distort("2.2:.3")  some more distortion with different drive/mix.
.rib(46,1)
  .distort("2.2:.3")
  
//.s("sawtooth") – use the sawtooth synth to play those notes.
// .lpf(200) – low-pass filter at 200 Hz (very low, so mostly sub/bass).
// .lpenv(slider(3.536, 0, 8))
    // slider(3.536, 0, 8) – a UI slider in the REPL with default 3.536, min 0, max 8.
    // .lpenv(...) – use an envelope to move the filter cutoff using that slider (classic acid squelch control).
// .lpq(12) – resonance (Q) of the low-pass filter = 12 → very squelchy.
// .orbit(2) – send this voice to orbit 2 (a specific FX bus / channel).
// ._pianoroll() – show a piano-roll visualization of this bass pattern.
.s("sawtooth").lpf(200).lpenv(slider(3.536, 0, 8))
  .lpq(12).orbit(2)._pianoroll()

/**
 * Supersaw pad / lead
 */
// s("supersaw") – another synth, classic EDM/acid big saw stack.
// .detune(1) – slightly detune the voices for width.
// .rel(5) – release time 5 (notes ring out longer).
// .beat(2, 32) – reshape timing into a beat pattern (2 beats inside 32 steps) – gives rhythmic gating/pulses.
// .slow(2) – play this pattern twice as slowly (longer evolving part).
// .orbit(3) – send it to orbit 3 (maybe with a different FX chain).
$: s("supersaw").detune(1).rel(5).beat(2, 32).slow(2).orbit(3)

// .fm("2") – apply FM (frequency modulation) with modulation ratio 2.
// .fmh(2.04) – FM modulation depth/index (how hard it modulates).
// .room(1) – amount of reverb send.
// .roomsize(6) – size of the virtual room (bigger = more echo tail).
.fm("2").fmh(2.04).room(1).roomsize(6)

/**
 * pulse/high energy texture
 */
// s("pulse") – a pulse wave synth.
// .orbit(4) – route to orbit 4 (yet another FX bus).
// .seg(16) – slice/stretch the pattern to 16 segments → fast rhythm.
// .dec(.1) – short decay (0.1) → clicky/plucky sound.
// .fm(time) – FM modulation that depends on time, a built-in time-varying parameter (so FM frequency changes over time).
// .fmh(time) – FM depth also follows time, adding evolving timbre.
$: s("pulse").orbit(4).seg(16).dec(.1).fm(time).fmh(time)