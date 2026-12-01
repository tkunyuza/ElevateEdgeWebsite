import type { Access, CollectionConfig } from "payload"

const publicOrAdmin: Access = ({ req }) =>
  req.user?.collection === "admins"
    ? true
    : { _status: { equals: "published" } }

export const Events: CollectionConfig = {
  slug: "events",
  admin: {
    group: "Programmes & Events",
    useAsTitle: "title",
    defaultColumns: ["title", "startDate", "format", "_status"],
  },
  access: {
    read: publicOrAdmin,
  },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "slug", useAsSlug: "title" },
    {
      name: "eventType",
      type: "select",
      required: true,
      options: ["Convention", "Seminar", "Workshop", "Masterclass"],
      admin: { position: "sidebar" },
    },
    {
      name: "format",
      type: "select",
      required: true,
      options: ["In person", "Online", "Hybrid"],
      admin: { position: "sidebar" },
    },
    { name: "startDate", type: "date", required: true, admin: { position: "sidebar" } },
    { name: "endDate", type: "date", admin: { position: "sidebar" } },
    { name: "venue", type: "text", required: true },
    { name: "address", type: "textarea" },
    { name: "summary", type: "textarea", required: true },
    { name: "description", type: "textarea", required: true },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "speakers",
      type: "relationship",
      relationTo: "speakers",
      hasMany: true,
    },
    {
      name: "topics",
      type: "array",
      fields: [{ name: "topic", type: "text", required: true }],
    },
    {
      name: "agenda",
      type: "array",
      fields: [
        { name: "time", type: "text", required: true },
        { name: "item", type: "text", required: true },
      ],
    },
    {
      name: "tickets",
      type: "array",
      required: true,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "price", type: "number", required: true, min: 0 },
        { name: "availableSeats", type: "number", required: true, min: 0 },
        { name: "description", type: "text" },
      ],
    },
  ],
}
