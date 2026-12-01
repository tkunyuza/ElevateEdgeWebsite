import Link from "next/link"
import Icon from "@/components/Icon"

export const dynamic = "force-static"

export default function ThankYouPage() {
  return <main className="bg-[#f5f7f6] px-5 py-24"><div className="panel mx-auto max-w-2xl p-10 text-center sm:p-16"><span className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#07979a] text-white"><Icon className="size-8" name="check" /></span><p className="eyebrow mt-8">Enquiry received</p><h1 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#071d2e]">Thank you for reaching out.</h1><p className="mt-5 leading-7 text-[#60717c]">Your request has been sent to the Elevate Edge team. We’ll respond using the details you provided.</p><Link className="btn-primary mt-8" href="/">Return home</Link></div></main>
}
