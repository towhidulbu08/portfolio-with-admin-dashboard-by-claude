"use client";

import ResourceManager from "@/components/admin/ResourceManager";

export default function ServicesAdmin() {
  return (
    <ResourceManager
      title="Services"
      apiPath="/api/services"
      columns={["title", "kind", "order"]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "description", label: "Description", type: "textarea", required: true },
        { name: "icon", label: "Icon", type: "select", options: ["layers", "code-2", "palette"] },
        { name: "kind", label: "Kind", type: "select", options: ["FULLSTACK", "CODE", "DESIGN", "OTHER"] },
        { name: "order", label: "Display order", type: "number" },
      ]}
    />
  );
}
