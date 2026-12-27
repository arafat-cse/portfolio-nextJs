/** Centred section: small orange label, navy heading with an orange ending. */
export function Section({
  eyebrow,
  title,
  accent,
  soft,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  soft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={soft ? "bg-soft" : ""}>
      <div className="wrap py-16 md:py-24">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {title} {accent && <span className="text-accent">{accent}</span>}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="bg-soft">
      <div className="wrap py-16 text-center md:py-20">
        <h1 className="text-4xl font-extrabold md:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{intro}</p>
      </div>
    </header>
  );
}
