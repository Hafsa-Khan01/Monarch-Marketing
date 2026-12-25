type MultiGardensHeroProps = {
  title: string;
  eyebrow: string;
  subtitle: string;
};

export default function MultiGardensHero({ title, eyebrow, subtitle }: MultiGardensHeroProps) {
  return (
    <section className="multi-gardens-hero">
      <div className="container">
        <div className="eyebrow" style={{ color: '#d5e2eb', letterSpacing: '.16em' }}>{eyebrow}</div>
        <h1 className="serif">{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
