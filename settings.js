// Everything on the front page, and the menu on every page. Change it here, or open sacredholes.com/?edit and use the panel.
window.SITE = {
  "name": "Daniel Fekadu",
  "menu": [
    { "label": "Home", "url": "/" },
    { "label": "Hunts", "url": "/#hunts" },
    { "label": "Oath", "url": "/#oath" },
    { "label": "Sacred Holes", "url": "/game/" },
    { "label": "GitHub", "url": "https://github.com/daniel38016" }
  ],
  "links": [
    { "label": "Enter the fog gate", "url": "game/", "main": true },
    { "label": "Join the pack", "url": "#contact", "main": false }
  ],
  "front": {
    "hero": {
      "eyebrow": "Order of the Tarnished · Est. full moon",
      "line1": "Hunt by moon.",
      "line2": "Rest at grace.",
      "text": "A pack of half-wolves and Tarnished crossing the Lands Between after dark. We follow the guidance of grace, and bite whatever is guarding the door."
    },
    "stats": [
      { "label": "Great Runes", "value": "07" },
      { "label": "Full moons", "value": "13" },
      { "label": "Flasks left", "value": "01" },
      { "label": "Silver bullets", "value": "00" }
    ],
    "arts": {
      "eyebrow": "Arts of the night",
      "line1": "Three ways to",
      "line2": "survive until dawn.",
      "text": "Every Tarnished picks a build. Every werewolf has one picked for them.",
      "items": [
        { "figure": "pulse", "title": "Claw and greatsword", "text": "Two-handed, unhurried, and very hard to argue with once the swing has started." },
        { "figure": "dna", "title": "Moonlit sorcery", "text": "Cold light from the academy at Raya Lucaria, best cast from a sensible distance." },
        { "figure": "cell", "title": "Flask and fur", "text": "Crimson for the wounds, cerulean for the spells, and a thick coat for everything else." }
      ]
    },
    "hunts": {
      "eyebrow": "Hunts and open wounds",
      "line1": "Legends live in",
      "line2": "what we outran.",
      "text": "Three entries from the hunting ledger. Each one was still breathing the last time anybody checked.",
      "items": [
        {
          "kind": "Ally", "status": "Howling", "label": "Mistwood ruins", "title": "Blaidd",
          "text": "A half-wolf with a royal greatsword and a single loyalty. Snap your fingers under the ruins and he may come down to talk.",
          "tags": ["Greatsword", "Frost", "Loyal"],
          "link": "Answer the howl", "url": "#contact", "image": "art/crystals.webp",
          "alt": "Star-shaped crystals of a DNA repair protein in a drop of liquid, lit in rainbow colors",
          "credit": "DNA repair protein crystals. Bernard O'Hara and Renos Savva, Wellcome Collection, CC BY 4.0, cropped", "creditUrl": "https://wellcomecollection.org/works/qnzdtcyy"
        },
        {
          "kind": "Curse", "status": "Full moon", "label": "Old forest folklore", "title": "Loup-Garou",
          "text": "By day, a neighbor. By night, the reason the village bars its doors. Weak to silver and fond of fog.",
          "tags": ["Claws", "Moonlight", "Silver"],
          "link": "Bar the doors", "url": "#contact", "image": "art/blood-cells.webp",
          "alt": "Red blood cells under an electron microscope",
          "credit": "Red blood cells. David Gregory and Debbie Marshall, Wellcome Collection, CC BY 4.0, cropped", "creditUrl": "https://wellcomecollection.org/works/tray5aca"
        },
        {
          "kind": "Landmark", "status": "Burning", "label": "Leyndell, royal capital", "title": "The Erdtree",
          "text": "A golden tree you can see from everywhere and enter from almost nowhere. The way in is sealed with thorns.",
          "tags": ["Holy", "Golden", "Thorns"],
          "link": "Touch grace", "url": "#contact", "image": "art/vessels.webp",
          "alt": "A golden blood vessel branching across the retina, with cell nuclei in blue",
          "credit": "Blood vessels in the retina. Freya Mowat, Wellcome Collection, CC BY 4.0, cropped", "creditUrl": "https://wellcomecollection.org/works/gu65r7ue"
        }
      ]
    },
    "oath": {
      "eyebrow": "The pack oath",
      "line1": "We raise wolves,",
      "line2": "not just weapons.",
      "text": "An evening with the pack, from the last light to the first.",
      "items": [
        { "title": "Dusk", "text": "Light the site of grace" },
        { "title": "Moonrise", "text": "Lose the human shape" },
        { "title": "Midnight", "text": "Walk through the fog" },
        { "title": "Witching hour", "text": "Fell the demigod" },
        { "title": "Dawn", "text": "Find your clothes" }
      ]
    },
    "contact": {
      "eyebrow": "Summoning sign",
      "line1": "Have a foul beast",
      "line2": "to put down?",
      "text": "Tell the pack about the curse, the castle, or the next unreasonable boss worth dying to.",
      "email": "howl@example.com",
      "link": "Follow on GitHub",
      "url": "https://github.com/daniel38016"
    },
    "footer": {
      "text": "An independent order for moonlit hunts, lost runes and Tarnished of no renown.",
      "note": "Rise, Tarnished. The moon is up."
    }
  },
  "colors": {
    "background": "#0a0b0c",
    "text": "#f3f4f2",
    "quiet": "#7d8b9b",
    "ink": "#ff8a1f",
    "ink2": "#ffcf7a"
  },
  "swarm": {
    "on": true,
    "agents": 30,
    "speed": 0.7,
    "trails": 0.6,
    "crest": 0.6
  }
};
