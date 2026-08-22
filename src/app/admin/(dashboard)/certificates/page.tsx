"use client";

import ResourceManager from "@/components/admin/ResourceManager";

export default function CertificatesAdmin() {
  return (
    <ResourceManager
      title="Certificates"
      apiPath="/api/certificates"
      columns={["title", "issuer", "credentialId", "issueDate"]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "issuer", label: "Issuer", type: "text", required: true },
        { name: "issueDate", label: "Issue date", type: "date", required: true },
        { name: "credentialId", label: "Credential ID", type: "text", required: true, placeholder: "Required — must be verifiable" },
        { name: "credentialUrl", label: "Credential verification URL", type: "text" },
        { name: "imageUrl", label: "Badge/image URL", type: "text" },
        { name: "order", label: "Display order", type: "number" },
      ]}
    />
  );
}
