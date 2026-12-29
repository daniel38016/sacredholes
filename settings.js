// Every word, link, color and motion setting on the site. Change it here, or open any page with ?edit at the end and use the panel.
window.SITE = {
  "name": "Sacred Holes",
  "menu": [
    { "label": "Home", "url": "/" },
    { "label": "Game", "url": "/game/" },
    { "label": "Lab", "url": "/lab/" },
    { "label": "Finds", "url": "/finds/" }
  ],
  "home": {
    "line1": "Sacred Holes.",
    "line2": "Pick one and fall in.",
    "text": "A dark game to walk through, a lab that looks closer, and a wall of good objects.",
    "doors": [
      { "title": "Game", "text": "A neon street and a burning cathedral", "url": "/game/", "shows": "game" },
      { "title": "Lab", "text": "A pathology demo, up close", "url": "/lab/", "shows": "dna" },
      { "title": "Finds", "text": "35 objects worth keeping", "url": "/finds/", "shows": "finds" }
    ]
  },
  "game": {
    "line1": "Walk to the",
    "line2": "burning cathedral.",
    "text": "A neon street in heavy rain, and a ruin that has burned for years. It runs in your browser with nothing to install.",
    "play": "Play the game",
    "playUrl": "https://daniel38016.github.io/sacred-holes/",
    "image": "/art/game-street.webp",
    "alt": "A wet neon street at night leading to a cathedral with glowing stained glass",
    "controls": {
      "line1": "Learn it",
      "line2": "in ten seconds.",
      "text": "Best on a computer with a keyboard, a mouse and a graphics card. If it stutters, lower Graphics in Settings.",
      "items": [
        { "key": "W A S D", "does": "Walk" },
        { "key": "Mouse", "does": "Look around" },
        { "key": "Shift", "does": "Sprint" },
        { "key": "Space", "does": "Jump, and hold to glide" },
        { "key": "Q", "does": "Dodge, or slide while sprinting" },
        { "key": "Click or F", "does": "Slash" },
        { "key": "E", "does": "Rest at a fire bowl" },
        { "key": "Esc", "does": "Pause" } ] },
    "status": {
      "line1": "Still being built.",
      "line2": "Open to explore.",
      "text": "You can roam the street and the cathedral today. Enemies and bosses are not in yet."
    }
  },
  "lab": {
    "notice": "Demo site. No clinician is on staff and no cases are accepted. In an emergency, call 911.",
    "line1": "A closer look.",
    "line2": "Clear answers.",
    "text": "A demo of an online pathology consult: a second review of slides and lab results, explained in words you can use with your own doctor.",
    "services": {
      "line1": "Three ways to",
      "line2": "get a second look.",
      "text": "Pathologists diagnose disease by studying tissue, blood and other samples. These are the consults this service is designed to offer.",
      "items": [
        {
          "figure": "cell",
          "title": "Tissue and biopsy review",
          "text": "A second review of existing slides and the report that came with them."
        },
        {
          "figure": "pulse",
          "title": "Blood and lab results",
          "text": "What a result measures, what can change it, and what to ask your doctor next."
        },
        {
          "figure": "dna",
          "title": "Molecular results",
          "text": "A plain explanation of genetic and molecular findings in a pathology report."
        }
      ]
    },
    "process": {
      "line1": "Five steps,",
      "line2": "start to finish.",
      "text": "How a consult would work once the service is open. The written report is meant to be shared with the doctor who treats you.",
      "items": [
        { "title": "Ask", "text": "Say what you want answered" },
        { "title": "Consent", "text": "Agree to telehealth and privacy terms" },
        { "title": "Send", "text": "Share reports and slides securely" },
        { "title": "Review", "text": "A licensed pathologist studies them" },
        { "title": "Report", "text": "Get written findings and next questions" } ] },
    "closed": {
      "line1": "Consults",
      "line2": "are not open.",
      "text": "This is a demo, with no booking. Please talk to your own doctor, and do not send health information. A demo of a general pathology consult service in Tennessee. It is not medical advice and creates no doctor-patient relationship."
    }
  },
  "finds": {
    "line1": "Good objects.",
    "line2": "Keep the ones you love.",
    "text": "Tap anything to keep it. Your picks stay in this browser.",
    "all": "All",
    "kept": "Kept",
    "shuffle": "Shuffle",
    "empty": "Nothing kept yet. Tap an object to keep it.",
    "items": [
      { "title": "Black henley", "kind": "Wear", "image": "/art/finds/black-henley.webp" },
      { "title": "Black hoodie", "kind": "Wear", "image": "/art/finds/black-hoodie.webp" },
      { "title": "Leather cardholder", "kind": "Carry", "image": "/art/finds/leather-cardholder.webp" },
      { "title": "Fossil bird beanie", "kind": "Wear", "image": "/art/finds/fossil-beanie.webp" },
      { "title": "Striped duvet cover", "kind": "Home", "image": "/art/finds/striped-duvet.webp" },
      { "title": "Black sunglasses", "kind": "Wear", "image": "/art/finds/black-sunglasses.webp" },
      { "title": "Eagle trucker cap", "kind": "Wear", "image": "/art/finds/eagle-cap.webp" },
      { "title": "Two-tone band figures", "kind": "Play", "image": "/art/finds/band-figures.webp" },
      { "title": "Boxy black tee", "kind": "Wear", "image": "/art/finds/black-tee.webp" },
      { "title": "Titanium bottle", "kind": "Carry", "image": "/art/finds/titanium-bottle.webp" },
      { "title": "Trail shoes", "kind": "Wear", "image": "/art/finds/trail-shoes.webp" },
      { "title": "Carbon road bike", "kind": "Play", "image": "/art/finds/road-bike.webp" },
      { "title": "Air purifier", "kind": "Home", "image": "/art/finds/air-purifier.webp" },
      { "title": "Full-frame camera", "kind": "Carry", "image": "/art/finds/camera.webp" },
      { "title": "Boxy white tee", "kind": "Wear", "image": "/art/finds/white-tee.webp" },
      { "title": "Metal ballpoint", "kind": "Desk", "image": "/art/finds/metal-ballpoint.webp" },
      { "title": "Cordless vacuum", "kind": "Home", "image": "/art/finds/cordless-vacuum.webp" },
      { "title": "Zebra zip hoodie", "kind": "Wear", "image": "/art/finds/zebra-hoodie.webp" },
      { "title": "Black work pants", "kind": "Wear", "image": "/art/finds/black-pants.webp" },
      { "title": "Embroidered suede mules", "kind": "Wear", "image": "/art/finds/suede-mules.webp" },
      { "title": "Smiling heel socks", "kind": "Wear", "image": "/art/finds/smiling-socks.webp" },
      { "title": "Galley trolley", "kind": "Home", "image": "/art/finds/galley-trolley.webp" },
      { "title": "Locking carabiner", "kind": "Carry", "image": "/art/finds/carabiner.webp" },
      { "title": "Green card sleeve", "kind": "Carry", "image": "/art/finds/green-card-sleeve.webp" },
      { "title": "Orchid knit sweater", "kind": "Wear", "image": "/art/finds/orchid-sweater.webp" },
      { "title": "Turned chess pieces", "kind": "Play", "image": "/art/finds/chess-pieces.webp" },
      { "title": "Titanium chopsticks", "kind": "Carry", "image": "/art/finds/titanium-chopsticks.webp" },
      { "title": "Titanium spork", "kind": "Carry", "image": "/art/finds/titanium-spork.webp" },
      { "title": "Mini server rack", "kind": "Desk", "image": "/art/finds/mini-rack.webp" },
      { "title": "Washed green hoodie", "kind": "Wear", "image": "/art/finds/green-hoodie.webp" },
      { "title": "Ring-end cutlery", "kind": "Home", "image": "/art/finds/cutlery.webp" },
      { "title": "Melted star bracelet", "kind": "Wear", "image": "/art/finds/star-bracelet.webp" },
      { "title": "Silver running shoes", "kind": "Wear", "image": "/art/finds/running-shoes.webp" },
      { "title": "Smoked glass fridge", "kind": "Home", "image": "/art/finds/glass-fridge.webp" },
      { "title": "Pastel vinyl monster", "kind": "Play", "image": "/art/finds/vinyl-monster.webp" }
    ]
  },
  "colors": {
    "background": "#0a0b0c",
    "text": "#f3f4f2",
    "quiet": "#7d8b9b",
    "ink": "#ff8a1f",
    "ink2": "#ffcf7a"
  },
  "motion": {
    "liquid": true,
    "flow": 1
  },
  "swarm": {
    "on": true,
    "agents": 18,
    "speed": 0.7,
    "trails": 0.36,
    "crest": 0.36
  }
};
