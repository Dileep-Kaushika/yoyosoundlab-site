export const STUDIO = {
  name: "YOYO Visual & Sound Lab",
  email: "dileepkaushika@gmail.com",
  bookingWhatsApp: "94724669806", // 072 466 9806
  phones: [
    { label: "072 466 9806", wa: "94724669806", tel: "+94724669806" },
    { label: "076 348 5566", wa: "94763485566", tel: "+94763485566" },
  ],
  address: "257/E Pattiwila – Makola Rd, Gonawala 11630, Sri Lanka",
  mapLink: "https://maps.app.goo.gl/e1gn35ZZZJ3uEVaw9",
  reviewsLink:
    "https://www.google.com/maps/place/YOYO+VISUAL+%26+SOUND+LAB/@6.9548705,79.9542736,16.23z/data=!4m8!3m7!1s0x3ae257004e62c3dd:0x9d2576a1d106fad8!8m2!3d6.9565833!4d79.953935!9m1!1b1!16s%2Fg%2F11lp5567s7?entry=ttu",
  writeReviewLink: "https://search.google.com/local/writereview?placeid=ChIJ3cNiTgBX4joR2PoG0aF2JZ0",
  rating: 5.0,
  reviewCount: 22,
  mapEmbed:
    "https://www.google.com/maps?q=YOYO%20VISUAL%20%26%20SOUND%20LAB%2C%20257%2FE%20Pattiwila%20-%20Makola%20Rd%2C%20Gonawala%2011630&z=16&output=embed",
  socials: {
    facebook: "https://www.facebook.com/share/1ERAenjcBd/",
    instagram: "https://www.instagram.com/dileep_dilhara?jplx=MTdyZWFjaHdsZnFieg==",
    youtube: "https://youtube.com/@yoyo-creations_dileep-kaushika?si=9nybARlig05Fdi8B",
    tiktok: "https://www.tiktok.com/@yoyo...creations?_r=1&_t=ZS-9C3YEFMqFUX",
  },
};

export const SERVICES = [
  {
    id: "mix",
    title: "Mixing & Mastering",
    short: "Radio-ready, punchy & balanced",
    desc: "Your tracks polished to industry loudness standards — EQ, compression, spatial effects and final mastering for Spotify, YouTube & radio.",
    tags: ["Stem Mixing", "Mastering", "Vocal Tuning"],
    icon: "knob",
  },
  {
    id: "rec",
    title: "Studio Recording",
    short: "Vocals & instruments",
    desc: "Professional vocal and instrument recording in an acoustically treated room with quality mics and a comfortable, creative vibe.",
    tags: ["Vocals", "Instruments", "Live Takes"],
    icon: "mic",
  },
  {
    id: "orig",
    title: "Original Song Production",
    short: "From idea to release",
    desc: "Bring your idea and we build it into a complete song — composition, music arrangement, melody, recording and final mix.",
    tags: ["Composition", "Arrangement", "Beat Making"],
    icon: "note",
  },
  {
    id: "cover",
    title: "Cover Songs",
    short: "Your voice, fresh vibe",
    desc: "Fresh music tracks for your favourite songs — new arrangements, karaoke tracks, recording and a polished cover ready to upload.",
    tags: ["Re-Arrangement", "Karaoke Tracks", "Release Ready"],
    icon: "headphones",
  },
  {
    id: "vo",
    title: "Voiceover Recording",
    short: "Ads, narration & more",
    desc: "Crystal-clear voiceover recording for advertisements, documentaries, YouTube, e-learning and announcements — cleaned and delivered fast.",
    tags: ["Commercials", "Narration", "Dubbing"],
    icon: "wave",
  },
  {
    id: "video",
    title: "Video Editing",
    short: "Visuals that hit",
    desc: "Music videos, lyric videos, reels and YouTube content — cutting, colour grading, motion titles and effects that match your sound.",
    tags: ["Music Videos", "Color Grading", "Reels / Shorts"],
    icon: "film",
  },
] as const;

export type ServiceIcon = (typeof SERVICES)[number]["icon"];

