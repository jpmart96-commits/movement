// ─────────────────────────────────────────────────────────────
// EXERCISE CLIPS — data/clips.js
// Short looping clips cut by Claude from Johnyy's own screen recordings of
// saved posts. Files live in the private Supabase Storage bucket `clips`,
// at <user_id>/<id>.mp4 plus a <id>.jpg poster; only the owner can read
// them. A plan item points at one with { clip: '<id>' }. `stages` are the
// skill-tree stages (data/trees.js) the clip shows, so a progression can
// show its clips stage by stage.
// ─────────────────────────────────────────────────────────────
const CLIPS = {
  'hang-around-the-world':        { name: 'Around the world',          stages: ['hanging.C1'], from: 'Daily hanging variations' },
  'hang-front-back-kip':          { name: 'Front/back kipping',        stages: ['hanging.C1'], from: 'Daily hanging variations' },
  'hang-side-kip':                { name: 'Side kipping',              stages: ['hanging.C1'], from: 'Daily hanging variations' },
  'hang-rotations':               { name: 'Rotations',                 stages: ['hanging.C2'], from: 'Daily hanging variations' },
  'hang-bounces':                 { name: 'Bounces',                   stages: ['hanging.A2'], from: 'Daily hanging variations' },
  'hang-hand-switches':           { name: 'Contralateral hand switches', stages: ['hanging.C2'], from: 'Daily hanging variations' },
  'c2p-lsit-wall-hold':           { name: 'L-sit wall hold',           stages: ['core.A2'], from: 'Compress to press' },
  'c2p-elevated-leg-lifts':       { name: 'Elevated leg lifts',        stages: ['core.A1'], from: 'Compress to press' },
  'c2p-seated-leg-lifts':         { name: 'Seated leg lifts',          stages: ['core.A1'], from: 'Compress to press' },
  'c2p-wall-lift-offs':           { name: 'Wall-assisted lift-offs',   stages: ['handbalance.D1'], from: 'Compress to press' },
  'c2p-pike-press':               { name: 'Pike press',                stages: ['handbalance.D1'], from: 'Compress to press' },
  'c2p-compression-fold':         { name: 'Compression forward fold',  stages: ['flex.B1'], from: 'Compress to press' },
  'c2p-slides-of-suffering':      { name: 'Slides of suffering',       stages: ['handbalance.D1'], from: 'Compress to press' },
  'spine-wall-bridge-pushups':    { name: 'Wall bridge push-ups',      stages: ['flex.C2'], from: 'Spine series' },
  'spine-elevated-bridge-pushups':{ name: 'Elevated bridge push-ups',  stages: ['flex.C3'], from: 'Spine series' },
  'spine-wind-unwind':            { name: 'Wind and unwind',           stages: ['coord.E6'], from: 'Spine series' },
  'spine-bent-over-rotation':     { name: 'Bent-over rotation',        stages: ['flex.C1'], from: 'Spine series' },
  'spine-thoracic-whips':         { name: 'Thoracic whips',            stages: ['flex.C1'], from: 'Spine series' },
  'spine-extend-flex-band':       { name: 'Extend and flex with band', stages: ['flex.C1'], from: 'Spine series' },
  'spine-loaded-side-flexion':    { name: 'Loaded side flexion',       stages: ['core.C1'], from: 'Spine series' },
  'spine-scorpion-kicks':         { name: 'Scorpion kicks',            stages: ['flex.C1'], from: 'Spine series' },
};
