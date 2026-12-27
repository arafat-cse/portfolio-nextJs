import type { Profile } from "@/lib/api";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 text-sm md:flex-row md:justify-between">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="text-muted">
            {profile.role}, {profile.location}
          </p>
          {profile.sample && <p className="mt-2 text-muted">This site is showing sample content.</p>}
        </div>
        <ul className="flex flex-wrap gap-5">
          <li>
            <a className="link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a className="link" href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
