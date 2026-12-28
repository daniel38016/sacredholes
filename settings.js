// Everything on the front page and page two, and the menu. Change it here, or open sacredholes.com/?edit and use the panel.
window.SITE = {
  "name": "Sacred Holes Pathology",
  "menu": [
    { "label": "Home", "url": "/" },
    { "label": "Services", "url": "/#services" },
    { "label": "Samples", "url": "/#reviews" },
    { "label": "Process", "url": "/#process" },
    { "label": "Goods", "url": "/game/" },
    { "label": "Contact", "url": "/#contact" }
  ],
  "links": [
    { "label": "See how it works", "url": "#process", "main": true },
    { "label": "What we review", "url": "#reviews", "main": false }
  ],
  "front": {
    "notice": "Demo site. No clinician is on staff and no cases are accepted. In an emergency, call 911.",
    "hero": {
      "eyebrow": "General pathology · Tennessee · Demo",
      "line1": "A closer look.",
      "line2": "Clear answers.",
      "text": "A demo of an online pathology consult: a second review of slides and lab results, explained in words you can use with your own doctor."
    },
    "stats": [
      { "label": "State", "value": "TN" },
      { "label": "Specialty", "value": "General" },
      { "label": "Steps", "value": "05" },
      { "label": "Status", "value": "Demo" }
    ],
    "services": {
      "eyebrow": "Services",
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
    "reviews": {
      "eyebrow": "What we review",
      "line1": "The answer is often",
      "line2": "in the details.",
      "text": "Three kinds of material a general pathology consult can cover.",
      "items": [
        {
          "kind": "Sample",
          "status": "Example",
          "label": "Anatomic pathology",
          "title": "Tissue",
          "text": "Biopsies and surgical samples are cut thin, stained and read under a microscope. A second review can confirm a diagnosis or raise a new question.",
          "tags": [
            "Biopsy",
            "Slides",
            "Report"
          ],
          "link": "See the process",
          "url": "#process",
          "image": "art/vessels.webp",
          "alt": "A golden blood vessel branching across the retina, with cell nuclei in blue",
          "credit": "Blood vessels in the retina. Freya Mowat, Wellcome Collection, CC BY 4.0, cropped",
          "creditUrl": "https://wellcomecollection.org/works/gu65r7ue"
        },
        {
          "kind": "Sample",
          "status": "Example",
          "label": "Clinical pathology",
          "title": "Blood",
          "text": "The number, size and shape of blood cells can point to anemia, infection and other conditions that need follow-up.",
          "tags": [
            "Blood count",
            "Smear",
            "Chemistry"
          ],
          "link": "See the process",
          "url": "#process",
          "image": "art/blood-cells.webp",
          "alt": "Red blood cells under an electron microscope",
          "credit": "Red blood cells. David Gregory and Debbie Marshall, Wellcome Collection, CC BY 4.0, cropped",
          "creditUrl": "https://wellcomecollection.org/works/tray5aca"
        },
        {
          "kind": "Sample",
          "status": "Example",
          "label": "Molecular pathology",
          "title": "Molecules",
          "text": "Changes in DNA and proteins can help name a disease and guide which treatments a care team considers.",
          "tags": [
            "DNA",
            "Proteins",
            "Markers"
          ],
          "link": "See the process",
          "url": "#process",
          "image": "art/crystals.webp",
          "alt": "Star-shaped crystals of a DNA repair protein in a drop of liquid, lit in rainbow colors",
          "credit": "DNA repair protein crystals. Bernard O'Hara and Renos Savva, Wellcome Collection, CC BY 4.0, cropped",
          "creditUrl": "https://wellcomecollection.org/works/qnzdtcyy"
        }
      ]
    },
    "process": {
      "eyebrow": "Process",
      "line1": "Five steps,",
      "line2": "start to finish.",
      "text": "How a consult would work once the service is open. The written report is meant to be shared with the doctor who treats you.",
      "items": [
        {
          "title": "Ask",
          "text": "Say what you want answered"
        },
        {
          "title": "Consent",
          "text": "Agree to telehealth and privacy terms"
        },
        {
          "title": "Send",
          "text": "Share reports and slides securely"
        },
        {
          "title": "Review",
          "text": "A licensed pathologist studies them"
        },
        {
          "title": "Report",
          "text": "Get written findings and next questions"
        }
      ]
    },
    "contact": {
      "eyebrow": "Contact",
      "line1": "Have a result",
      "line2": "to talk through?",
      "text": "Consults are not open. A secure booking link will go here when they are. Until then, please talk to your own doctor, and do not send health information.",
      "button": "Booking is closed in this demo",
      "buttonUrl": "",
      "link": "View the project on GitHub",
      "url": "https://github.com/daniel38016/sacredholes"
    },
    "footer": {
      "text": "A demo of a general pathology consult service in Tennessee. It is not medical advice and creates no doctor-patient relationship.",
      "note": "In an emergency, call 911.",
      "links": [
        { "label": "Sacred Holes, the game", "url": "/game/" },
        { "label": "A list of goods", "url": "/game/#goods" },
        { "label": "Daniel Fekadu on GitHub", "url": "https://github.com/daniel38016" }
      ]
    }
  },
  "page2": {
    "game": {
      "eyebrow": "Browser game",
      "line1": "Sacred Holes.",
      "line2": "Drive the city.",
      "text": "A 3D open-city driving game by Daniel Fekadu. It runs in your browser, with nothing to install. Best on a computer with a keyboard and mouse.",
      "play": "Play Sacred Holes",
      "playUrl": "https://daniel38016.github.io/sacred-holes/",
      "link": "See the project on GitHub",
      "url": "https://github.com/daniel38016/sacred-holes",
      "image": "/hero.jpg",
      "alt": "A red sports car parked outside a shop in the game's city"
    },
    "goods": {
      "eyebrow": "Goods",
      "line1": "A list of",
      "line2": "goods.",
      "text": "Things to wear, carry, use at home and play with. Each one links to where it is sold.",
      "link": "Where to get it",
      "paid": "Paid link",
      "items": [
        { "title": "Chevron Henley Thermal", "maker": "Cherry LA", "price": "$128.00", "kind": "Wear", "url": "https://cherryla.com/products/chevron-henley-thermal-vintage-black", "paid": false, "drawing": "henley", "color": "#b9c6d6" },
        { "title": "Essential Popover 2.0 Hoodie", "maker": "Abercrombie & Fitch", "price": "$60.00", "kind": "Wear", "url": "https://go.shopmy.us/p-124319037", "paid": true, "drawing": "hoodie", "color": "#5b9dff" },
        { "title": "André Cardholder", "maker": "A.P.C.", "price": "$145.00", "kind": "Carry", "url": "https://www.apc-us.com/products/andre-cardholder-pxawv-h63028?variant=19472303390776", "paid": false, "drawing": "card", "color": "#b9c6d6" },
        { "title": "Bird Head Toque", "maker": "Arc'teryx", "price": "$60.00", "kind": "Wear", "url": "https://go.shopmy.us/p-124201446", "paid": true, "drawing": "beanie", "color": "#4fd08a" },
        { "title": "Percale Duvet Cover Skagen Stripes", "maker": "Tekla", "price": "$245.00", "kind": "Home", "url": "https://go.shopmy.us/p-124107791", "paid": true, "drawing": "bed", "color": "#5b9dff" },
        { "title": "Ascent Sunglasses", "maker": "Akila", "price": "$160.00", "kind": "Wear", "url": "https://go.shopmy.us/p-124083969", "paid": true, "drawing": "glasses", "color": "#ffb84d" },
        { "title": "American Trucker", "maker": "Cherry LA", "price": "$88.00", "kind": "Wear", "url": "https://go.shopmy.us/p-123994064", "paid": true, "drawing": "cap", "color": "#d99a6c" },
        { "title": "Gorillaz 2-Tone Edition", "maker": "Kidrobot", "price": "Sold out", "kind": "Play", "url": "", "paid": false, "drawing": "figures", "color": "#ff6b5e" },
        { "title": "Chain-Peeker Mid-Weight Tee", "maker": "Akimbo Club", "price": "$40.00", "kind": "Wear", "url": "https://akimbo.us/products/chain-peeker-mid-weight-tee-black", "paid": false, "drawing": "tee", "color": "#b9c6d6" },
        { "title": "Titanium Aurora Bottle", "maker": "Snow Peak", "price": "$99.95", "kind": "Carry", "url": "https://www.snowpeak.com/products/ti-aurora-bottle?variant=39374445674540", "paid": false, "drawing": "bottle", "color": "#d9b8a0" },
        { "title": "XT-6 GORE-TEX", "maker": "Salomon", "price": "$200.00", "kind": "Wear", "url": "https://go.shopmy.us/p-123901442", "paid": true, "drawing": "shoe", "color": "#5b9dff" },
        { "title": "Synapse Carbon 5", "maker": "Cannondale", "price": "$3,199.00", "kind": "Play", "url": "https://go.shopmy.us/p-123900911", "paid": true, "drawing": "bike", "color": "#4fd08a" },
        { "title": "Purifier Cool PC1", "maker": "Dyson", "price": "$549.99", "kind": "Home", "url": "https://go.shopmy.us/p-123833771", "paid": true, "drawing": "fan", "color": "#b9c6d6" },
        { "title": "ZV-E1", "maker": "Sony", "price": "$2,499.99", "kind": "Carry", "url": "https://go.shopmy.us/p-123887673", "paid": true, "drawing": "camera", "color": "#b18cff" },
        { "title": "Chain-Peeker Mid-Weight Tee", "maker": "Akimbo Club", "price": "$50.00", "kind": "Wear", "url": "https://akimbo.us/products/chain-peeker-mid-weight-tee-white", "paid": false, "drawing": "tee", "color": "#f3f4f2" },
        { "title": "600 Ballpoint Pen", "maker": "rOtring", "price": "See Amazon", "kind": "Desk", "url": "https://www.amazon.com/ROTRING-600-Ballpoint-Pen-Silver/dp/B077GQZTM2?th=1&linkCode=ll2&tag=brianawade03-20&linkId=6d6854eb7abdb688f056092b61be5e4a&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl", "paid": true, "drawing": "pen", "color": "#ff6b5e" },
        { "title": "V15 Detect", "maker": "Dyson", "price": "$849.99", "kind": "Home", "url": "https://go.shopmy.us/p-123836618", "paid": true, "drawing": "vacuum", "color": "#ffb84d" },
        { "title": "Jumbo SB Hoodie Quagga", "maker": "visvim", "price": "$910.00", "kind": "Wear", "url": "https://go.shopmy.us/p-123809921", "paid": true, "drawing": "hoodie", "color": "#4fd08a" },
        { "title": "Cronin Cotton Pants", "maker": "Arc'teryx", "price": "See Amazon", "kind": "Wear", "url": "https://www.amazon.com/Arcteryx-Standard-Cronin-Cotton-Pants/dp/B0CQ3YXHMX?th=1&psc=1&linkCode=ll2&tag=brianawade03-20&linkId=dcea7c6cb3ce37958920b4fadab0aa91&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl", "paid": true, "drawing": "trousers", "color": "#b9c6d6" },
        { "title": "Embroidered Suede Mules", "maker": "Etro x Birkenstock", "price": "$690.00", "kind": "Wear", "url": "https://go.shopmy.us/p-123797803", "paid": true, "drawing": "mules", "color": "#d99a6c" },
        { "title": "Ivy Rainbowy Happy Heel Socks", "maker": "Kapital", "price": "$45.00", "kind": "Wear", "url": "https://www.mrporter.com/en-us/mens/product/kapital/accessories/patterned-socks/ivy-rainbowy-happy-heel-cotton-and-hemp-blend-socks/46376663163042664", "paid": false, "drawing": "socks", "color": "#5b9dff" },
        { "title": "Phantom Galaxy Trolley", "maker": "Concord", "price": "$1,875.00", "kind": "Home", "url": "https://concord.supply/products/concord-phantom-galaxy-trolley", "paid": false, "drawing": "trolley", "color": "#b18cff" },
        { "title": "Sender Twistlock Carabiner", "maker": "Mammut", "price": "$26.95", "kind": "Carry", "url": "https://www.mammut.com/us/en/products/2040-02540-1602/sender-twistlock-carabiner", "paid": false, "drawing": "carabiner", "color": "#b9c6d6" },
        { "title": "Magnetic Card Holder", "maker": "Louis Vuitton", "price": "$445.00", "kind": "Carry", "url": "https://us.louisvuitton.com/eng-us/products/porte-cartes-magnet-taigarama-nvprod7280011v/M27658", "paid": false, "drawing": "card", "color": "#4fd08a" },
        { "title": "Sequoia Knit Sweater", "maker": "RC Outdoor Supply", "price": "$164.00", "kind": "Wear", "url": "https://rcoutdoorsupply.com/products/sequoia-knit-sweater-ck-1", "paid": false, "drawing": "sweater", "color": "#ff7fc8" },
        { "title": "Stanton Series 01 Chess Pieces", "maker": "Nymzo", "price": "$145.00", "kind": "Play", "url": "https://nymzo.world/products/stanton-series-01-pieces?variant=51755109122359", "paid": false, "drawing": "chess", "color": "#b9c6d6" },
        { "title": "Titanium Chopsticks", "maker": "Snow Peak", "price": "$29.95", "kind": "Carry", "url": "https://go.shopmy.us/p-123800305", "paid": true, "drawing": "chopsticks", "color": "#b18cff" },
        { "title": "Titanium Spork", "maker": "Snow Peak", "price": "$9.95", "kind": "Carry", "url": "https://go.shopmy.us/p-123800148", "paid": true, "drawing": "spork", "color": "#5b9dff" },
        { "title": "Toolless Mini Rack", "maker": "Ubiquiti", "price": "$199.00", "kind": "Desk", "url": "https://store.ui.com/us/en/category/accessories-rack-mount/products/toolless-mini-rack", "paid": false, "drawing": "rack", "color": "#b9c6d6" },
        { "title": "Jumbo SB Hoodie", "maker": "visvim", "price": "$820.00", "kind": "Wear", "url": "https://shop.visvim.com/0122205010011", "paid": false, "drawing": "hoodie", "color": "#4fd08a" },
        { "title": "Conversational Objects Cutlery Set", "maker": "Virgil Abloh for Alessi", "price": "$95.00", "kind": "Home", "url": "https://us.alessi.com/products/conversational-objects-cutlery-set", "paid": false, "drawing": "cutlery", "color": "#b9c6d6" },
        { "title": "Melted Stars Bracelet", "maker": "Twojeys", "price": "$110.00", "kind": "Wear", "url": "https://twojeys.com/products/melted-stars-bracelet-new?variant=51530347381063", "paid": false, "drawing": "bracelet", "color": "#ff6b5e" },
        { "title": "ProGrid Guide 7 Grey Silver", "maker": "Saucony", "price": "$135.00", "kind": "Wear", "url": "https://www.saucony.com/en/progrid-guide-7/60339U.html?dwvar_60339U_color=S70936-12", "paid": false, "drawing": "shoe", "color": "#b9c6d6" },
        { "title": "The Classic Fridge", "maker": "Rocco", "price": "$1,695.00", "kind": "Home", "url": "https://go.shopmy.us/p-123761743", "paid": true, "drawing": "fridge", "color": "#b9c6d6" },
        { "title": "Godzilla 1964 Sofubi", "maker": "Brain Dead", "price": "See eBay", "kind": "Play", "url": "https://www.ebay.com/itm/206756773187?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339255321&toolid=80005&mkevt=1&amdata=enc%3AAQALAAAAoCHNgUiiE%2FjQhlDTaMiAde9Kmd%2B8a2VmzdOlWYwqoZVgGWpaPT8zLdhKQaZ%2B%2FJVrZr%2FUn2QlwqJNrBfhL6ob13tJVmuEB61r5jlLrdOdPXVv%2BCYIEQ%2F2%2BydeEcZCeixTeNNYwUGek986d5RtjIQjo%2FNbbST1GzKoHSzyf0Rg%2FwDGzkJzfXi4WjDIGCKOWEJOb1raRy%2FOiUNIQOmG9N2JpJU%3D", "paid": true, "drawing": "monster", "color": "#ff7fc8" }
      ]
    },
    "source": {
      "eyebrow": "Source",
      "line1": "Picked by",
      "line2": "A List of Goods.",
      "text": "The selection and links come from A List of Goods by WA–DE. Paid links earn money for that site, not this one. Prices were copied on December 28, 2026 and may have changed.",
      "button": "Visit A List of Goods",
      "buttonUrl": "https://alistofgoods.com/",
      "link": "WA–DE",
      "url": "https://www.wa-de.org/"
    },
    "footer": {
      "text": "Page two: a driving game, and a list of goods.",
      "note": "Product names belong to their makers."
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
