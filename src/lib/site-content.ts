import { getPayloadClient } from "@/lib/payload"

export type SiteMedia = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null }
export type SiteSpeaker = {
  id: string
  name: string
  designation: string
  biography: string
  photo?: SiteMedia | string | null
  expertise?: { area: string }[] | null
  speakingExperience?: string | null
}
export type SiteEvent = {
  id: string
  title: string
  slug: string
  eventType: string
  format: string
  startDate: string
  endDate?: string | null
  venue: string
  address?: string | null
  summary: string
  description: string
  image?: SiteMedia | string | null
  speakers?: (SiteSpeaker | string)[] | null
  topics?: { topic: string }[] | null
  agenda?: { time: string; item: string }[] | null
  tickets: { name: string; price: number; availableSeats: number; description?: string | null }[]
}
export type SiteProgramme = {
  id: string
  title: string
  slug: string
  category: string
  overview: string
  objectives?: { objective: string }[] | null
  audience: string
  duration: string
  deliveryMethod: string[]
  accreditation?: string | null
}

export async function getEvents(limit = 12): Promise<SiteEvent[]> {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: "events",
    overrideAccess: false,
    depth: 2,
    limit,
    sort: "startDate",
    where: { _status: { equals: "published" } },
  })
  return result.docs as unknown as SiteEvent[]
}

export async function getProgrammes(limit = 30): Promise<SiteProgramme[]> {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: "programmes",
    overrideAccess: false,
    depth: 1,
    limit,
    sort: "_order",
    where: { _status: { equals: "published" } },
  })
  return result.docs as unknown as SiteProgramme[]
}

export async function getSpeakers(limit = 20): Promise<SiteSpeaker[]> {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: "speakers",
    overrideAccess: false,
    depth: 1,
    limit,
    sort: "name",
    where: { _status: { equals: "published" } },
  })
  return result.docs as unknown as SiteSpeaker[]
}

export function mediaUrl(media: SiteMedia | string | null | undefined, fallback: string) {
  return typeof media === "object" && media?.url ? media.url : fallback
}

export function formatEventDate(value: string) {
  return new Intl.DateTimeFormat("en-ZA", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}
