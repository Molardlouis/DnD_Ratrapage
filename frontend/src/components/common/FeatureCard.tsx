type FeatureCardProps = {
  title: string;
  description: string;
};

export default function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <article className="feature-card card-surface">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}