"use client";

import ResourceManager from "@/components/admin/ResourceManager";

export default function ProjectsAdmin() {
  return (
    <ResourceManager
      title="Projects"
      apiPath="/api/projects"
      columns={["title", "slug", "status", "featured"]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "slug", label: "Slug (URL path, e.g. my-project)", type: "text", required: true },
        { name: "summary", label: "Short summary (card text)", type: "text", required: true },
        { name: "details", label: "Full details (modal / detail page)", type: "textarea", required: true },
        { name: "coverImageUrl", label: "Cover image URL", type: "text", required: true },
        { name: "techStack", label: "Tech stack", type: "tags", placeholder: "Next.js, TypeScript, Prisma" },
        { name: "liveUrl", label: "Live URL", type: "text" },
        { name: "sourceUrl", label: "Source code URL", type: "text" },
        { name: "status", label: "Status", type: "select", options: ["live", "building", "archived"] },
        { name: "featured", label: "Featured", type: "checkbox" },
        { name: "order", label: "Display order", type: "number" },
      ]}
    />
  );
}
