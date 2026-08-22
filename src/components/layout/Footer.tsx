import { Github, Linkedin, Twitter, Globe } from "lucide-react";

type Props = {
  fullName: string;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  websiteUrl?: string | null;
};

export default function Footer({ fullName, githubUrl, linkedinUrl, twitterUrl, websiteUrl }: Props) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 md:flex-row md:justify-between md:px-10">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {fullName}. Built with Next.js &amp; Prisma.
        </p>
        <div className="flex items-center gap-4">
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted hover:text-signal">
              <Github size={18} />
            </a>
          )}
          {linkedinUrl && (
            <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted hover:text-signal">
              <Linkedin size={18} />
            </a>
          )}
          {twitterUrl && (
            <a href={twitterUrl} target="_blank" rel="noreferrer" aria-label="Twitter" className="text-muted hover:text-signal">
              <Twitter size={18} />
            </a>
          )}
          {websiteUrl && (
            <a href={websiteUrl} target="_blank" rel="noreferrer" aria-label="Website" className="text-muted hover:text-signal">
              <Globe size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
