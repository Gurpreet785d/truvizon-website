import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { posts, formatDate, type Post } from "@/lib/posts";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { toneClass } from "@/lib/tone";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} data-reveal className="group block">
      <div className="overflow-hidden rounded-3xl">
        <div className={`relative grid h-[260px] place-items-end p-6 transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] ${toneClass[post.tone]}`}>
          {post.cover ? (
            <Image src={post.cover.src} alt={post.cover.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
          ) : (
            <>
              <span aria-hidden className="absolute right-6 top-6 font-display text-[110px] font-extrabold leading-[0.8] tracking-[-0.06em] opacity-20">{post.category[0]}</span>
              <span className="sr-only">Article cover</span>
            </>
          )}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3 text-[13px] font-medium text-ink-muted">
        <span className="rounded-full bg-lavender px-3 py-1.5 text-brand-deep">{post.category}</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="mt-3.5 font-display text-2xl font-bold leading-tight tracking-[-0.02em] transition-colors group-hover:text-brand">{post.title}</h3>
      <span className="mt-3.5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
        Read article <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
      </span>
    </Link>
  );
}

export function BlogSection() {
  return (
    <section aria-labelledby="insights-title" className="bg-surface-alt section-y">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Ideas worth sharing" title={<span id="insights-title">A little perspective<br />goes a long way.</span>} />
          <Button href="/blog" variant="ghost">All insights</Button>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
