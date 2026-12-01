import Link from "next/link"
import Icon from "@/components/Icon"

export const dynamic = "force-dynamic"

export default async function ConfirmationPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  const { reference = "Pending" } = await searchParams
  return <main className="bg-[#f5f7f6] px-5 py-24"><div className="panel mx-auto max-w-3xl overflow-hidden"><div className="bg-[#071d2e] p-10 text-center text-white"><span className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#07979a]"><Icon className="size-8" name="check" /></span><p className="eyebrow mt-7 !text-[#d6ba77]">Booking created</p><h1 className="mt-3 text-4xl font-semibold tracking-[-.04em]">Your place is being secured.</h1></div><div className="p-8 sm:p-10"><div className="rounded-xl bg-[#edf5f4] p-5 text-center"><small className="block text-xs font-bold uppercase tracking-wider text-[#60717c]">Booking reference</small><strong className="mt-2 block text-2xl tracking-wider text-[#071d2e]">{reference}</strong></div><p className="mt-7 text-center leading-7 text-[#60717c]">A confirmation email and payment instructions will be sent to the address supplied. Your downloadable ticket and QR code become available once payment is confirmed.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><button className="btn-primary" type="button">Download booking summary</button><Link className="btn-secondary" href="/events">Explore more events</Link></div></div></div></main>
}
