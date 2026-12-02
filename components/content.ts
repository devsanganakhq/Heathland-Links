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
