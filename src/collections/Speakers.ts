import type { Access, CollectionConfig } from "payload"

const publicOrAdmin: Access = ({ req }) =>
  req.user?.collection === "admins"
    ? true
    : { _status: { equals: "published" } }

export const Speakers: CollectionConfig = {
  slug: "speakers",
  admin: {
    group: "People",
    useAsTitle: "name",
    defaultColumns: ["name", "designation", "_status"],
  },
  access: { read: publicOrAdmin },
  versions: { drafts: true },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "slug", useAsSlug: "name" },
    { name: "designation", type: "text", required: true },
    { name: "biography", type: "textarea", required: true },
    { name: "photo", type: "upload", relationTo: "media" },
    {
      name: "expertise",
      type: "array",
      fields: [{ name: "area", type: "text", required: true }],
    },
    { name: "speakingExperience", type: "textarea" },
  ],
}
