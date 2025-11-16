setCps(135/60/4)

// kick 
$: s("BD!4").gain(1.1)

// clap
$: s("~cp ~cp").gain(0.9)

// closed HAT 
$: s("hh*8").gain(0.6)

// ghost hat
$: s("hh*16")
  .degradeBy(0.7)
  .gain(0.3)
  .orbit(1)

// off beat open hat
$: s("oh*4")
  .late(1/8)
  .gain(0.5)


// bassline -lock to grid
$bass: n("0 0 3 7 4 5 3 0").scale("f:minor")
  .s("sawtooth")
  .lpf(280)
  .lpq(8)
  .gain(0.8)
  .orbit(2)

// mathrock layer 
$: s("hh*5")
  .slow(1.25)
  .gain(0.4)
  .orbit(2)

// mathrock melody
$lead : n("0 2 3 5 7 9 10").scale("f:minor")
  .s("supersaw")
  .slow(7/4)
  .detune(0.8)
  .rel(3)
  .gain(0.5)
  .orbit(3)
