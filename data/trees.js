// ─────────────────────────────────────────────────────────────
// SKILL TREES — data/trees.js
// The trees from the "Movement Foundations 2027–2032" doc: tree → branch →
// stage. A stage is referenced everywhere as "<tree>.<stage>", e.g.
// "hanging.B2". Statuses live in Supabase (overrides, store_key
// 'skill_status'), not here. Plan blocks (plan_days.data) list the stages
// they train in `skills`. Regenerate from the doc when the trees change.
// ─────────────────────────────────────────────────────────────
const TREES = [
 {
  "id": "hanging",
  "name": "Hanging and bar",
  "intro": "Four branches share the bar: hang and grip, pulling technique toward the muscle-up, swings and brachiation, and levers. Current baseline: 7 strict pull-ups.",
  "branches": [
   {
    "id": "A",
    "name": "Hang and grip",
    "stages": [
     {
      "id": "A1",
      "name": "Dead hang",
      "pass": "60 s",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "A2"
     },
     {
      "id": "A2",
      "name": "Active hang, scapulae depressed",
      "pass": "3 × 30 s",
      "needs": "A1",
      "eta": "2–4 wk",
      "unlocks": "B1, A3"
     },
     {
      "id": "A3",
      "name": "Dead hang long",
      "pass": "2 min",
      "needs": "A2",
      "eta": "8–12 wk",
      "unlocks": "A4"
     },
     {
      "id": "A4",
      "name": "Switch-grip and one-arm passive hang",
      "pass": "20 s per arm",
      "needs": "A3",
      "eta": "8–12 wk",
      "unlocks": "A5, C3"
     },
     {
      "id": "A5",
      "name": "One-arm active hang",
      "pass": "15 s per arm",
      "needs": "A4",
      "eta": "12–20 wk",
      "unlocks": "One-arm pulling (2029+)"
     },
     {
      "id": "A6",
      "name": "False-grip hang",
      "pass": "3 × 20 s",
      "needs": "A2",
      "eta": "4–6 wk",
      "unlocks": "B7"
     }
    ]
   },
   {
    "id": "B",
    "name": "Pulling technique to muscle-up",
    "stages": [
     {
      "id": "B1",
      "name": "Scapular pull-up",
      "pass": "3 × 10, full depression",
      "needs": "A2",
      "eta": "1–2 wk",
      "unlocks": "B2"
     },
     {
      "id": "B2",
      "name": "Hollow-body pull-up",
      "pass": "5 reps, no swing, legs together",
      "needs": "B1",
      "eta": "2–4 wk",
      "unlocks": "B3"
     },
     {
      "id": "B3",
      "name": "Tempo pull-up, 3-1-3",
      "pass": "3 × 5",
      "needs": "B2",
      "eta": "4–6 wk",
      "unlocks": "B4"
     },
     {
      "id": "B4",
      "name": "Strict pull-ups",
      "pass": "10 reps",
      "needs": "B3",
      "eta": "8–12 wk",
      "unlocks": "B5, D2"
     },
     {
      "id": "B5",
      "name": "Chest-to-bar",
      "pass": "5 reps",
      "needs": "B4",
      "eta": "6–8 wk",
      "unlocks": "B6"
     },
     {
      "id": "B6",
      "name": "High pull to lower chest or sternum",
      "pass": "3 reps",
      "needs": "B5",
      "eta": "8–12 wk",
      "unlocks": "B8"
     },
     {
      "id": "B7",
      "name": "Straight-bar dip",
      "pass": "3 × 8",
      "needs": "A6",
      "eta": "4–6 wk",
      "unlocks": "B8"
     },
     {
      "id": "B8",
      "name": "Low-bar drill and band-assisted transition",
      "pass": "5 smooth reps",
      "needs": "B6, B7",
      "eta": "4–8 wk",
      "unlocks": "B9"
     },
     {
      "id": "B9",
      "name": "Strict bar muscle-up",
      "pass": "1 clean rep",
      "needs": "B8",
      "eta": "8–16 wk",
      "unlocks": "B10"
     },
     {
      "id": "B10",
      "name": "Muscle-ups",
      "pass": "3 reps; rings next",
      "needs": "B9",
      "eta": "12–20 wk",
      "unlocks": "Ring muscle-up"
     }
    ]
   },
   {
    "id": "C",
    "name": "Swings and brachiation",
    "stages": [
     {
      "id": "C1",
      "name": "Front and side swing, controlled",
      "pass": "3 × 10 smooth swings",
      "needs": "A2",
      "eta": "2–4 wk",
      "unlocks": "C2"
     },
     {
      "id": "C2",
      "name": "Ape swing and regrip",
      "pass": "10 regrips, no drop",
      "needs": "C1",
      "eta": "4–6 wk",
      "unlocks": "C3"
     },
     {
      "id": "C3",
      "name": "Brachiation, two-bar or rings",
      "pass": "10 hand moves, no pause",
      "needs": "C2, A4",
      "eta": "8–12 wk",
      "unlocks": "Bar flow"
     }
    ]
   },
   {
    "id": "D",
    "name": "Levers",
    "stages": [
     {
      "id": "D1",
      "name": "Skin the cat and German hang",
      "pass": "3 slow reps, 20 s hang",
      "needs": "A3",
      "eta": "6–10 wk",
      "unlocks": "D2"
     },
     {
      "id": "D2",
      "name": "Tuck front lever",
      "pass": "5 × 10 s",
      "needs": "B4, compression basics",
      "eta": "8–12 wk",
      "unlocks": "D3"
     },
     {
      "id": "D3",
      "name": "Advanced tuck front lever",
      "pass": "5 × 10 s",
      "needs": "D2",
      "eta": "12–20 wk",
      "unlocks": "D4"
     },
     {
      "id": "D4",
      "name": "One-leg and straddle front lever",
      "pass": "5 × 5 s",
      "needs": "D3",
      "eta": "6–12 months",
      "unlocks": "Full front lever (2030+)"
     }
    ]
   }
  ]
 },
 {
  "id": "handbalance",
  "name": "Hand balancing",
  "intro": "Four branches: wrist and line preparation, arm balances, the handstand itself, and shapes toward the press. Arm balances run in parallel with the handstand and teach balance on the hands early.",
  "branches": [
   {
    "id": "A",
    "name": "Wrists, shoulders and line",
    "stages": [
     {
      "id": "A1",
      "name": "Wrist routine: circles, palm and knuckle rocks, fin push-ups",
      "pass": "Daily for 3 weeks, no wrist pain",
      "needs": "—",
      "eta": "3 wk",
      "unlocks": "A2, B1"
     },
     {
      "id": "A2",
      "name": "Hollow body hold",
      "pass": "3 × 30 s, lower back flat",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "A3, C1"
     },
     {
      "id": "A3",
      "name": "Shoulder flexion: arms by the ears lying and standing, no rib flare",
      "pass": "Passes the wall test",
      "needs": "Flexibility tree",
      "eta": "6–12 wk",
      "unlocks": "C2"
     },
     {
      "id": "A4",
      "name": "Scapular elevation in plank and pike (shrugs)",
      "pass": "3 × 10",
      "needs": "A1",
      "eta": "2–3 wk",
      "unlocks": "C2"
     }
    ]
   },
   {
    "id": "B",
    "name": "Arm balances",
    "stages": [
     {
      "id": "B1",
      "name": "Frog stand",
      "pass": "30 s",
      "needs": "A1",
      "eta": "2–4 wk",
      "unlocks": "B2"
     },
     {
      "id": "B2",
      "name": "Crow",
      "pass": "30 s",
      "needs": "B1",
      "eta": "3–6 wk",
      "unlocks": "B3, B4"
     },
     {
      "id": "B3",
      "name": "Side crow",
      "pass": "15 s per side",
      "needs": "B2",
      "eta": "6–10 wk",
      "unlocks": "Floreio entries"
     },
     {
      "id": "B4",
      "name": "Headstand, tripod",
      "pass": "60 s, controlled entry",
      "needs": "A2",
      "eta": "4–6 wk",
      "unlocks": "B5"
     },
     {
      "id": "B5",
      "name": "Forearm stand at wall, then free",
      "pass": "30 s at wall, 10 s free",
      "needs": "B4, A3",
      "eta": "8–16 wk",
      "unlocks": "C5 balance feel"
     },
     {
      "id": "B6",
      "name": "Crane, straight arms",
      "pass": "15 s",
      "needs": "B2",
      "eta": "8–12 wk",
      "unlocks": "Crow-to-handstand (2029+)"
     }
    ]
   },
   {
    "id": "C",
    "name": "Handstand",
    "stages": [
     {
      "id": "C1",
      "name": "Wall plank, feet on wall, about 45°",
      "pass": "3 × 30 s",
      "needs": "A1, A2",
      "eta": "2–4 wk",
      "unlocks": "C2"
     },
     {
      "id": "C2",
      "name": "Chest-to-wall handstand",
      "pass": "60 s, straight line",
      "needs": "C1, A3, A4",
      "eta": "6–10 wk",
      "unlocks": "C3, C4"
     },
     {
      "id": "C3",
      "name": "Cartwheel bail from handstand",
      "pass": "Reflexive bail both sides",
      "needs": "C2",
      "eta": "2–4 wk",
      "unlocks": "C5"
     },
     {
      "id": "C4",
      "name": "Wall toe and heel pulls",
      "pass": "5 × 5 s balanced off the wall",
      "needs": "C2",
      "eta": "4–8 wk",
      "unlocks": "C5"
     },
     {
      "id": "C5",
      "name": "Kick-up to freestanding",
      "pass": "10 s, 3 of 5 attempts",
      "needs": "C3, C4",
      "eta": "8–16 wk",
      "unlocks": "C6"
     },
     {
      "id": "C6",
      "name": "Freestanding handstand",
      "pass": "30 s",
      "needs": "C5",
      "eta": "4–8 months",
      "unlocks": "C7, D2"
     },
     {
      "id": "C7",
      "name": "Freestanding consistent",
      "pass": "60 s; walk 5 m",
      "needs": "C6",
      "eta": "6–12 months",
      "unlocks": "HSPU and one-arm work (2030+)"
     }
    ]
   },
   {
    "id": "D",
    "name": "Shapes and press",
    "stages": [
     {
      "id": "D1",
      "name": "Pike and straddle press drills on box",
      "pass": "3 × 5 hip lifts",
      "needs": "Compression tree",
      "eta": "6–10 wk",
      "unlocks": "D3"
     },
     {
      "id": "D2",
      "name": "Tuck and straddle shapes in handstand",
      "pass": "10 s each",
      "needs": "C6",
      "eta": "8–12 wk",
      "unlocks": "D3"
     },
     {
      "id": "D3",
      "name": "Press negatives",
      "pass": "5 slow lowers",
      "needs": "D1, D2",
      "eta": "3–6 months",
      "unlocks": "D4"
     },
     {
      "id": "D4",
      "name": "Straddle press to handstand",
      "pass": "1 rep",
      "needs": "D3",
      "eta": "6–12 months",
      "unlocks": "Pike press (2031+)"
     }
    ]
   }
  ]
 },
 {
  "id": "core",
  "name": "Compression and core",
  "intro": "Three branches: compression (hip flexor strength in deep flexion), trunk strength in lines and on the bar, and lateral and rotational control. Compression feeds the press to handstand and the pancake.",
  "branches": [
   {
    "id": "A",
    "name": "Compression",
    "stages": [
     {
      "id": "A1",
      "name": "Seated pike leg lifts",
      "pass": "3 × 10, heels clear the floor",
      "needs": "—",
      "eta": "3–6 wk",
      "unlocks": "A2"
     },
     {
      "id": "A2",
      "name": "Foot-supported L-sit",
      "pass": "3 × 20 s",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "A3"
     },
     {
      "id": "A3",
      "name": "Tuck L-sit",
      "pass": "3 × 20 s",
      "needs": "A2",
      "eta": "3–6 wk",
      "unlocks": "A4"
     },
     {
      "id": "A4",
      "name": "One-leg L-sit, alternating",
      "pass": "3 × 15 s per leg",
      "needs": "A3, A1",
      "eta": "4–8 wk",
      "unlocks": "A5"
     },
     {
      "id": "A5",
      "name": "L-sit",
      "pass": "3 × 15 s",
      "needs": "A4",
      "eta": "6–12 wk",
      "unlocks": "A6, A7"
     },
     {
      "id": "A6",
      "name": "Straddle L-sit",
      "pass": "3 × 10 s",
      "needs": "A5, flexibility pancake stage",
      "eta": "8–12 wk",
      "unlocks": "Press tree D1"
     },
     {
      "id": "A7",
      "name": "L-sit",
      "pass": "30 s",
      "needs": "A5",
      "eta": "8–16 wk",
      "unlocks": "A8"
     },
     {
      "id": "A8",
      "name": "V-sit progression",
      "pass": "5 s at 45°",
      "needs": "A7",
      "eta": "6–12 months",
      "unlocks": "Manna (2031+)"
     }
    ]
   },
   {
    "id": "B",
    "name": "Trunk strength",
    "stages": [
     {
      "id": "B1",
      "name": "Hollow hold and hollow rocks",
      "pass": "60 s hold, 3 × 15 rocks",
      "needs": "—",
      "eta": "3–6 wk",
      "unlocks": "B2, hand balancing A2"
     },
     {
      "id": "B2",
      "name": "Arch hold",
      "pass": "3 × 30 s",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "Bridge work"
     },
     {
      "id": "B3",
      "name": "Hanging knee raises to bar height",
      "pass": "3 × 10, no swing",
      "needs": "Hanging A2",
      "eta": "3–6 wk",
      "unlocks": "B4"
     },
     {
      "id": "B4",
      "name": "Toes-to-bar, strict",
      "pass": "3 × 8",
      "needs": "B3",
      "eta": "6–12 wk",
      "unlocks": "B5, front lever D2"
     },
     {
      "id": "B5",
      "name": "Windshield wipers on the bar",
      "pass": "3 × 5 per side",
      "needs": "B4",
      "eta": "8–16 wk",
      "unlocks": "Bar flow"
     },
     {
      "id": "B6",
      "name": "Dragon flag negatives, tucked then straight",
      "pass": "3 × 3 slow",
      "needs": "B1",
      "eta": "8–12 wk",
      "unlocks": "B7"
     },
     {
      "id": "B7",
      "name": "Dragon flag",
      "pass": "3 × 5",
      "needs": "B6",
      "eta": "4–8 months",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "C",
    "name": "Lateral and rotational control",
    "stages": [
     {
      "id": "C1",
      "name": "Side plank",
      "pass": "60 s per side",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "C2"
     },
     {
      "id": "C2",
      "name": "Copenhagen plank, short then long lever",
      "pass": "30 s per side, long lever",
      "needs": "C1",
      "eta": "6–10 wk",
      "unlocks": "Sprint and change-of-direction work"
     },
     {
      "id": "C3",
      "name": "Pallof press and anti-rotation holds",
      "pass": "3 × 10 per side, heavy band",
      "needs": "—",
      "eta": "3–6 wk",
      "unlocks": "Rotational throws"
     },
     {
      "id": "C4",
      "name": "Human flag progression: vertical flag hold",
      "pass": "10 s",
      "needs": "C2, hanging A3",
      "eta": "6–12 months",
      "unlocks": "Human flag (2030+)"
     }
    ]
   }
  ]
 },
 {
  "id": "flex",
  "name": "Flexibility",
  "intro": "Five branches, each measured with a simple repeatable test, filmed or taped. Flexibility develops with frequent practice: 15 min daily with 2–3 regions, long holds plus active work at end range.",
  "branches": [
   {
    "id": "A",
    "name": "Pancake and middle split",
    "stages": [
     {
      "id": "A1",
      "name": "Straddle sit, tall spine",
      "pass": "2 min, no hands for support",
      "needs": "—",
      "eta": "3–6 wk",
      "unlocks": "A2"
     },
     {
      "id": "A2",
      "name": "Pancake, hands flat ahead",
      "pass": "Forearms reach the floor",
      "needs": "A1",
      "eta": "8–16 wk",
      "unlocks": "A3, compression A6"
     },
     {
      "id": "A3",
      "name": "Pancake, chest low",
      "pass": "Chest within 20 cm of floor",
      "needs": "A2",
      "eta": "4–8 months",
      "unlocks": "A4, press D1"
     },
     {
      "id": "A4",
      "name": "Pancake, chest down",
      "pass": "Chest to floor",
      "needs": "A3",
      "eta": "8–18 months",
      "unlocks": "—"
     },
     {
      "id": "A5",
      "name": "Middle split, horse stance and frog work",
      "pass": "Hips within 20 cm of floor",
      "needs": "A2",
      "eta": "6–12 months",
      "unlocks": "A6"
     },
     {
      "id": "A6",
      "name": "Middle split",
      "pass": "Hips to floor",
      "needs": "A5",
      "eta": "1–2 years",
      "unlocks": "Straddle skills"
     }
    ]
   },
   {
    "id": "B",
    "name": "Front splits and hamstrings",
    "stages": [
     {
      "id": "B1",
      "name": "Standing pike",
      "pass": "Palms flat on the floor",
      "needs": "—",
      "eta": "4–10 wk",
      "unlocks": "B2"
     },
     {
      "id": "B2",
      "name": "Jefferson curl, light load",
      "pass": "3 × 8, fingers below toes on a box",
      "needs": "B1",
      "eta": "6–10 wk",
      "unlocks": "Loaded hamstring range"
     },
     {
      "id": "B3",
      "name": "Half split and lizard",
      "pass": "2 min each side, hips square",
      "needs": "—",
      "eta": "4–8 wk",
      "unlocks": "B4"
     },
     {
      "id": "B4",
      "name": "Front split, blocks",
      "pass": "Hips within 15 cm of floor",
      "needs": "B3",
      "eta": "4–8 months",
      "unlocks": "B5"
     },
     {
      "id": "B5",
      "name": "Front split",
      "pass": "Both sides to floor",
      "needs": "B4",
      "eta": "1–2 years",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "C",
    "name": "Spine and bridge",
    "stages": [
     {
      "id": "C1",
      "name": "Cat-cow, spinal waves, segmental control",
      "pass": "Wave visible segment by segment on film",
      "needs": "—",
      "eta": "4–8 wk",
      "unlocks": "C2"
     },
     {
      "id": "C2",
      "name": "Bridge from floor",
      "pass": "30 s, arms straight",
      "needs": "Shoulder branch D2",
      "eta": "4–8 wk",
      "unlocks": "C3"
     },
     {
      "id": "C3",
      "name": "Bridge, shoulders over wrists",
      "pass": "30 s, legs straight",
      "needs": "C2",
      "eta": "3–6 months",
      "unlocks": "C4, floor movement"
     },
     {
      "id": "C4",
      "name": "Standing back arch to bridge, then up",
      "pass": "3 controlled reps",
      "needs": "C3",
      "eta": "6–12 months",
      "unlocks": "Walkovers (2030+)"
     }
    ]
   },
   {
    "id": "D",
    "name": "Shoulders",
    "stages": [
     {
      "id": "D1",
      "name": "Overhead wall test",
      "pass": "Arms flat on the wall overhead, ribs down",
      "needs": "—",
      "eta": "6–12 wk",
      "unlocks": "Hand balancing A3"
     },
     {
      "id": "D2",
      "name": "Shoulder extension: hands-clasped behind, German hang",
      "pass": "20 s German hang",
      "needs": "—",
      "eta": "6–10 wk",
      "unlocks": "C2, hanging D1"
     },
     {
      "id": "D3",
      "name": "Stick dislocates",
      "pass": "Grip width at 1.5× shoulders",
      "needs": "D1",
      "eta": "8–16 wk",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "E",
    "name": "Ankles and deep squat",
    "stages": [
     {
      "id": "E1",
      "name": "Knee-to-wall dorsiflexion",
      "pass": "12 cm each side",
      "needs": "—",
      "eta": "4–8 wk",
      "unlocks": "E2, pistol"
     },
     {
      "id": "E2",
      "name": "Deep squat, heels down",
      "pass": "5 min relaxed",
      "needs": "E1",
      "eta": "6–12 wk",
      "unlocks": "E3"
     },
     {
      "id": "E3",
      "name": "Ido squat routine fluent",
      "pass": "Full routine without breaks",
      "needs": "E2",
      "eta": "3–6 months",
      "unlocks": "Ground flow"
     }
    ]
   }
  ]
 },
 {
  "id": "floor",
  "name": "Floor movement",
  "intro": "Four branches: locomotion and ground flow, rolls and falling, tumbling, and floreio. Falling safely comes before tumbling and before freestanding handstand work.",
  "branches": [
   {
    "id": "A",
    "name": "Locomotion and ground flow",
    "stages": [
     {
      "id": "A1",
      "name": "Basic crawls: bear, crab, lizard, ape",
      "pass": "20 m each, smooth",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "A2"
     },
     {
      "id": "A2",
      "name": "Transitions: sit-throughs, hip switches, get-ups without hands",
      "pass": "10 clean in a row",
      "needs": "A1",
      "eta": "4–6 wk",
      "unlocks": "A3"
     },
     {
      "id": "A3",
      "name": "Low-level crawls: lizard deep, spider",
      "pass": "20 m, hips low throughout",
      "needs": "A2, flexibility E2",
      "eta": "6–12 wk",
      "unlocks": "A4"
     },
     {
      "id": "A4",
      "name": "3-minute freestyle ground flow",
      "pass": "No pauses, no repeats in 3 min",
      "needs": "A2",
      "eta": "3–6 months",
      "unlocks": "Flow across trees"
     }
    ]
   },
   {
    "id": "B",
    "name": "Rolls and falling",
    "stages": [
     {
      "id": "B1",
      "name": "Side and back breakfalls",
      "pass": "10 each, soft and silent",
      "needs": "—",
      "eta": "2–3 wk",
      "unlocks": "B2"
     },
     {
      "id": "B2",
      "name": "Forward and backward roll",
      "pass": "5 each, straight line, to standing",
      "needs": "B1",
      "eta": "2–4 wk",
      "unlocks": "B3"
     },
     {
      "id": "B3",
      "name": "Shoulder roll, both sides",
      "pass": "5 each side on grass",
      "needs": "B2",
      "eta": "3–6 wk",
      "unlocks": "B4, handstand bail"
     },
     {
      "id": "B4",
      "name": "Dive roll and roll out of a run",
      "pass": "5 clean",
      "needs": "B3",
      "eta": "6–10 wk",
      "unlocks": "Parkour basics"
     }
    ]
   },
   {
    "id": "C",
    "name": "Tumbling",
    "stages": [
     {
      "id": "C1",
      "name": "Cartwheel, dominant side",
      "pass": "5 in a straight line",
      "needs": "B1, hand balancing C1",
      "eta": "3–6 wk",
      "unlocks": "C2"
     },
     {
      "id": "C2",
      "name": "Cartwheel, both sides",
      "pass": "5 each, straight line",
      "needs": "C1",
      "eta": "4–8 wk",
      "unlocks": "C3, C4"
     },
     {
      "id": "C3",
      "name": "One-handed cartwheel",
      "pass": "5 each hand",
      "needs": "C2",
      "eta": "8–12 wk",
      "unlocks": "C5"
     },
     {
      "id": "C4",
      "name": "Round-off",
      "pass": "5 clean, feet together on landing",
      "needs": "C2",
      "eta": "2–4 months",
      "unlocks": "Tumbling combos"
     },
     {
      "id": "C5",
      "name": "Aerial progression on soft ground",
      "pass": "1 rep with light spot",
      "needs": "C3, power",
      "eta": "1–2 years",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "D",
    "name": "Floreio",
    "stages": [
     {
      "id": "D1",
      "name": "QDR circles and push-ups",
      "pass": "10 circles each way, smooth",
      "needs": "A2",
      "eta": "4–6 wk",
      "unlocks": "D2"
     },
     {
      "id": "D2",
      "name": "Corta Capim",
      "pass": "3 continuous each way",
      "needs": "D1",
      "eta": "6–10 wk",
      "unlocks": "D4"
     },
     {
      "id": "D3",
      "name": "Au Cortado family",
      "pass": "Clean on both sides",
      "needs": "D1, hand balancing B2",
      "eta": "8–12 wk",
      "unlocks": "D4"
     },
     {
      "id": "D4",
      "name": "Combos: 3 floreio elements linked",
      "pass": "30 s continuous",
      "needs": "D2, D3",
      "eta": "3–6 months",
      "unlocks": "D5"
     },
     {
      "id": "D5",
      "name": "Centaur and two-limb negativa",
      "pass": "Controlled on both sides",
      "needs": "D4",
      "eta": "6–12 months",
      "unlocks": "Freestyle floreio"
     }
    ]
   }
  ]
 },
 {
  "id": "coord",
  "name": "Coordination",
  "intro": "Five branches: juggling, balance, vision and reaction, stick and clubs, and isolations and body control. Coordination skills improve fastest with short daily sessions; once a stage is passed, one or two touches a week keep it.",
  "branches": [
   {
    "id": "A",
    "name": "Juggling",
    "stages": [
     {
      "id": "A1",
      "name": "One- and two-ball exchanges",
      "pass": "20 clean throws, even height",
      "needs": "—",
      "eta": "1–2 wk",
      "unlocks": "A2"
     },
     {
      "id": "A2",
      "name": "3-ball cascade",
      "pass": "50 catches",
      "needs": "A1",
      "eta": "3–8 wk",
      "unlocks": "A3, A4"
     },
     {
      "id": "A3",
      "name": "Cascade with control: high, low, walking",
      "pass": "30 catches each variant",
      "needs": "A2",
      "eta": "4–8 wk",
      "unlocks": "A5"
     },
     {
      "id": "A4",
      "name": "Reverse cascade and shower",
      "pass": "20 catches each",
      "needs": "A2",
      "eta": "6–12 wk",
      "unlocks": "A5"
     },
     {
      "id": "A5",
      "name": "Patterns: columns, half-shower, 441",
      "pass": "20 catches each",
      "needs": "A3, A4",
      "eta": "3–6 months",
      "unlocks": "A6"
     },
     {
      "id": "A6",
      "name": "Mills Mess",
      "pass": "20 catches",
      "needs": "A5",
      "eta": "6–12 months",
      "unlocks": "A7"
     },
     {
      "id": "A7",
      "name": "4-ball fountain",
      "pass": "20 catches",
      "needs": "A3",
      "eta": "6–12 months",
      "unlocks": "5 balls (2030+)"
     }
    ]
   },
   {
    "id": "B",
    "name": "Balance",
    "stages": [
     {
      "id": "B1",
      "name": "Single-leg stand, eyes closed",
      "pass": "30 s per leg",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "B2"
     },
     {
      "id": "B2",
      "name": "Edge-walk series: head tilt, turns, eyes-closed taps",
      "pass": "Full series without stepping off",
      "needs": "B1",
      "eta": "4–8 wk",
      "unlocks": "B3"
     },
     {
      "id": "B3",
      "name": "Balance board: single-leg, then squat hold",
      "pass": "30 s single-leg, 10 squats",
      "needs": "B1",
      "eta": "6–10 wk",
      "unlocks": "B4"
     },
     {
      "id": "B4",
      "name": "Balance with a task: ball bounce, juggling on one leg",
      "pass": "30 s per leg",
      "needs": "B2, juggling A2",
      "eta": "6–12 wk",
      "unlocks": "B5"
     },
     {
      "id": "B5",
      "name": "Slackline or rail walk",
      "pass": "10 m without falling",
      "needs": "B3",
      "eta": "3–6 months",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "C",
    "name": "Vision and reaction",
    "stages": [
     {
      "id": "C1",
      "name": "Eye routine: near-far, saccades, peripheral tracking",
      "pass": "5 min smooth daily for 3 weeks",
      "needs": "—",
      "eta": "3 wk",
      "unlocks": "C2"
     },
     {
      "id": "C2",
      "name": "Tennis-ball drop catch",
      "pass": "9 of 10 from shoulder height, one hand",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "C3"
     },
     {
      "id": "C3",
      "name": "Two-ball wall alternating",
      "pass": "30 catches",
      "needs": "C2",
      "eta": "4–8 wk",
      "unlocks": "C4"
     },
     {
      "id": "C4",
      "name": "Reaction ball wall catches",
      "pass": "15 of 20",
      "needs": "C3",
      "eta": "6–10 wk",
      "unlocks": "Sport reaction"
     },
     {
      "id": "C5",
      "name": "Tennis-ball punches against the wall",
      "pass": "30 continuous, both hands",
      "needs": "C2",
      "eta": "4–8 wk",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "D",
    "name": "Stick and clubs",
    "stages": [
     {
      "id": "D1",
      "name": "Stick balance on hand, static and walking",
      "pass": "60 s, walking 10 m",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "D2"
     },
     {
      "id": "D2",
      "name": "Hand-to-hand transfers",
      "pass": "10 transfers, no drop",
      "needs": "D1",
      "eta": "4–6 wk",
      "unlocks": "D3"
     },
     {
      "id": "D3",
      "name": "Stick koans: grip changes, step-overs, 360°",
      "pass": "5 koans fluent",
      "needs": "D2",
      "eta": "2–4 months",
      "unlocks": "—"
     },
     {
      "id": "D4",
      "name": "Indian clubs: basic swings",
      "pass": "Front, back and side swings smooth",
      "needs": "—",
      "eta": "4–6 wk",
      "unlocks": "D5"
     },
     {
      "id": "D5",
      "name": "Indian clubs flows",
      "pass": "2-minute flow both arms",
      "needs": "D4",
      "eta": "3–6 months",
      "unlocks": "Shoulder health work"
     }
    ]
   },
   {
    "id": "E",
    "name": "Isolations and body control",
    "note": "Moving one segment while the rest stays still. Practised slowly, ideally in front of a mirror or filmed.",
    "stages": [
     {
      "id": "E1",
      "name": "Neck glides: forward-back and side to side",
      "pass": "Head moves, shoulders stay level, on film",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "E3"
     },
     {
      "id": "E2",
      "name": "Scapular isolations: elevate, depress, protract, retract, circles",
      "pass": "Each direction separate, arms still",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "E3, hanging A2"
     },
     {
      "id": "E3",
      "name": "Ribcage glides: side to side and front to back",
      "pass": "Hips still, smooth on film",
      "needs": "E1, E2",
      "eta": "4–8 wk",
      "unlocks": "E4"
     },
     {
      "id": "E4",
      "name": "Hip isolations: tilts, side shifts, circles",
      "pass": "Chest still, smooth circles both ways",
      "needs": "—",
      "eta": "4–8 wk",
      "unlocks": "E5"
     },
     {
      "id": "E5",
      "name": "Ribcage and hip circles combined, opposite directions",
      "pass": "10 smooth circles",
      "needs": "E3, E4",
      "eta": "8–12 wk",
      "unlocks": "E6"
     },
     {
      "id": "E6",
      "name": "Spinal waves: standing, front and side, segment by segment",
      "pass": "Visible segment sequencing on film",
      "needs": "E5, flexibility C1",
      "eta": "3–6 months",
      "unlocks": "E7"
     },
     {
      "id": "E7",
      "name": "Waves and isolations in locomotion: walking, crawling",
      "pass": "1 minute continuous",
      "needs": "E6, floor A2",
      "eta": "6–12 months",
      "unlocks": "Movement flow"
     }
    ]
   }
  ]
 },
 {
  "id": "running",
  "name": "Running technique",
  "intro": "The running goal is efficiency, not mileage: more speed at the same heart rate. Technique is learned inside runs already in the week, through warm-up drills and one cue per run. Zones: Z2 139–153, Z4 168–182, max 196 bpm.",
  "branches": [
   {
    "id": "A",
    "name": "Technique",
    "stages": [
     {
      "id": "A1",
      "name": "Posture: tall, slight forward lean from the ankles",
      "pass": "Holds on film at the end of a Z2 run",
      "needs": "—",
      "eta": "2–4 wk",
      "unlocks": "A2"
     },
     {
      "id": "A2",
      "name": "Arms and shoulders: relaxed, elbows back, no crossing",
      "pass": "Visible on film at Z2 and Z4",
      "needs": "A1",
      "eta": "2–4 wk",
      "unlocks": "A3"
     },
     {
      "id": "A3",
      "name": "Cadence 170–180 spm at Z2",
      "pass": "Watch average in range for 4 runs",
      "needs": "A1",
      "eta": "4–8 wk",
      "unlocks": "A4"
     },
     {
      "id": "A4",
      "name": "Foot strike under the hips",
      "pass": "Film shows landing under the body, not reaching",
      "needs": "A3",
      "eta": "6–10 wk",
      "unlocks": "A5"
     },
     {
      "id": "A5",
      "name": "Drills: wall drill, A-march, A-skip",
      "pass": "Clean on film",
      "needs": "—",
      "eta": "3–6 wk",
      "unlocks": "A6"
     },
     {
      "id": "A6",
      "name": "Drills: B-skip, bounding, straight-leg bounds",
      "pass": "Clean on film",
      "needs": "A5",
      "eta": "6–10 wk",
      "unlocks": "Sprint mechanics"
     },
     {
      "id": "A7",
      "name": "Strides at 80–90% applying all cues",
      "pass": "6 strides, form holds",
      "needs": "A4, A6",
      "eta": "4–6 wk",
      "unlocks": "A8"
     },
     {
      "id": "A8",
      "name": "Cues held on a 45-min Z2 run",
      "pass": "Film at minute 40 matches minute 5",
      "needs": "A7",
      "eta": "3–6 months",
      "unlocks": "—"
     }
    ]
   }
  ]
 },
 {
  "id": "bodyweight",
  "name": "Legs and push",
  "intro": "Bodyweight leg and push stages that sit inside the evening strength blocks.",
  "branches": [
   {
    "id": "L",
    "name": "Single leg",
    "stages": [
     {
      "id": "L1",
      "name": "Box pistol",
      "pass": "3 × 5 per leg",
      "needs": "Flexibility E1",
      "eta": "3–6 wk",
      "unlocks": "L2"
     },
     {
      "id": "L2",
      "name": "Elevated pistol",
      "pass": "3 × 5 per leg",
      "needs": "L1",
      "eta": "4–8 wk",
      "unlocks": "L3"
     },
     {
      "id": "L3",
      "name": "Full pistol",
      "pass": "3 × 5 per leg",
      "needs": "L2, flexibility E2",
      "eta": "6–12 wk",
      "unlocks": "L4, L5"
     },
     {
      "id": "L4",
      "name": "Shrimp squat",
      "pass": "3 × 5 per leg",
      "needs": "L3",
      "eta": "8–16 wk",
      "unlocks": "Dragon pistol (2029+)"
     },
     {
      "id": "L5",
      "name": "Nordic curl, full range",
      "pass": "3 × 5",
      "needs": "—",
      "eta": "4–8 months",
      "unlocks": "—"
     }
    ]
   },
   {
    "id": "P",
    "name": "Push",
    "stages": [
     {
      "id": "P1",
      "name": "Archer push-up",
      "pass": "3 × 6 per side",
      "needs": "—",
      "eta": "6–10 wk",
      "unlocks": "P2"
     },
     {
      "id": "P2",
      "name": "One-arm push-up, incline to floor",
      "pass": "3 per arm on floor",
      "needs": "P1",
      "eta": "6–12 months",
      "unlocks": "—"
     },
     {
      "id": "P3",
      "name": "Ring support hold, turned out",
      "pass": "30 s",
      "needs": "—",
      "eta": "4–8 wk",
      "unlocks": "Ring dips, ring muscle-up"
     }
    ]
   }
  ]
 }
];
