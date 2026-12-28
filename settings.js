// Everything on the front page, and the menu on every page. Change it here, or open sacredholes.com/?edit and use the panel.
window.SITE = {
  "name": "Sacred Holes Pathology",
  "menu": [
    {
      "label": "Home",
      "url": "/"
    },
    {
      "label": "Services",
      "url": "/#services"
    },
    {
      "label": "Samples",
      "url": "/#reviews"
    },
    {
      "label": "Process",
      "url": "/#process"
    },
    {
      "label": "Contact",
      "url": "/#contact"
    }
  ],
  "links": [
    {
      "label": "See how it works",
      "url": "#process",
      "main": true
    },
    {
      "label": "What we review",
      "url": "#reviews",
      "main": false
    }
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
      {
        "label": "State",
        "value": "TN"
      },
      {
        "label": "Specialty",
        "value": "General"
      },
      {
        "label": "Steps",
        "value": "05"
      },
      {
        "label": "Status",
        "value": "Demo"
      }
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
        {
          "label": "Sacred Holes, the game",
          "url": "/game/"
        },
        {
          "label": "Daniel Fekadu on GitHub",
          "url": "https://github.com/daniel38016"
        }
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
  "swarm": {
    "on": true,
    "agents": 30,
    "speed": 0.7,
    "trails": 0.6,
    "crest": 0.6
  }
};
