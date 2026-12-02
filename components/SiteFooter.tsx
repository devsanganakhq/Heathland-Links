// Shared footer. On the homepage the links are in-page anchors; on other pages they point back home.
export default function SiteFooter({ page }: { page: "home" | "privacy" }) {
  const home = page === "home";
  return (
    <footer>
      <a className="footer-brand" href={home ? "#top" : "/"}>
        <img src="/heathland-links-wordmark.png" alt="Heathland Links" />
      </a>
      <p>Explore. Play. Remember.</p>
      {home ? (
        <div className="footer-links">
          <a href="#experience">The app</a>
          <a href="#clubs">For clubs</a>
          <a href="#download">Download</a>
          <a href="/privacy-policy">Privacy</a>
          <span>Terms</span>
        </div>
      ) : (
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/#experience">The app</a>
          <a href="/#clubs">For clubs</a>
          <a aria-current="page" href="/privacy-policy">Privacy</a>
        </div>
      )}
      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} Heathland Links. All rights reserved.</small>
        <small className="footer-credit">
          Crafted with <span role="img" aria-label="love">💚</span> @{" "}
          <a href="https://sanganakhq.com" target="_blank" rel="noopener">SanganakHQ</a>
        </small>
      </div>
    </footer>
  );
}
