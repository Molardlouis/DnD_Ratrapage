import PageHero from "../components/common/PageHero";

export default function LoginPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Authentication"
        title="Prepare the login flow"
        description="This page is ready to receive your future auth form logic and backend integration without changing the surrounding layout."
      />

      <section className="card-surface form-panel">
        <div className="field-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="wizard@faerun.com" />
        </div>

        <div className="field-group">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="••••••••" />
        </div>

        <button className="primary-button" type="button">
          Sign in
        </button>
      </section>
    </div>
  );
}