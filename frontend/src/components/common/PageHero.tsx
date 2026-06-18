type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="page-hero card-surface">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="hero-copy">{description}</p>
    </section>
  );
}