// Every word, link, color and motion setting on the site. Change it here, or open any page with ?edit at the end and use the panel.
window.SITE = {
  "name": "Sacred Holes",
  "menu": [
    { "label": "Home", "url": "/" },
    { "label": "Peek", "url": "/peek/" },
    { "label": "Game", "url": "/game/" },
    { "label": "Finds", "url": "/finds/" },
    { "label": "Lab", "url": "/lab/" }
  ],
  "home": {
    "line1": "Sacred Holes.",
    "line2": "How few do you need?",
    "text": "One object hides under the liquid every day. Open a hole, take a guess, and see if you can beat your friends.",
    "button": "Play today's Peek",
    "buttonUrl": "/peek/",
    "doors": [
      { "title": "Peek", "text": "Today's hidden object", "url": "/peek/", "shows": "peek" },
      { "title": "Game", "text": "A neon street and a burning cathedral", "url": "/game/", "shows": "game" },
      { "title": "Finds", "text": "70 objects worth keeping", "url": "/finds/", "shows": "finds" },
      { "title": "Lab", "text": "A pathology demo, up close", "url": "/lab/", "shows": "dna" }
    ]
  },
  "peek": {
    "line1": "Peek.",
    "line2": "What's under there?",
    "text": "One new object a day. Five holes and two guesses. Fewer holes is better.",
    "today": "Today,",
    "warm": "Practice round",
    "board": "The hidden object. Move with the arrow keys and press Enter to open a hole.",
    "begin": "Tap the liquid to open your first hole.",
    "more": "Know it? Guess. Not sure? Open another hole.",
    "last": "No holes left. Take your guess.",
    "wrong": "Not that one. One guess left.",
    "one": "One hole. Outstanding.",
    "won": "Got it in # holes.",
    "lost": "It was: #.",
    "share": "Share result",
    "practice": "Play a practice round",
    "next": "The next object arrives in #.",
    "ready": "A new object is here. Reload to play.",
    "played": "Played",
    "solved": "Solved",
    "best": "Best",
    "broken": "The photo didn't load. Please reload the page."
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
    },
    "phone": {
      "text": "The game needs a keyboard and a mouse, so open it on a computer.",
      "send": "Send myself the link",
      "other": "Play Peek here instead"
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
    "text": "Tap anything to keep it, then send your picks to a friend.",
    "all": "All",
    "kept": "Kept",
    "shuffle": "Shuffle",
    "empty": "Nothing kept yet. Tap an object to keep it.",
    "items": [
      { "title": "Black henley", "kind": "Wear", "image": "/art/finds/black-henley.webp", "like": "black-hoodie black-tee black-pants" },
      { "title": "Black hoodie", "kind": "Wear", "image": "/art/finds/black-hoodie.webp", "like": "black-henley black-pants black-tee" },
      { "title": "Leather cardholder", "kind": "Carry", "image": "/art/finds/leather-cardholder.webp", "like": "black-sunglasses camera glass-fridge" },
      { "title": "Fossil bird beanie", "kind": "Wear", "image": "/art/finds/fossil-beanie.webp", "like": "eagle-cap black-tee zebra-hoodie" },
      { "title": "Striped duvet cover", "kind": "Home", "image": "/art/finds/striped-duvet.webp", "like": "white-tee air-purifier mini-rack" },
      { "title": "Black sunglasses", "kind": "Wear", "image": "/art/finds/black-sunglasses.webp", "like": "camera leather-cardholder carabiner" },
      { "title": "Eagle trucker cap", "kind": "Wear", "image": "/art/finds/eagle-cap.webp", "like": "suede-mules fossil-beanie leather-cardholder" },
      { "title": "Two-tone band figures", "kind": "Play", "image": "/art/finds/band-figures.webp", "like": "vinyl-monster star-bracelet smiling-socks" },
      { "title": "Boxy black tee", "kind": "Wear", "image": "/art/finds/black-tee.webp", "like": "black-henley black-hoodie black-pants" },
      { "title": "Titanium bottle", "kind": "Carry", "image": "/art/finds/titanium-bottle.webp", "like": "cutlery metal-ballpoint carabiner" },
      { "title": "Trail shoes", "kind": "Wear", "image": "/art/finds/trail-shoes.webp", "like": "running-shoes road-bike camera" },
      { "title": "Carbon road bike", "kind": "Play", "image": "/art/finds/road-bike.webp", "like": "trail-shoes carabiner cordless-vacuum" },
      { "title": "Air purifier", "kind": "Home", "image": "/art/finds/air-purifier.webp", "like": "mini-rack cordless-vacuum metal-ballpoint" },
      { "title": "Full-frame camera", "kind": "Carry", "image": "/art/finds/camera.webp", "like": "glass-fridge galley-trolley trail-shoes" },
      { "title": "Boxy white tee", "kind": "Wear", "image": "/art/finds/white-tee.webp", "like": "striped-duvet air-purifier vinyl-monster" },
      { "title": "Metal ballpoint", "kind": "Desk", "image": "/art/finds/metal-ballpoint.webp", "like": "cutlery carabiner air-purifier" },
      { "title": "Cordless vacuum", "kind": "Home", "image": "/art/finds/cordless-vacuum.webp", "like": "air-purifier metal-ballpoint road-bike" },
      { "title": "Zebra zip hoodie", "kind": "Wear", "image": "/art/finds/zebra-hoodie.webp", "like": "green-hoodie fossil-beanie running-shoes" },
      { "title": "Black work pants", "kind": "Wear", "image": "/art/finds/black-pants.webp", "like": "black-henley black-hoodie galley-trolley" },
      { "title": "Embroidered suede mules", "kind": "Wear", "image": "/art/finds/suede-mules.webp", "like": "eagle-cap leather-cardholder trail-shoes" },
      { "title": "Smiling heel socks", "kind": "Wear", "image": "/art/finds/smiling-socks.webp", "like": "band-figures titanium-spork star-bracelet" },
      { "title": "Galley trolley", "kind": "Home", "image": "/art/finds/galley-trolley.webp", "like": "glass-fridge black-pants camera" },
      { "title": "Locking carabiner", "kind": "Carry", "image": "/art/finds/carabiner.webp", "like": "cutlery running-shoes chess-pieces" },
      { "title": "Green card sleeve", "kind": "Carry", "image": "/art/finds/green-card-sleeve.webp", "like": "green-hoodie smiling-socks orchid-sweater" },
      { "title": "Orchid knit sweater", "kind": "Wear", "image": "/art/finds/orchid-sweater.webp", "like": "titanium-chopsticks vinyl-monster smiling-socks" },
      { "title": "Turned chess pieces", "kind": "Play", "image": "/art/finds/chess-pieces.webp", "like": "carabiner cutlery camera" },
      { "title": "Titanium chopsticks", "kind": "Carry", "image": "/art/finds/titanium-chopsticks.webp", "like": "orchid-sweater titanium-spork metal-ballpoint" },
      { "title": "Titanium spork", "kind": "Carry", "image": "/art/finds/titanium-spork.webp", "like": "smiling-socks band-figures titanium-chopsticks" },
      { "title": "Mini server rack", "kind": "Desk", "image": "/art/finds/mini-rack.webp", "like": "air-purifier glass-fridge running-shoes" },
      { "title": "Washed green hoodie", "kind": "Wear", "image": "/art/finds/green-hoodie.webp", "like": "green-card-sleeve zebra-hoodie orchid-sweater" },
      { "title": "Ring-end cutlery", "kind": "Home", "image": "/art/finds/cutlery.webp", "like": "titanium-bottle carabiner metal-ballpoint" },
      { "title": "Melted star bracelet", "kind": "Wear", "image": "/art/finds/star-bracelet.webp", "like": "band-figures smiling-socks cutlery" },
      { "title": "Silver running shoes", "kind": "Wear", "image": "/art/finds/running-shoes.webp", "like": "trail-shoes mini-rack carabiner" },
      { "title": "Smoked glass fridge", "kind": "Home", "image": "/art/finds/glass-fridge.webp", "like": "galley-trolley camera mini-rack" },
      { "title": "Pastel vinyl monster", "kind": "Play", "image": "/art/finds/vinyl-monster.webp", "like": "orchid-sweater band-figures white-tee" }
    ],
    "share": "Share my picks",
    "shared": "Their picks",
    "posts": {
      "line1": "Seen in the wild.",
      "line2": "Straight from the makers.",
      "text": "These are the shops' own Instagram posts, shown by Instagram.",
      "items": [
        { "title": "Spindle Candle Holder", "url": "https://www.instagram.com/p/DePVBQzA8xq/" },
        { "title": "Best Wine Key", "url": "https://www.instagram.com/p/Ddrg9KQBvd6/" },
        { "title": "Spectra Scissors", "url": "https://www.instagram.com/p/DdHRagrB4OK/" },
        { "title": "Table lamps", "url": "https://www.instagram.com/p/DhGOM7xh-MP/" }
      ]
    },
    "shops": {
      "line1": "Out in the world.",
      "line2": "35 more to chase.",
      "text": "Real objects from real shops. Each one is a plain link, and we earn nothing if you buy.",
      "items": [
        { "title": "Pocket Operator PO-20", "kind": "Play", "url": "https://store.moma.org/products/teenage-engineering-pocket-operator-synthesizer-po-20-arcade" },
        { "title": "Cubebot Micro", "kind": "Play", "url": "https://store.moma.org/products/cubebot-micro-multi-toy" },
        { "title": "Man Ray chess board", "kind": "Play", "url": "https://store.moma.org/products/man-ray-chess-board" },
        { "title": "PrismArt desk object", "kind": "Play", "url": "https://store.moma.org/products/prismart-desktop-object-toy" },
        { "title": "Andromeda Puzzle", "kind": "Play", "url": "https://craighill.co/products/andromeda-puzzle" },
        { "title": "Wavelinks Puzzle", "kind": "Play", "url": "https://craighill.co/products/wavelinks-puzzle" },
        { "title": "Venn Puzzle", "kind": "Play", "url": "https://craighill.co/products/venn-puzzle" },
        { "title": "Kit-Cat Clock", "kind": "Desk", "url": "https://store.moma.org/products/kit-cat-clock-large" },
        { "title": "Lexon Flip alarm clock", "kind": "Desk", "url": "https://store.moma.org/products/lexon-flip-rechargeable-alarm-clock-blue" },
        { "title": "Flipping Out text clock", "kind": "Desk", "url": "https://store.moma.org/products/cloudnola-flipping-out-text-clock-red" },
        { "title": "Dial-a-Date calendar", "kind": "Desk", "url": "https://store.moma.org/products/dial-a-date-perpetual-calendar" },
        { "title": "Spectra Scissors", "kind": "Desk", "url": "https://craighill.co/products/spectra-scissors" },
        { "title": "Desk Knife", "kind": "Desk", "url": "https://craighill.co/products/desk-knife" },
        { "title": "Metrolog Ruler", "kind": "Desk", "url": "https://craighill.co/products/metrolog-ruler" },
        { "title": "Kepler Pen", "kind": "Desk", "url": "https://craighill.co/products/kepler-pen" },
        { "title": "OB-4 speaker and radio", "kind": "Home", "url": "https://store.moma.org/products/teenage-engineering-ob-4-portable-bluetooth-speaker-fm-radio-white" },
        { "title": "Transparent glass speaker", "kind": "Home", "url": "https://store.moma.org/products/transparent-glass-speaker" },
        { "title": "Michael Graves kettle", "kind": "Home", "url": "https://store.moma.org/products/alessi-michael-graves-9093-kettle-yellow" },
        { "title": "Panthella 160 lamp", "kind": "Home", "url": "https://store.moma.org/products/panthella-160-portable-table-lamp-black" },
        { "title": "Torchin paper lamp", "kind": "Home", "url": "https://store.moma.org/products/torchin-portable-paper-lamp-vertical" },
        { "title": "Toyo tool box", "kind": "Home", "url": "https://store.moma.org/products/toyo-st-350-tool-box-gold" },
        { "title": "Best Wine Key", "kind": "Home", "url": "https://craighill.co/products/best-wine-key" },
        { "title": "Spindle Candle Holder", "kind": "Home", "url": "https://craighill.co/products/spindle-candle-holder" },
        { "title": "Holo V2 camera", "kind": "Carry", "url": "https://store.moma.org/products/transparent-digital-v2-camera-transparent-purple" },
        { "title": "Kodak Charmera", "kind": "Carry", "url": "https://store.moma.org/products/kodak-charmera-keychain-digital-camera-blind-box" },
        { "title": "HAY Regn umbrella", "kind": "Carry", "url": "https://store.moma.org/products/hay-regn-umbrella-grey" },
        { "title": "Temple Flashlight", "kind": "Carry", "url": "https://craighill.co/products/temple-flashlight" },
        { "title": "Swingtop Lighter", "kind": "Carry", "url": "https://craighill.co/products/swingtop-lighter" },
        { "title": "Rook Knife", "kind": "Carry", "url": "https://craighill.co/products/rook-knife" },
        { "title": "Coachwhip Carabiner", "kind": "Carry", "url": "https://craighill.co/products/coachwhip-carabiner" },
        { "title": "Ripple Opener", "kind": "Carry", "url": "https://craighill.co/products/ripple-opener" },
        { "title": "Summit Card Case", "kind": "Carry", "url": "https://craighill.co/products/summit-card-case" },
        { "title": "Casio metal ring watch", "kind": "Wear", "url": "https://store.moma.org/products/casio-metal-ring-watch-gold" },
        { "title": "Pixelated Tetris watch", "kind": "Wear", "url": "https://store.moma.org/products/pixelated-tetris-watch" },
        { "title": "Max Bill automatic watch", "kind": "Wear", "url": "https://store.moma.org/products/automatic-max-bill-watch-white-brown" }
      ]
    }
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
