import { BadgeCheck } from "lucide-react";

type Edu = {
  id: string;
  degree: string;
  institution: string;
  location?: string | null;
  startDate: Date | string;
  endDate?: Date | string | null;
  description?: string | null;
};

type Cert = {
  id: string;
  title: string;
  issuer: string;
  issueDate: Date | string;
  credentialId?: string | null;
  credentialUrl?: string | null;
};

function year(d: Date | string) {
  return new Date(d).getFullYear();
}

export default function Education({ education, certificates }: { education: Edu[]; certificates: Cert[] }) {
  return (
    <section id="education" className="section-shell border-b border-line">
      <p className="path-label mb-2">~/portfolio/education.md</p>
      <h2 className="mb-12 font-mono text-2xl font-bold text-paper md:text-3xl">05 &nbsp;Education &amp; Certificates</h2>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-wide text-muted">education</p>
          <div className="space-y-6">
            {education.map((e) => (
              <div key={e.id} className="card p-5">
                <p className="font-mono text-xs text-muted">
                  {year(e.startDate)} — {e.endDate ? year(e.endDate) : "present"}
                </p>
                <h3 className="mt-1 font-semibold text-paper">{e.degree}</h3>
                <p className="text-sm text-muted">
                  {e.institution}
                  {e.location ? ` · ${e.location}` : ""}
                </p>
                {e.description && <p className="mt-2 text-sm text-paper/80">{e.description}</p>}
              </div>
            ))}
            {education.length === 0 && <p className="font-mono text-sm text-muted">No education entries yet.</p>}
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-wide text-muted">certificates</p>
          <div className="space-y-4">
            {certificates.map((c) => (
              <div key={c.id} className="card flex items-start gap-3 p-5">
                <BadgeCheck size={20} className="mt-0.5 shrink-0 text-add" />
                <div>
                  <h3 className="font-semibold text-paper">{c.title}</h3>
                  <p className="text-sm text-muted">
                    {c.issuer} · {year(c.issueDate)}
                  </p>
                  {c.credentialId && (
                    <p className="mt-1 font-mono text-xs text-muted">
                      credential:{" "}
                      {c.credentialUrl ? (
                        <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="text-signal hover:underline">
                          {c.credentialId}
                        </a>
                      ) : (
                        c.credentialId
                      )}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {certificates.length === 0 && <p className="font-mono text-sm text-muted">No certificates added yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
