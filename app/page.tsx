import Image from "next/image";
import SiteFooter from "@/components/SiteFooter";
import {
  APP_STORE_URL,
  CLAIM_MAILTO,
  PLAY_STORE_URL,
  appScreens,
  clubBenefits,
  features,
  heroProof,
} from "@/components/content";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="Heathland Links home">
          <img src="/heathland-links-wordmark.png" alt="Heathland Links" />
        </a>
        <nav aria-label="Main navigation">
          <a href="#experience">The app</a>
          <a href="#clubs">For clubs</a>
          <a className="nav-cta" href="#download">Download</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> Available now on iOS &amp; Android</p>
          <h1>Your world of golf.<br /><em>Remembered.</em></h1>
          <p className="hero-intro">
            Discover courses, track every round and turn the places you play into a lasting record of your life in golf.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#download">Download the app</a>
            <a className="text-link" href="#experience">Explore Heathland Links <span>↘</span></a>
          </div>
          <dl className="hero-proof" aria-label="Heathland Links highlights">
            {heroProof.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-visual" aria-label="Heathland Links brand mark">
          <div className="brand-orbit orbit-one"></div>
          <div className="brand-orbit orbit-two"></div>
          <img className="hero-mark" src="/heathland-links-monogram.png" alt="HL monogram" />
          <div className="visual-note note-top"><span>01</span> Explore</div>
          <div className="visual-note note-bottom"><span>03</span> Remember</div>
        </div>
      </section>

      <section className="manifesto" aria-label="Heathland Links mission">
        <p className="section-label">Explore · Play · Remember</p>
        <blockquote>
          Golf is more than a score. It is the courses we travel to, the people we meet and the rounds we never forget.
        </blockquote>
        <p className="manifesto-copy">
          Heathland Links brings all of it together—giving every golfer a place to discover, record and share their journey through the game.
        </p>
      </section>

      <section className="experience" id="experience">
        <div className="section-heading">
          <p className="section-label">The Heathland Links experience</p>
          <h2>Made for the places<br />golf takes you.</h2>
        </div>
        <div className="feature-list">
          {features.map((feature, i) => (
            <article className="feature-row" key={feature.title}>
              <span className="feature-number">{String(i + 1).padStart(2, "0")}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="screens" id="screens" aria-label="Heathland Links app screens">
        <div className="screens-heading">
          <p className="section-label">Inside the app</p>
          <h2>See it on your phone.</h2>
        </div>
        <div className="screens-rail" tabIndex={0} aria-label="App Store screenshots, scroll sideways">
          {appScreens.map((screen) => (
            <figure className="screen-card" key={screen.src}>
              <Image
                src={screen.src}
                width={screen.width}
                height={screen.height}
                alt={screen.alt}
                sizes="(width <= 680px) 260px, 420px"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="journey" aria-label="Golf passport introduction">
        <div className="journey-art">
          <img src="/heathland-links-logo.png" alt="Heathland Links — Explore, Play, Remember" />
        </div>
        <div className="journey-copy">
          <p className="section-label">Your golf passport</p>
          <h2>Every course tells part of your story.</h2>
          <p>
            See your played courses, wish list and ranking progress together in one considered profile. Whether you are planning the next weekend away or remembering a favourite round, your golfing history travels with you.
          </p>
          <a className="text-link dark-link" href="#download">Start your passport <span>→</span></a>
        </div>
      </section>

      <section className="clubs" id="clubs">
        <div className="clubs-intro">
          <p className="section-label">For golf clubs</p>
          <h2>Present your club at its very best.</h2>
          <p>
            Claim your Heathland Links profile to manage how your club appears to an engaged community of golfers planning where to play next.
          </p>
        </div>
        <div className="club-benefits">
          <ul>
            {clubBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <div className="drone-callout">
            <span className="drone-kicker">Additional content service</span>
            <h3>Professional drone imagery</h3>
            <p>We can also arrange aerial photography and video for your profile, website and wider marketing channels.</p>
          </div>
          <a className="button button-outline" href={CLAIM_MAILTO}>Enquire about claiming your profile</a>
          <p className="claim-note">Your email app will open with a ready-to-complete enquiry.</p>
        </div>
      </section>

      <section className="download" id="download">
        <img className="download-mark" src="/heathland-links-monogram.png" alt="" />
        <p className="section-label">Available now</p>
        <h2>Your next round<br />starts here.</h2>
        <p>Download Heathland Links, create your profile and begin your golf passport today.</p>
        <div className="store-buttons">
          <a href={APP_STORE_URL} target="_blank" rel="noreferrer" aria-label="Find Heathland Links on the Apple App Store">
            <small>Download on the</small>
            <strong>App Store</strong>
          </a>
          <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" aria-label="Find Heathland Links on Google Play">
            <small>Get it on</small>
            <strong>Google Play</strong>
          </a>
        </div>
        <span className="store-note">Free to join · iOS &amp; Android</span>
      </section>

      <SiteFooter page="home" />
    </main>
  );
}
