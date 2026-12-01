import type { CollectionConfig } from "payload"

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    group: "Customer Operations",
    useAsTitle: "contactName",
    defaultColumns: ["contactName", "organisation", "type", "status", "createdAt"],
  },
  access: {
    create: () => true,
    read: ({ req }) => req.user?.collection === "admins",
    update: ({ req }) => req.user?.collection === "admins",
    delete: ({ req }) => req.user?.collection === "admins",
  },
  fields: [
    {
      name: "type",
      type: "select",
      required: true,
      options: ["General enquiry", "Corporate training", "Speaker enquiry"],
    },
    { name: "organisation", type: "text" },
    { name: "contactName", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "telephone", type: "text" },
    { name: "industry", type: "text" },
    { name: "employeeCount", type: "number", min: 1 },
    { name: "requirements", type: "textarea", required: true },
    { name: "preferredTopics", type: "text" },
    { name: "preferredDate", type: "date" },
    { name: "location", type: "text" },
    {
      name: "status",
      type: "select",
      defaultValue: "New",
      options: ["New", "In progress", "Proposal sent", "Closed"],
      access: { create: () => false, update: ({ req }) => req.user?.collection === "admins" },
      admin: { position: "sidebar" },
    },
    {
      name: "internalNotes",
      type: "textarea",
      access: {
        create: ({ req }) => req.user?.collection === "admins",
        read: ({ req }) => req.user?.collection === "admins",
        update: ({ req }) => req.user?.collection === "admins",
      },
    },
  ],
}
