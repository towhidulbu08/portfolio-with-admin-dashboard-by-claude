"use client";

import ResourceManager from "@/components/admin/ResourceManager";

export default function ExperienceAdmin() {
  return (
    <ResourceManager
      title="Experience"
      apiPath="/api/experience"
      columns={["role", "organization", "startDate", "endDate"]}
      fields={[
        { name: "role", label: "Role", type: "text", required: true },
        { name: "organization", label: "Organization", type: "text", required: true },
        { name: "location", label: "Location", type: "text" },
        { name: "startDate", label: "Start date", type: "date", required: true },
        { name: "endDate", label: "End date (leave blank if current)", type: "date" },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "metrics", label: "Key metrics", type: "tags", placeholder: "Cut latency 40%, Shipped 12 features" },
        { name: "techStack", label: "Tech stack", type: "tags", placeholder: "Next.js, Prisma, PostgreSQL" },
        { name: "order", label: "Display order", type: "number" },
      ]}
    />
  );
}
