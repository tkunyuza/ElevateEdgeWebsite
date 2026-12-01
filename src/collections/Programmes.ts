import type { Access, CollectionConfig } from "payload"

const publicOrAdmin: Access = ({ req }) =>
  req.user?.collection === "admins"
    ? true
    : { _status: { equals: "published" } }

export const Programmes: CollectionConfig = {
  slug: "programmes",
  orderable: true,
  admin: {
    group: "Programmes & Events",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "duration", "_status"],
  },
  access: { read: publicOrAdmin },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "slug", useAsSlug: "title" },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        "Employee Relations",
        "Labour Relations & Employment Law",
        "Workplace Ethics",
        "Diversity, Equity & Inclusion",
        "Leadership & Management",
        "Employee Engagement",
        "Performance Management",
        "Workplace Health & Safety",
        "Conflict Resolution",
        "Organisational Development",
        "Compliance & Risk Management",
      ],
      admin: { position: "sidebar" },
    },
    { name: "overview", type: "textarea", required: true },
    {
      name: "objectives",
      type: "array",
      fields: [{ name: "objective", type: "text", required: true }],
    },
    { name: "audience", type: "text", required: true },
    { name: "duration", type: "text", required: true },
    {
      name: "deliveryMethod",
      type: "select",
      hasMany: true,
      required: true,
      options: ["On-site", "Virtual", "Hybrid", "Public workshop"],
    },
    { name: "accreditation", type: "text", defaultValue: "Accreditation information on request" },
  ],
}
