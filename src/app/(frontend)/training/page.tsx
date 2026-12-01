import Link from "next/link"
import Icon from "@/components/Icon"
import { PageHero } from "@/components/SiteShell"
import { getProgrammes } from "@/lib/site-content"

export const dynamic = "force-static"

export default async function TrainingPage() {
  const programmes = await getProgrammes()
  const categories = [...new Set(programmes.map((programme) => programme.category))]

  return (
    <main>
      <PageHero eyebrow="Training & development" title="Build skills that change how work gets done." copy="Explore practical learning programmes for leaders, managers, HR teams and employees. Every module can be delivered on-site, virtually or as part of a tailored development journey." />
      <section className="bg-[#f5f7f6] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-[#071d2e] px-4 py-2 text-xs font-bold text-white">All programmes</span>
            {categories.map((category) => <span className="rounded-full border border-[#102d3d]/15 bg-white px-4 py-2 text-xs font-bold text-[#60717c]" key={category}>{category}</span>)}
          </div>
          {programmes.length ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {programmes.map((programme, index) => (
                <article className="panel flex min-h-[420px] flex-col p-7 transition hover:-translate-y-1 hover:shadow-xl" key={programme.id}>
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-[#edf5f4] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#07979a]">{programme.category}</span>
                    <span className="text-sm font-extrabold text-[#d6ba77]">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-8 text-2xl font-semibold tracking-[-.035em] text-[#071d2e]">{programme.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#60717c]">{programme.overview}</p>
                  <div className="mt-auto grid gap-3 border-t border-[#102d3d]/10 pt-6 text-xs font-bold text-[#3c4d58]">
                    <span className="flex items-center gap-2"><Icon className="size-4 text-[#07979a]" name="clock" />{programme.duration}</span>
                    <span className="flex items-center gap-2"><Icon className="size-4 text-[#07979a]" name="users" />{programme.audience}</span>
                  </div>
                  <Link className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#07979a]" href={`/corporate-training?programme=${programme.slug}`}>Enquire about this programme <Icon className="size-4" name="arrow" /></Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="panel mt-10 p-12 text-center"><h2 className="text-2xl font-bold">Programme catalogue coming soon</h2><p className="mt-3 text-[#60717c]">Tell us what your organisation needs and we’ll recommend a tailored learning path.</p></div>
          )}
        </div>
      </section>
    </main>
  )
}
