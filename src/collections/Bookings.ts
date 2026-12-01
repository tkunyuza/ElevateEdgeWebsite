import type { CollectionConfig } from "payload"

export const Bookings: CollectionConfig = {
  slug: "bookings",
  admin: {
    group: "Customer Operations",
    useAsTitle: "reference",
    defaultColumns: ["reference", "event", "contactName", "total", "status", "createdAt"],
  },
  access: {
    create: () => true,
    read: ({ req }) => req.user?.collection === "admins",
    update: ({ req }) => req.user?.collection === "admins",
    delete: ({ req }) => req.user?.collection === "admins",
  },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (operation === "create" && data) {
          data.reference = `EE-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
          data.status = "Pending payment"
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: "reference",
      type: "text",
      unique: true,
      index: true,
      access: { create: () => false, update: () => false },
    },
    { name: "event", type: "relationship", relationTo: "events", required: true },
    { name: "ticketCategory", type: "text", required: true },
    { name: "quantity", type: "number", required: true, min: 1, max: 20 },
    { name: "contactName", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "telephone", type: "text" },
    { name: "organisation", type: "text" },
    { name: "billingAddress", type: "textarea" },
    {
      name: "paymentMethod",
      type: "select",
      required: true,
      options: ["PayFast", "Yoco", "Ozow", "EFT"],
    },
    { name: "total", type: "number", required: true, min: 0 },
    {
      name: "status",
      type: "select",
      defaultValue: "Pending payment",
      options: ["Pending payment", "Confirmed", "Cancelled", "Refunded"],
      access: { create: () => false, update: ({ req }) => req.user?.collection === "admins" },
      admin: { position: "sidebar" },
    },
  ],
}
