const paths: Record<string, string> = {
  target: "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l8-8",
  pen: "M4 20l4-1L20 7l-3-3L5 16l-1 4M14 7l3 3",
  megaphone: "M4 10v4h3l9 5V5l-9 5H4M19 9v6M8 15l1 5h3",
  code: "M9 8l-5 4 5 4M15 8l5 4-5 4",
};

export function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
