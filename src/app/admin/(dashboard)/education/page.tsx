"use client";

import ResourceManager from "@/components/admin/ResourceManager";

export default function EducationAdmin() {
  return (
    <ResourceManager
      title="Education"
      apiPath="/api/education"
      columns={["degree", "institution", "startDate", "endDate"]}
      fields={[
        { name: "degree", label: "Degree", type: "text", required: true },
        { name: "institution", label: "Institution", type: "text", required: true },
        { name: "location", label: "Location", type: "text" },
        { name: "startDate", label: "Start date", type: "date", required: true },
        { name: "endDate", label: "End date", type: "date" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "order", label: "Display order", type: "number" },
      ]}
    />
  );
}
