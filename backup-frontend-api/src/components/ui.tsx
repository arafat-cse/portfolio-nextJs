/** Section with its heading in a narrow left column on wide screens. */
export function Section({
  title,
  note,
  id,
  children,
}: {
  title: string;
  note?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-line">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <header className="md:col-span-4">
          <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>
          {note && <p className="mt-3 max-w-xs text-muted">{note}</p>}
        </header>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="wrap py-16 md:py-24">
      <h1 className="max-w-3xl text-4xl font-semibold md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">{intro}</p>
    </header>
  );
}
