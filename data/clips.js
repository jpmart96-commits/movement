// ─────────────────────────────────────────────────────────────
// EXERCISE CLIPS — data/clips.js
// Short looping clips cut by Claude from Johnyy's own screen recordings of
// saved posts. Files live in the private Supabase Storage bucket `clips`,
// at <user_id>/<id>.mp4 plus a <id>.jpg poster; only the owner can read
// them. A plan item points at one with { clip: '<id>' }. `stages` are the
// skill-tree stages (data/trees.js) the clip shows, so a progression can
// show its clips stage by stage. `ex` is the library exercise it shows
// (the library and exercise sheets play it as the demo).
// ─────────────────────────────────────────────────────────────
const CLIPS = {
  "hang-around-the-world": { name: "Around the world", stages: ["hanging.C1"], from: "Daily hanging variations" },
  "hang-front-back-kip": { name: "Front/back kipping", stages: ["hanging.C1"], from: "Daily hanging variations" },
  "hang-side-kip": { name: "Side kipping", stages: ["hanging.C1"], from: "Daily hanging variations" },
  "hang-rotations": { name: "Rotations", stages: ["hanging.C2"], from: "Daily hanging variations" },
  "hang-bounces": { name: "Bounces", stages: ["hanging.A2"], from: "Daily hanging variations" },
  "hang-hand-switches": { name: "Contralateral hand switches", stages: ["hanging.C2"], from: "Daily hanging variations" },
  "c2p-lsit-wall-hold": { name: "L-sit wall hold", stages: ["core.A2"], from: "Compress to press" },
  "c2p-elevated-leg-lifts": { name: "Elevated leg lifts", stages: ["core.A1"], from: "Compress to press" },
  "c2p-seated-leg-lifts": { name: "Seated leg lifts", stages: ["core.A1"], from: "Compress to press", ex: "pike-sit-free" },
  "c2p-wall-lift-offs": { name: "Wall-assisted lift-offs", stages: ["handbalance.D1"], from: "Compress to press" },
  "c2p-pike-press": { name: "Pike press", stages: ["handbalance.D1"], from: "Compress to press", ex: "press-hs-pike" },
  "c2p-compression-fold": { name: "Compression forward fold", stages: ["flex.B1"], from: "Compress to press" },
  "c2p-slides-of-suffering": { name: "Slides of suffering", stages: ["handbalance.D1"], from: "Compress to press" },
  "spine-wall-bridge-pushups": { name: "Wall bridge push-ups", stages: ["flex.C2"], from: "Spine series", ex: "bridge-pushup-basic" },
  "spine-elevated-bridge-pushups": { name: "Elevated bridge push-ups", stages: ["flex.C3"], from: "Spine series" },
  "spine-wind-unwind": { name: "Wind and unwind", stages: ["coord.E6"], from: "Spine series" },
  "spine-bent-over-rotation": { name: "Bent-over rotation", stages: ["flex.C1"], from: "Spine series" },
  "spine-thoracic-whips": { name: "Thoracic whips", stages: ["flex.C1"], from: "Spine series" },
  "spine-extend-flex-band": { name: "Extend and flex with band", stages: ["flex.C1"], from: "Spine series" },
  "spine-loaded-side-flexion": { name: "Loaded side flexion", stages: ["core.C1"], from: "Spine series" },
  "spine-scorpion-kicks": { name: "Scorpion kicks", stages: ["flex.C1"], from: "Spine series" },
  "cb-ball-drop-low": { name: "Tennis-ball drop and low catch", stages: ["coord.C2"], from: "Berlin Movement Lab ball drills", ex: "drop-catch-reaction" },
  "cb-ball-scoop-move": { name: "Ball reaction on the move", stages: ["coord.C2"], from: "Berlin Movement Lab ball drills", ex: "ball-reaction-move" },
  "cb-ball-low-stance": { name: "Low-stance ball reaction", stages: ["coord.C2"], from: "Berlin Movement Lab ball drills", ex: "ball-reaction-low" },
  "cb-ball-footwork": { name: "Ball footwork", stages: ["coord.C2"], from: "Berlin Movement Lab ball drills", ex: "ball-footwork" },
  "tennis-lateral-lunge": { name: "Tennis warm-up lateral lunge", stages: ["flex.A5"], from: "Alcaraz & Medvedev warm-up", ex: "cossack-squat" },
  "tennis-partner-reaction": { name: "Partner reaction shuffle", stages: ["coord.C2"], from: "Alcaraz & Medvedev warm-up", ex: "partner-reaction-shuffle" },
  "leg-practice-flow-a": { name: "Leg practice flow: deep squats and lunges", stages: ["floor.A2"], from: "Leg practice", ex: "leg-practice-flow" },
  "leg-practice-flow-b": { name: "Leg practice flow: level changes", stages: ["floor.A2"], from: "Leg practice" },
  "row-single-arm": { name: "Single-arm row", stages: [], from: "Rows beyond Australian rows", ex: "row-single-arm" },
  "row-tucked-dip-bar": { name: "Tucked dip-bar row", stages: [], from: "Rows beyond Australian rows", ex: "row-tucked-dip-bar" },
  "row-straight-dip-bar": { name: "Straight dip-bar row", stages: [], from: "Rows beyond Australian rows", ex: "row-straight-dip-bar" },
  "row-inverted": { name: "Inverted row", stages: [], from: "Rows beyond Australian rows", ex: "ring-row" },
  "same-side-flow-a": { name: "Lower-body reach flow", stages: ["coord.E7"], from: "Same side first", ex: "lower-body-reach-flow" },
  "same-side-flow-b": { name: "Same-side step flow", stages: ["coord.E7"], from: "Same side first" },
  "animal-orangutan-swings": { name: "Orang-utan swings", stages: ["floor.A1"], from: "Animal mobility", ex: "orangutan-swings" },
  "animal-goose-walks": { name: "Goose walks", stages: ["floor.A1"], from: "Animal mobility", ex: "goose-walks" },
  "animal-ape-leaps": { name: "Ape leaps", stages: ["floor.A1"], from: "Animal mobility", ex: "ape-leaps" },
  "animal-frog-jumps": { name: "Frog jumps", stages: ["floor.A1"], from: "Animal mobility", ex: "frog-hop" },
  "animal-butterfly-pulses": { name: "Butterfly pulses", stages: ["flex.A5"], from: "Animal mobility", ex: "yoga-butterfly" },
  "animal-crab-walks": { name: "Crab walks", stages: ["floor.A1"], from: "Animal mobility", ex: "crab-walk" },
  "animal-octopus-twists": { name: "Octopus twists", stages: ["coord.E2"], from: "Animal mobility", ex: "octopus-twists" },
  "hs-crow-from-wall": { name: "Crow pose", stages: ["handbalance.B2"], from: "Handstand step by step", ex: "crow" },
  "hs-headstand": { name: "Headstand rebalance from the hips", stages: ["handbalance.B4"], from: "Handstand step by step", ex: "headstand" },
  "hs-cartwheel-practice": { name: "Cartwheel and kick-up practice", stages: ["handbalance.C3"], from: "Handstand step by step", ex: "cartwheel" },
  "hs-kick-to-rebalance": { name: "Kick up and rebalance", stages: ["handbalance.C5"], from: "Handstand step by step", ex: "hs-kick-up" },
  "hs-chest-to-wall": { name: "Chest-to-wall line", stages: ["handbalance.C2"], from: "Handstand step by step", ex: "hs-wall-hold" },
  "hs-kick-timing": { name: "Kick-up timing", stages: ["handbalance.C5"], from: "Handstand step by step", ex: "hs-kick-up" },
  "hs-wall-counterbalance": { name: "Wall toe pulls, counterbalance", stages: ["handbalance.C4"], from: "Handstand step by step", ex: "hs-wall-hold" },
  "hs-straddle-hold": { name: "Straddle handstand hold", stages: ["handbalance.D2"], from: "Handstand step by step", ex: "hs-straddle" },
  "hs-pike-compression": { name: "Pike walk-in compression", stages: ["handbalance.D1"], from: "Handstand step by step", ex: "hs-pike-entry" },
  "hs-tuck-press": { name: "Tuck press to handstand", stages: ["handbalance.D3"], from: "Handstand step by step", ex: "press-hs-pike" },
  "cal-hollow-body-hang": { name: "Hollow body hang", stages: ["hanging.A2"], from: "Every calisthenics skill in 3 years", ex: "hollow-body-hang" },
  "cal-frog-stand": { name: "Frog stand", stages: ["handbalance.B1"], from: "Every calisthenics skill in 3 years", ex: "frog-stand" },
  "cal-hollow-body-hold": { name: "Hollow body hold", stages: ["core.B1"], from: "Every calisthenics skill in 3 years", ex: "hollow-body-hold" },
  "cal-planche-lean": { name: "Pseudo planche lean", stages: [], from: "Every calisthenics skill in 3 years", ex: "planche-lean" },
  "cal-pseudo-planche-pushup": { name: "Pseudo planche push-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "pseudo-planche-pushup" },
  "cal-tuck-front-lever": { name: "Tuck front lever", stages: ["hanging.D2"], from: "Every calisthenics skill in 3 years", ex: "front-lever" },
  "cal-elbow-lever": { name: "Elbow lever", stages: [], from: "Every calisthenics skill in 3 years", ex: "elbow-lever" },
  "cal-german-hang": { name: "German hang", stages: ["hanging.D1"], from: "Every calisthenics skill in 3 years", ex: "german-hang" },
  "cal-butchers-block": { name: "Butcher's block", stages: ["flex.D1"], from: "Every calisthenics skill in 3 years", ex: "butchers-block" },
  "cal-pistol-squat": { name: "Pistol squat", stages: ["bodyweight.L3"], from: "Every calisthenics skill in 3 years", ex: "pistol-squat" },
  "cal-tuck-back-lever": { name: "Tuck back lever", stages: [], from: "Every calisthenics skill in 3 years", ex: "tuck-back-lever" },
  "cal-compact-leg-lift": { name: "Compact leg lift", stages: ["core.A1"], from: "Every calisthenics skill in 3 years", ex: "compact-leg-lift" },
  "cal-pike-pushup": { name: "Pike push-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "pike-pushup" },
  "cal-l-sit": { name: "L-sit", stages: ["core.A5"], from: "Every calisthenics skill in 3 years", ex: "l-sit-floor" },
  "cal-archer-pushup": { name: "Archer push-up", stages: ["bodyweight.P1"], from: "Every calisthenics skill in 3 years" },
  "cal-tuck-planche": { name: "Tuck planche", stages: [], from: "Every calisthenics skill in 3 years", ex: "tuck-planche" },
  "cal-reverse-nordic": { name: "Reverse Nordic", stages: [], from: "Every calisthenics skill in 3 years", ex: "reverse-nordic" },
  "cal-straddle-sit": { name: "Straddle sit", stages: ["flex.A1"], from: "Every calisthenics skill in 3 years", ex: "straddle-sit-compression" },
  "cal-shoulder-stand": { name: "Shoulder stand", stages: [], from: "Every calisthenics skill in 3 years", ex: "shoulder-stand" },
  "cal-muscle-up": { name: "Bar muscle-up", stages: ["hanging.B9"], from: "Every calisthenics skill in 3 years", ex: "muscle-up-strict" },
  "cal-handstand-wall": { name: "Handstand: wall and free", stages: ["handbalance.C2"], from: "Every calisthenics skill in 3 years", ex: "hs-wall-hold" },
  "cal-handstand-pushup": { name: "Handstand push-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "handstand-pushup" },
  "cal-one-arm-hang": { name: "One-arm hang", stages: ["hanging.A5"], from: "Every calisthenics skill in 3 years", ex: "one-arm-hang" },
  "cal-hanging-leg-raise": { name: "Hanging leg raise", stages: ["core.B4"], from: "Every calisthenics skill in 3 years", ex: "0-90-hanging-leg-raise" },
  "cal-v-sit": { name: "V-sit", stages: ["core.A8"], from: "Every calisthenics skill in 3 years", ex: "v-sit" },
  "cal-sissy-squat": { name: "Sissy squat", stages: [], from: "Every calisthenics skill in 3 years", ex: "sissy-squat" },
  "cal-scapular-swings": { name: "Scapular swings", stages: ["hanging.C1"], from: "Every calisthenics skill in 3 years", ex: "scapular-swings" },
  "cal-bw-deadlift-rings": { name: "Bodyweight deadlift on rings", stages: [], from: "Every calisthenics skill in 3 years", ex: "ring-bodyweight-deadlift" },
  "cal-kip-up": { name: "Kip-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "kip-up" },
  "cal-back-lever": { name: "Back lever", stages: [], from: "Every calisthenics skill in 3 years", ex: "back-lever" },
  "cal-adv-tuck-front-lever": { name: "Advanced tuck front lever", stages: ["hanging.D3"], from: "Every calisthenics skill in 3 years", ex: "front-lever" },
  "cal-half-dragon-squat": { name: "Half dragon squat", stages: [], from: "Every calisthenics skill in 3 years", ex: "half-dragon-squat" },
  "cal-adv-tuck-planche": { name: "Advanced tuck planche", stages: [], from: "Every calisthenics skill in 3 years", ex: "adv-tuck-planche" },
  "cal-back-bridge": { name: "Back bridge", stages: ["flex.C3"], from: "Every calisthenics skill in 3 years", ex: "bridge" },
  "cal-bulgarian-dips": { name: "Bulgarian ring dips", stages: [], from: "Every calisthenics skill in 3 years", ex: "bulgarian-ring-dip" },
  "cal-l-sit-pullup": { name: "L-sit pull-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "l-sit-pullup" },
  "cal-freestanding-handstand": { name: "Freestanding handstand", stages: ["handbalance.C6"], from: "Every calisthenics skill in 3 years", ex: "hs-straight" },
  "cal-wrist-pullup": { name: "Wrist pull-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "wrist-pullup" },
  "cal-archer-pullup": { name: "Archer pull-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "archer-pull-up" },
  "cal-dragon-flag": { name: "Dragon flag", stages: ["core.B7"], from: "Every calisthenics skill in 3 years", ex: "dragon-flag" },
  "cal-l-sit-to-handstand": { name: "L-sit to handstand", stages: ["handbalance.D4"], from: "Every calisthenics skill in 3 years", ex: "l-sit-to-handstand" },
  "cal-90-degree-hold": { name: "90-degree hold", stages: [], from: "Every calisthenics skill in 3 years", ex: "90-degree-hold" },
  "cal-straddle-press": { name: "Straddle press", stages: ["handbalance.D4"], from: "Every calisthenics skill in 3 years", ex: "press-hs-pike" },
  "cal-pelican-pushup": { name: "Pelican push-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "pelican-pushup" },
  "cal-dragon-squat": { name: "Dragon squat", stages: [], from: "Every calisthenics skill in 3 years", ex: "dragon-squat" },
  "cal-straddle-front-lever": { name: "Straddle front lever", stages: ["hanging.D4"], from: "Every calisthenics skill in 3 years", ex: "front-lever" },
  "cal-ring-muscle-up": { name: "Ring muscle-up", stages: ["hanging.B10"], from: "Every calisthenics skill in 3 years", ex: "ring-muscle-up" },
  "cal-hspu-deficit": { name: "Deficit handstand push-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "deficit-hspu" },
  "cal-straddle-planche": { name: "Straddle planche", stages: [], from: "Every calisthenics skill in 3 years", ex: "straddle-planche" },
  "cal-straddle-90-pushup": { name: "Straddle 90-degree push-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "straddle-90-pushup" },
  "cal-handstand-to-kip-up": { name: "Handstand to kip-up", stages: [], from: "Every calisthenics skill in 3 years", ex: "handstand-kip-up" },
  "ath-atg-split-squat-switch": { name: "ATG split squat switches", stages: ["bodyweight.L1"], from: "How are you so athletic?", ex: "atg-split-squat-switch" },
  "ath-split-stance-switch": { name: "Split stance switches", stages: ["running.A5"], from: "How are you so athletic?", ex: "split-stance-switch" },
  "ath-a-skip": { name: "A-skips", stages: ["running.A5"], from: "How are you so athletic?", ex: "a-skip" },
  "ath-pogo-hops": { name: "Pogo hops", stages: [], from: "How are you so athletic?", ex: "pogo-hops" },
  "ath-sumo-pulses": { name: "Sumo pulses", stages: [], from: "How are you so athletic?", ex: "sumo-pulses" },
  "ath-bulgarian-hops": { name: "Bulgarian hops", stages: ["bodyweight.L1"], from: "How are you so athletic?", ex: "bulgarian-hops" },
  "ath-step-up-jumps": { name: "Alternating step-up jumps", stages: [], from: "How are you so athletic?", ex: "step-up-jumps" },
  "cb-ball-footwork-close": { name: "Ball footwork close-up", stages: ["coord.C2"], from: "Berlin Movement Lab ball drills", ex: "ball-footwork" },
  "acro-frog-pike": { name: "Frog pike", stages: ["handbalance.D1"], from: "Acrobatics conditioning, 7 patterns", ex: "frog-pike" },
  "acro-rebound-plank": { name: "Rebound plank", stages: ["handbalance.A4"], from: "Acrobatics conditioning, 7 patterns", ex: "slingshot-rebound-plank" },
  "acro-pass-through-pulse": { name: "Pass-through pulse", stages: ["floor.A2"], from: "Acrobatics conditioning, 7 patterns", ex: "pass-through-pulse" },
  "acro-pop-tuck": { name: "Controlled pop tuck", stages: ["handbalance.C5"], from: "Acrobatics conditioning, 7 patterns", ex: "controlled-pop-tuck" },
  "acro-headstand-press": { name: "Headstand press", stages: ["handbalance.B4"], from: "Acrobatics conditioning, 7 patterns", ex: "headstand-press" },
  "acro-controlled-drop": { name: "Controlled drop", stages: ["floor.B1"], from: "Acrobatics conditioning, 7 patterns", ex: "controlled-drop" },
  "acro-role-negativa": { name: "Role negativa", stages: ["floor.D5"], from: "Acrobatics conditioning, 7 patterns", ex: "two-limbs-negativa" },
};

// First clip for a library exercise, or null.
function clipForExercise(exId) {
  if (!exId) return null;
  for (const id in CLIPS) if (CLIPS[id].ex === exId) return id;
  return null;
}

// ─────────────────────────────────────────────────────────────
// Exercise ↔ skill stage. Each library exercise gets `stages`: the stages of
// its clips plus EXERCISE_STAGES (for exercises with no clip, or a stage the
// clip doesn't show). Plans name exercises by id ({ ex: "<id>" }) and the app
// fills in name, clip, lesson link and stages from here.
const EXERCISE_STAGES = {
  "tennis-ball-floor": ["coord.C2"],
  "tennis-ball-dribble": ["coord.C3"],
  "tennis-ball-punch": ["coord.C5"],
  "ball-eye-patched": ["coord.C4"],
  "drop-catch-reaction": ["coord.C2"],
};
(function () {
  if (typeof LIBRARY === 'undefined') return;
  const by = {};
  for (const id in CLIPS) { const c = CLIPS[id]; if (c.ex) (by[c.ex] = by[c.ex] || []).push(...(c.stages || [])); }
  for (const ex in EXERCISE_STAGES) (by[ex] = by[ex] || []).push(...EXERCISE_STAGES[ex]);
  LIBRARY.forEach(e => { if (by[e.id]) e.stages = [...new Set(by[e.id])]; });
})();
function exerciseById(id) { return (typeof LIBRARY !== 'undefined' && LIBRARY.find(e => e.id === id)) || null; }
function exercisesForStage(ref) { return (typeof LIBRARY !== 'undefined' ? LIBRARY : []).filter(e => (e.stages || []).includes(ref)); }
