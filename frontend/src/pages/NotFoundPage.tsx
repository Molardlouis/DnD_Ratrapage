import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="page-stack">
      <section className="card-surface page-hero">
        <p className="eyebrow">404</p>
        <h2>That path does not exist in this campaign.</h2>
        <p className="hero-copy">
          The route is missing or has not been built yet. Use the navigation to return to a known
          page.
        </p>
        <Link className="primary-button button-link" to="/">
          Back to home
        </Link>
      </section>
    </div>
  );
}