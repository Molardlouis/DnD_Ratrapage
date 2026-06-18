import FeatureCard from "../components/common/FeatureCard";
import PageHero from "../components/common/PageHero";
import StatusPanel from "../components/common/StatusPanel";

const features = [
  {
    title: "Composable pages",
    description:
      "Each screen is assembled from reusable layout and content components so the app can grow without duplicating structure.",
  },
  {
    title: "Route-based navigation",
    description:
      "Users can move from home to login, character lists, and character sheets through dedicated pages managed by React Router.",
  },
  {
    title: "Dedicated style layers",
    description:
      "Theme, layout, component, and page styles are split into focused files to keep visual changes organized.",
  },
];

export default function HomePage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Frontend scaffold"
        title="Build the campaign interface page by page"
        description="This first frontend scaffold is organized around shared components, routed pages, and dedicated style files so you can extend it cleanly as auth and character APIs arrive."
      />

      <section className="feature-grid">
        {features.map((feature) => (
          <FeatureCard key={feature.title} title={feature.title} description={feature.description} />
        ))}
      </section>

      <StatusPanel />
    </div>
  );
}