import { PageHero } from "./PageHero";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ label: title }]} title={title} lead={`Last updated ${updated}`} />
      <article className="container-x py-16 lg:py-24">
        <div className="prose-tv mx-auto max-w-[760px]">
          <p className="!mt-0 rounded-2xl bg-lavender p-5 !text-base text-brand-deep">This is a starting template. Please have it reviewed by a qualified legal professional before launch.</p>
          {sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p, i) => <p key={i}>{p}</p>)}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
