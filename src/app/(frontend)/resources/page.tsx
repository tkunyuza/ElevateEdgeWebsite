import Link from "next/link"
import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"

export const dynamic = "force-static"

const resources = [
  ["Guide", "Five questions to ask before commissioning workplace training", "A practical briefing guide for HR and learning leaders."],
  ["Checklist", "Planning an effective employee relations workshop", "Set clear outcomes, prepare the right people and create follow-through."],
  ["Insight", "Why leadership learning must move beyond the classroom", "Design development that changes daily behaviour and decision-making."],
]

export default function ResourcesPage() {
  return <main><PageHero eyebrow="Resources & insights" title="Useful thinking for better workplace decisions." copy="Explore practical guides, event resources and professional insights from Elevate Edge. New content will be added as modules and events are published." /><section className="bg-[#f5f7f6] py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-6 md:grid-cols-3">{resources.map(([type,title,copy],index)=><article className="panel flex min-h-[340px] flex-col p-7" key={title}><div className="flex items-center justify-between"><span className="eyebrow">{type}</span><span className="text-sm font-black text-[#d6ba77]">0{index+1}</span></div><h2 className="mt-16 text-2xl font-semibold tracking-[-.035em] text-[#071d2e]">{title}</h2><p className="mt-4 text-sm leading-7 text-[#60717c]">{copy}</p><span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-extrabold text-[#07979a]">Coming soon <Icon className="size-4" name="arrow" /></span></article>)}</div><div className="mt-12 rounded-[2rem] bg-[#d6ba77] p-8 sm:p-12"><h2 className="text-3xl font-semibold tracking-[-.04em] text-[#071d2e]">Looking for something specific?</h2><p className="mt-3 max-w-2xl text-[#071d2e]/70">Ask about event materials, programme outlines or a tailored learning proposal.</p><Link className="btn-primary mt-6 !bg-[#071d2e]" href="/contact">Contact the team</Link></div></div></section></main>
}
