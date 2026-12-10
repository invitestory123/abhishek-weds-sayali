const SASWAD_VENUE_NAME = "Vrundavan Palace and Lawns";
const SASWAD_VENUE_SHORT = "Vrundavan Palace and Lawns, Saswad, Pune";
const SASWAD_VENUE_ADDRESS = "Ghota Mala, Khalad, Saswad, Pune, Maharashtra 412301, India";
const SASWAD_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Vrundavan+Palace+and+Lawns%2C+Ghota+Mala%2C+Khalad%2C+Saswad%2C+Pune%2C+Maharashtra+412301";

const NASHIK_VENUE_NAME = "Kuber Lawns and Banquet Hall";
const NASHIK_VENUE_SHORT = "Kuber Lawns and Banquet Hall, Old Cidco, New Nashik";
const NASHIK_VENUE_ADDRESS =
  "Survey No. 969, Gayatri Nagar, near Sapna Theater, Old Cidco, New Nashik, Maharashtra 422009";
const NASHIK_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Kuber+Lawns+and+Banquet+Hall%2C+Survey+No+969%2C+Gayatri+Nagar%2C+Old+Cidco%2C+New+Nashik%2C+Maharashtra+422009";

export const weddingConfig = {
  meta: {
    templateName: "Gulistan",
    slug: "abhishek-weds-sayali",
    language: "en",
    passwordProtected: false
  },
  couple: {
    brideName: "Sayali Prashant Kamble",
    brideParents: "Daughter of Prashant Kamble & Ashwini Kamble",
    groomName: "Abhishek Anil Jantre",
    groomParents: "Son of Anil Jantre & Anita Jantre",
    closingNames: "Sayali & Abhishek",
    monogram: "S · A"
  },
  copy: {
    heroKicker: "Together with their families",
    heroInvitationLineOne: "",
    heroInvitationLineTwo:
      "request the honour of your presence as they begin their forever in laughter and love",
    heroClosingLine: "",
    bismillah: "",
    verseText: "“Love is composed of a single soul inhabiting two bodies.”",
    verseReference: "Aristotle",
    dateIntro: "A beautiful day is waiting",
    datePrompt: "Scratch to reveal",
    dateRevealed: "Save our date",
    galleryKicker: "Collected moments",
    galleryTitle: "A glimpse of our journey",
    countdownKicker: "Until we say I do",
    countdownTitle: "Counting down to forever",
    timelineKicker: "The wedding day · Jan 29, 2027",
    timelineTitle: "A celebration in bloom",
    venueKicker: "Join us for the wedding festivities",
    venueTitle: "Where we will celebrate",
    dressCodeKicker: "Dressed for the occasion",
    dressCodeTitle: "The dress code",
    preWeddingKicker: "The festivities",
    preWeddingTitle: "Days filled with joy",
    giftsTitle: "Your presence is our present",
    giftsBody:
      "Your love, blessings, and good wishes are the greatest gifts we could ever ask for. Your presence alone is a treasure.",
    rsvpKicker: "Kindly reply",
    rsvpTitle: "Will you celebrate with us?",
    rsvpSubtitle: "Please confirm your presence via WhatsApp (+91-7350509029) by January 15, 2027.",
    closingKicker: "And so the journey begins",
    closingTitle: "We can't wait to celebrate with you",
    closingBody:
      "Thank you for being part of our story. We look forward to days filled with happy tears, warm embraces, and memories we will treasure forever."
  },
  wedding: {
    isoDateTime: "2027-01-29T18:30:00+05:30",
    timezone: "Asia/Kolkata",
    displayDate: "January 29, 2027",
    day: "Friday",
    time: "6:30 PM",
    endIsoDateTime: "2027-01-29T22:00:00+05:30"
  },
  media: {
    introVideo: "./assets/video/opening-v3.mp4",
    introPoster: "./assets/images/opening-poster-v3.webp",
    backgroundMusic: "./assets/audio/music.mp3",
    gallery: [
      {
        src: "./assets/gallery/couple-01.jpg",
        alt: "Sayali and Abhishek smiling together in a sunlit garden"
      }
    ]
  },
  experience: {
    introEnabled: true,
    namesAppearAtSeconds: 3.8,
    unlockScrollOnTap: true,
    musicButtonVisibleFromStart: true
  },
  galleryOptions: {
    autoplay: true,
    intervalMs: 4200,
    pauseAfterInteractionMs: 5000
  },
  venue: {
    name: SASWAD_VENUE_NAME,
    address: SASWAD_VENUE_ADDRESS,
    mapsUrl: SASWAD_MAPS_URL,
    note: "Engagement, Haldi, Sangeet, Vidhi, Vidhi Lunch & Varmala will be held at Vrundavan Palace and Lawns, Saswad, Pune.\nReception on January 31, 2027 will be held at Kuber Lawns and Banquet Hall, New Nashik."
  },
  dressCode: {
    title: "Festive Traditional",
    description:
      "Traditional Indian or festive attire is warmly encouraged. Sarees, Lehengas, Anarkalis, Kurtas, Sherwanis, and formal suits are all welcome as we celebrate together.",
    palette: ["#7d927a", "#d7aaa7", "#f2dfd0", "#c9b17e", "#657062"]
  },
  preWeddingEvents: [
    {
      title: "Engagement",
      start: "2027-01-28T15:00:00+05:30",
      end: "2027-01-28T17:00:00+05:30",
      date: "January 28, 2027",
      time: "3:00 PM",
      venue: SASWAD_VENUE_SHORT,
      mapsUrl: SASWAD_MAPS_URL,
      note: "Exchanging rings and blessings as our families come together."
    },
    {
      title: "Haldi",
      start: "2027-01-28T17:00:00+05:30",
      end: "2027-01-28T19:00:00+05:30",
      date: "January 28, 2027",
      time: "5:00 PM",
      venue: SASWAD_VENUE_SHORT,
      mapsUrl: SASWAD_MAPS_URL,
      note: "An afternoon of turmeric, marigolds, laughter, and warm blessings."
    },
    {
      title: "Sangeet",
      start: "2027-01-28T19:00:00+05:30",
      end: "2027-01-28T22:30:00+05:30",
      date: "January 28, 2027",
      time: "7:00 PM onwards",
      venue: SASWAD_VENUE_SHORT,
      mapsUrl: SASWAD_MAPS_URL,
      note: "An evening of music, dance, and joyful celebration under the stars."
    },
    {
      title: "Vidhi",
      start: "2027-01-29T10:00:00+05:30",
      end: "2027-01-29T12:30:00+05:30",
      date: "January 29, 2027",
      time: "10:00 AM",
      venue: SASWAD_VENUE_SHORT,
      mapsUrl: SASWAD_MAPS_URL,
      note: "Sacred morning wedding rituals with family and elders."
    },
    {
      title: "Vidhi Lunch",
      start: "2027-01-29T12:30:00+05:30",
      end: "2027-01-29T15:00:00+05:30",
      date: "January 29, 2027",
      time: "12:30 PM onwards",
      venue: SASWAD_VENUE_SHORT,
      mapsUrl: SASWAD_MAPS_URL,
      note: "A traditional festive feast shared with family and loved ones."
    },
    {
      title: "Varmala",
      start: "2027-01-29T18:30:00+05:30",
      end: "2027-01-29T22:00:00+05:30",
      date: "January 29, 2027",
      time: "6:30 PM",
      venue: SASWAD_VENUE_SHORT,
      mapsUrl: SASWAD_MAPS_URL,
      note: "The exchange of floral garlands as Sayali and Abhishek begin their forever."
    },
    {
      title: "Reception",
      start: "2027-01-31T18:00:00+05:30",
      end: "2027-01-31T22:30:00+05:30",
      date: "January 31, 2027",
      time: "6:00 PM onwards",
      venue: `${NASHIK_VENUE_NAME} · ${NASHIK_VENUE_ADDRESS}`,
      mapsUrl: NASHIK_MAPS_URL,
      note: "A grand evening reception in New Nashik celebrating the newlyweds."
    }
  ],
  program: [
    {
      time: "10:00 AM · Jan 29",
      title: "Vidhi",
      detail: "Sacred morning rituals at Vrundavan Palace and Lawns, Saswad"
    },
    {
      time: "12:30 PM · Jan 29",
      title: "Vidhi Lunch",
      detail: "Traditional wedding feast onwards with family & friends"
    },
    {
      time: "6:30 PM · Jan 29",
      title: "Varmala",
      detail: "Exchange of garlands & celebrations under evening lights"
    },
    {
      time: "6:00 PM · Jan 31",
      title: "Reception · New Nashik",
      detail: "Evening celebration at Kuber Lawns and Banquet Hall, Old Cidco"
    }
  ],
  rsvp: {
    deadlineIso: "2027-01-15T23:59:59+05:30",
    whatsappNumber: "917350509029",
    whatsappDisplay: "+91-7350509029",
    endpoint: "",
    previewStorageKey: "abhishek-sayali-rsvps",
    mealOptions: ["Vegetarian", "No preference"]
  },
  sections: {
    welcome: true,
    scratchReveal: true,
    gallery: true,
    countdown: true,
    timeline: true,
    venue: true,
    dressCode: true,
    preWeddingEvents: true,
    gifts: true,
    rsvp: true,
    closing: true
  },
  theme: {
    name: "Gulistan",
    colors: {
      sage: "#7d927a",
      sageDeep: "#435a48",
      cream: "#fbf7ef",
      paper: "#f3eadf",
      blush: "#d7aaa7",
      rose: "#b7777f",
      champagne: "#c9b17e",
      ink: "#344138",
      muted: "#737b72"
    },
    fonts: {
      names: "\"Parisienne\", \"Brush Script MT\", cursive",
      display: "\"Cormorant Garamond\", Georgia, serif",
      body: "\"Manrope\", Arial, sans-serif"
    },
    revealEffect: "soft-petals"
  }
};
