// Edit the homepage text here. The page layout lives in app/page.tsx.

export const CONTACT_EMAIL = "cameron@heathlandlinks.com";

export const APP_STORE_URL = "https://apps.apple.com/gb/search?term=heathland%20links";
export const PLAY_STORE_URL = "https://play.google.com/store/search?q=Heathland%20Links&c=apps";

export const heroProof = [
  { title: "One map", text: "Courses played and wish list" },
  { title: "Your passport", text: "A golfing life in one profile" },
  { title: "Free to join", text: "Built for every golfer" },
];

export const features = [
  {
    title: "Explore every course",
    text: "Discover golf courses through a beautifully mapped global directory, from renowned championship venues to the courses closest to home.",
  },
  {
    title: "Build your golf passport",
    text: "Mark courses as played, save the ones still on your list and watch your personal golfing story grow with every round.",
  },
  {
    title: "Follow trusted rankings",
    text: "Explore leading course collections and see how much of each list you have completed—all from one personal profile.",
  },
  {
    title: "Join the community",
    text: "Connect with golfers, share the courses that shaped your game and find inspiration for the next trip, match or adventure.",
  },
];

// App Store images shown in the "In the app" gallery, in display order.
// Files live in public/app-store. Width and height are the real pixel sizes.
export const appScreens = [
  { src: "/app-store/8.png", width: 2064, height: 2752, alt: "Your Golf. Your Journey. Create your account or sign in to start your digital Golf Passport." },
  { src: "/app-store/3.png", width: 1284, height: 2778, alt: "Explore the Finest Golf Courses. Curated rankings, top-rated clubs and courses worldwide." },
  { src: "/app-store/7.png", width: 2064, height: 2752, alt: "Bring Your Golf Feed to Life. Explore courses, mark rounds as played and connect with golfers." },
  { src: "/app-store/4.png", width: 1284, height: 2778, alt: "Find Your Golf Community. Discover groups, request access and connect with golfers." },
  { src: "/app-store/5.png", width: 2064, height: 2752, alt: "Your Golf Profile, Your Way. Share your Passport, manage memberships and control your privacy." },
  { src: "/app-store/6.png", width: 2064, height: 2752, alt: "Welcome Back to Heathland Links. Sign in and continue building your digital Golf Passport." },
];

export const clubBenefits = [
  "Keep course, facility and visitor information accurate",
  "Add imagery, descriptions, events and special offers",
  "Promote memberships, visitor golf and club updates",
  "Display a verified profile that builds golfer confidence",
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
