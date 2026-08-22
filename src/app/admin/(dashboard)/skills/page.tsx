"use client";

import ResourceManager from "@/components/admin/ResourceManager";

export default function SkillsAdmin() {
  return (
    <ResourceManager
      title="Skills"
      apiPath="/api/skills"
      columns={["name", "category", "level", "order"]}
      fields={[
        { name: "name", label: "Name", type: "text", required: true, placeholder: "Next.js" },
        {
          name: "icon",
          label: "Icon slug",
          type: "text",
          required: true,
          placeholder: "nextjs (see src/lib/skillIcon.ts)",
        },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: ["LANGUAGE", "FRONTEND", "BACKEND", "DATABASE", "TOOLING", "OTHER"],
        },
        { name: "level", label: "Proficiency (0-100)", type: "number" },
        { name: "order", label: "Display order", type: "number" },
      ]}
    />
  );
}
