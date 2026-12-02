// Edit the homepage text here. The page layout lives in app/page.tsx.

export const CONTACT_EMAIL = "cameron@heathlandlinks.com";

// Course count: 20,326 visible on production (anything-all.vercel.app) on 3 Dec 2026.
// Change to "30,000+" once the newer import (30,795 on preview) is on production.

// Real store listings. These stay the same when the app is updated.
export const APP_STORE_URL = "https://apps.apple.com/gb/app/heathland-links/id6806807118";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.heathlandlinks.app";

export const heroProof = [
  { title: "20,000+ courses", text: "Every one you have played and still to play" },
  { title: "Your passport", text: "Your whole golfing life in one profile" },
  { title: "Free to join", text: "Download and start in a minute" },
];

export const features = [
  {
    title: "Explore every course",
    text: "Search more than 20,000 mapped courses worldwide, from Open Championship venues to the hidden gem down the road. See what is nearby and where you have already played, in one view.",
  },
  {
    title: "Build your golf passport",
    text: "One tap marks a course played or saves it for later. Round by round, your passport becomes the record of every course, trip and day worth remembering.",
  },
  {
    title: "Follow trusted rankings",
    text: "Take on curated lists like the Top 100 in Great Britain & Ireland. See how many you have ticked off, and exactly which ones are left to play.",
  },
  {
    title: "Join the community",
    text: "Follow friends, join groups built around the way you play and swap recommendations for the next trip, match or away day.",
  },
];

// App Store images shown in the "Inside the app" gallery, in display order.
// 8.png also appears in the hero, cropped to the phone.
// Files live in public/app-store. Width and height are the real pixel sizes.
export const appScreens = [
  { src: "/app-store/8.png", width: 2064, height: 2752, alt: "Your Golf. Your Journey. Create your account or sign in to start your digital Golf Passport." },
  { src: "/app-store/3.png", width: 1284, height: 2778, alt: "Explore the Finest Golf Courses. Curated rankings, top-rated clubs and courses worldwide." },
  { src: "/app-store/7.png", width: 2064, height: 2752, alt: "Bring Your Golf Feed to Life. Explore courses, mark rounds as played and connect with golfers." },
  { src: "/app-store/4.png", width: 1284, height: 2778, alt: "Find Your Golf Community. Discover groups, request access and connect with golfers." },
  { src: "/app-store/5.png", width: 2064, height: 2752, alt: "Your Golf Profile, Your Way. Share your Passport, manage memberships and control your privacy." },
];

export const clubBenefits = [
  "Keep course details, facilities and visitor information accurate",
  "Showcase your course with imagery, descriptions, events and offers",
  "Promote memberships, visitor golf and club news to golfers planning a visit",
  "Display a verified profile so golfers know the information comes from you",
];

const claimSubject = "Golf Club Profile Claim Enquiry – [Golf Club Name]";
const claimBody = `Hello Heathland Links,

I would like to enquire about claiming and managing our golf club’s profile on Heathland Links.

Golf club name:
[Enter golf club name]

Club location:
[Town/City, County/Region, Country]

Club website:
[Enter website address]

Contact name:
[Enter your full name]

Position at the club:
[Enter your role]

Email address:
[Enter your email address]

Telephone number:
[Enter your telephone number]

Preferred contact method:
[Email / Telephone]

Are you authorised to act on behalf of the golf club?
[Yes / No]

Are you interested in professional drone photography or video footage?
[Yes / No / Please provide more information]

Additional information or questions:
[Enter any relevant information]

Please contact me to explain the available profile options, pricing and next steps.

Kind regards,

[Your name]
[Your position]
[Golf club name]`;

export const CLAIM_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(claimSubject)}&body=${encodeURIComponent(claimBody)}`;
