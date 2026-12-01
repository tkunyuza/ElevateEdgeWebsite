import type { CollectionConfig } from "payload"

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { group: "People", useAsTitle: "name" },
  access: {
    create: () => true,
    read: ({ req }) =>
      req.user?.collection === "admins" ||
      (req.user?.collection === "users" ? { id: { equals: req.user.id } } : false),
    update: ({ req }) =>
      req.user?.collection === "admins" ||
      (req.user?.collection === "users" ? { id: { equals: req.user.id } } : false),
    delete: ({ req }) => req.user?.collection === "admins",
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "telephone", type: "text" },
    { name: "organisation", type: "text" },
  ],
}
