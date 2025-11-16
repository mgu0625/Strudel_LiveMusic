setCps(130/60/4)

/**
* drum foundation
*/ 
// kick-soft
$: s("lt!4").gain(0.9)._scope()
                 
// soft clap
$: s("~ cp ~ cp")
  .gain(0.55)
  .room(0.3)
  .roomsize(4)

// closed hat-soft 8ths
$: s("hh*8").gain(0.35)

// emo mathrock kissed
$: s("hh*5")
.slow(1.25)
.gain(0.22)
.room(0.2)
.orbit(1)

// emo chord voices
// A# minor arpeggio cycling in 7
$arp : n("0 3 7 10 7 3 0").scale("bb:minor")
.s("supersaw")
.gain(0.22)
.slow(7/4)
.rel(6)
.cutoff(12000)
.orbit(2)
._pianoroll()

// lead melody
$lead: n("0 ~ 2 ~ 3 5 ~ ~").scale("bb:minor")
.s("pulse")
.gain(0.3)
.rel(4)
.room(0.4)
.roomsize(5)
.slow(2)
.orbit(3)

// riff
$riff : n("<0 2 1 3 2>*2")
  .scale("<bb1 eb2>/4:minor:pentatonic")
  .s("pulse")
  .lpf(800)
  // .lpenv("<4 3 2>*4")
  .gain(0.25)
  .orbit(4)
  .color("cyan magenta")
