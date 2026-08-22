// skillicons.dev serves a single SVG per tech slug — used as the icon source
// for every skill/tech badge across the site (Skills section + project cards).
// Full slug list: https://skillicons.dev
const SLUG_MAP: Record<string, string> = {
  javascript: "js",
  typescript: "ts",
  react: "react",
  nextjs: "nextjs",
  redux: "redux",
  reactquery: "reactquery",
  html5: "html",
  css3: "css",
  tailwindcss: "tailwind",
  nodejs: "nodejs",
  express: "express",
  jsonwebtokens: "js", // no dedicated JWT icon; falls back to JS mark
  prisma: "prisma",
  postgresql: "postgresql",
  mongodb: "mongodb",
  git: "git",
  github: "github",
  postman: "postman",
  vercel: "vercel",
  vscode: "vscode",
};

export function skillIconUrl(slug: string) {
  const code = SLUG_MAP[slug.toLowerCase()] || slug.toLowerCase();
  return `https://skillicons.dev/icons?i=${code}`;
}
