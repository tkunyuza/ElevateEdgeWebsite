"use server"

import { redirect } from "next/navigation"
import { getPayloadClient } from "@/lib/payload"

function requiredText(formData: FormData, key: string, max = 2000) {
  const value = formData.get(key)
  if (typeof value !== "string" || !value.trim() || value.length > max) {
    throw new Error(`Please provide a valid ${key}.`)
  }
  return value.trim()
}

function optionalText(formData: FormData, key: string, max = 500) {
  const value = formData.get(key)
  if (typeof value !== "string" || !value.trim()) return undefined
  if (value.length > max) throw new Error(`${key} is too long.`)
  return value.trim()
}

function email(formData: FormData) {
  const value = requiredText(formData, "email", 254)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) throw new Error("Please provide a valid email address.")
  return value
}

export async function submitEnquiry(formData: FormData) {
  const type = requiredText(formData, "type", 40)
  if (!["General enquiry", "Corporate training", "Speaker enquiry"].includes(type)) throw new Error("Invalid enquiry type.")
  const payload = await getPayloadClient()
  await payload.create({
    collection: "enquiries",
    overrideAccess: false,
    data: {
      type: type as "General enquiry" | "Corporate training" | "Speaker enquiry",
      organisation: optionalText(formData, "organisation"),
      contactName: requiredText(formData, "contactName", 120),
      email: email(formData),
      telephone: optionalText(formData, "telephone", 40),
      industry: optionalText(formData, "industry", 120),
      employeeCount: Number(optionalText(formData, "employeeCount", 6)) || undefined,
      requirements: requiredText(formData, "requirements", 4000),
      preferredTopics: optionalText(formData, "preferredTopics", 500),
      preferredDate: optionalText(formData, "preferredDate", 40),
      location: optionalText(formData, "location", 200),
    },
  })
  redirect("/thank-you")
}

export async function submitBooking(formData: FormData) {
  const payload = await getPayloadClient()
  const eventId = requiredText(formData, "eventId", 100)
  const ticketCategory = requiredText(formData, "ticketCategory", 100)
  const quantity = Number(requiredText(formData, "quantity", 2))
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new Error("Choose between 1 and 20 tickets.")
  const event = await payload.findByID({ collection: "events", id: eventId, overrideAccess: false, depth: 0 })
  const ticket = event.tickets?.find((option) => option.name === ticketCategory)
  if (!ticket || ticket.availableSeats < quantity) throw new Error("This ticket option is not available in the requested quantity.")
  const paymentMethod = requiredText(formData, "paymentMethod", 30)
  if (!["PayFast", "Yoco", "Ozow", "EFT"].includes(paymentMethod)) throw new Error("Invalid payment method.")
  const created = await payload.create({
    collection: "bookings",
    overrideAccess: false,
    data: {
      event: event.id,
      ticketCategory,
      quantity,
      contactName: requiredText(formData, "contactName", 120),
      email: email(formData),
      telephone: optionalText(formData, "telephone", 40),
      organisation: optionalText(formData, "organisation", 150),
      billingAddress: optionalText(formData, "billingAddress", 500),
      paymentMethod: paymentMethod as "PayFast" | "Yoco" | "Ozow" | "EFT",
      total: ticket.price * quantity,
    },
  })
  redirect(`/booking/confirmation?reference=${encodeURIComponent(created.reference ?? "Pending")}`)
}