/** Google reviews (pulled from the Google Maps listing) */
export type Review = {
  name: string;
  photo: string;
  profile: string;
  time: string;
  rating: number;
  text: string;
  reply?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Nethmira hettiarachchi",
    photo: "https://lh3.googleusercontent.com/a-/ALV-UjWdbr9X7lJHw3JHqPTvD4U-WPmToFN-qiY-Az6eY7KCVVvVcOY=s120-c-rp-mo-br100",
    profile: "https://www.google.com/maps/contrib/108331299974197786895",
    time: "a month ago",
    rating: 5,
    text: "An absolutely amazing studio with a great atmosphere and excellent quality! I visited this studio to record a music track, and the entire experience was outstanding. The studio is truly impressive, well-equipped, and perfect for music recording. The owner is also an incredibly kind, friendly, and supportive person who makes you feel comfortable throughout the process.\n\nHighly recommended to anyone looking for a professional recording experience with great service. Definitely one of the best studios I’ve experienced! 🎶❤️",
    reply: "Thank you so much ♥️",
  },
  {
    name: "Kushan Pandithage",
    photo: "https://lh3.googleusercontent.com/a-/ALV-UjWRsvtT6pFAj2SRAu2ro9OqQt1_JPCMISZ7SkcPYzGHS_lsapN8=s120-c-rp-mo-br100",
    profile: "https://www.google.com/maps/contrib/105223396561301307384",
    time: "2 months ago",
    rating: 5,
    text: "I had a great experience working with YOYO Visual & Sound Lab for my original song, “Danunada.” The music production and overall sound quality were excellent, and they understood my ideas and helped bring the song to life.\n\nI really appreciate their professionalism, creativity, and dedication throughout the process. Highly recommended to anyone looking for quality music production and a professional studio experience. 🎶❤️\n\nThank you, YOYO Visual & Sound Lab, for being a part of “Danunada.” 🙏",
    reply: "Thank you so much ♥️",
  },
  {
    name: "theru edirisinghe",
    photo: "https://lh3.googleusercontent.com/a-/ALV-UjWMiVDoXdaHj9ZGn2CEg-269j_JROYhhvb7vJX4xgJzaYYYLC8=s120-c-rp-mo-br100",
    profile: "https://www.google.com/maps/contrib/105606519217397824050",
    time: "2 months ago",
    rating: 5,
    text: "Highly recommend this service! The service is very friendly, efficient, and incredibly creative. I have always trusted Yoyo Creation for my business logos, stickers, and many other creative works, and they never disappoint.\n\nHighly recommended to everyone looking for a creative and magical way to bring your ideas to life! ✨❤️",
    reply: "Thank you so much ♥️",
  },
  {
    name: "Nuwani Karunarathne",
    photo: "https://lh3.googleusercontent.com/a/ACg8ocIOGIr8aDfPELu11cxt3BTBPyr7YVcQp6j8NLUq5aVsvuMrbg=s120-c-rp-mo-br100",
    profile: "https://www.google.com/maps/contrib/102336177897475153749",
    time: "2 months ago",
    rating: 5,
    text: "Absolutely in love with the birthday photo collage! ✨❤️ You didn’t just put the photos together .. you turned our beautiful memories into something truly special. Every detail, from the arrangement to the overall design, was done with so much creativity and care.\n\nThe final result was even more beautiful than I imagined, and it made my sister’s birthday extra memorable. Thank you for putting so much effort and love into your work. Your talent really shows! 💕✨\n\nHighly recommended to anyone looking for something beautiful, meaningful, and made with genuine creativity. 🌸",
    reply: "Thank you so much ♥️",
  },
  {
    name: "Bhagya Mihinduni",
    photo: "https://lh3.googleusercontent.com/a-/ALV-UjXn2PPOrsI8WjDQtra1rtS8vuWHzUGAVHr9fDrXrdXHPwIS5kHD=s120-c-rp-mo-br100",
    profile: "https://www.google.com/maps/contrib/103582131699677782149",
    time: "a year ago",
    rating: 5,
    text: "I am extremely pleased with the services provided by Yoyo Visual and Sound Lab in creating the logo for my business, Arungal. From start to finish, the team demonstrated professionalism, creativity, and attention to detail. They took the time to understand my vision and translated it into a unique and visually appealing design that perfectly represents my brand. Communication was seamless, and the turnaround time was impressive. I am highly satisfied with the outcome and would not hesitate to recommend their services to others. Thank you, Yoyo Visual and Sound Lab, for your exceptional work!",
    reply: "Thank you so much ❤️",
  },
];
