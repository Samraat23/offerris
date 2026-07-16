import { notFound } from "next/navigation";
import Link from "next/link";
import blogsData from "@/data/blogs.json";
import teamData from "@/data/team.json";
import siteData from "@/data/site.json";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";

export function generateStaticParams() {
  return blogsData.map((post) => ({ slug: post.slug }));
}

function getPost(slug) {
  return blogsData.find((post) => post.slug === slug);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${siteData.name}`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = teamData.find((m) => m.slug === post.author);
  const related = blogsData.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  const fallbackRelated =
    related.length > 0 ? related : blogsData.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-gradient-to-br ${post.coverGradient} opacity-20 blur-[120px]`}
        />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8">
          <FadeInUp>
            <Badge>{post.category}</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-ink">
              {post.title}
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-bold text-bg"
                style={{ background: "linear-gradient(135deg, var(--color-violet), var(--color-cyan))" }}
              >
                {author?.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{author?.name}</p>
                <p className="text-xs text-ink-muted">
                  {formatDate(post.date)} &middot; {post.readingTime}
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <FadeInUp
            aria-hidden="true"
            className={`mb-12 h-56 w-full rounded-[2rem] bg-gradient-to-br ${post.coverGradient} md:h-72`}
          />
          <article className="flex flex-col gap-6">
            {post.content.map((paragraph, i) => (
              <FadeInUp key={i} delay={i * 0.05}>
                <p className="text-base leading-relaxed text-ink-muted md:text-lg">{paragraph}</p>
              </FadeInUp>
            ))}
          </article>

          <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-8">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 px-4 py-1.5 text-xs text-ink-muted">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="mb-10 font-display text-2xl font-semibold text-ink">More from the journal</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {fallbackRelated.map((relatedPost, i) => (
              <FadeInUp key={relatedPost.slug} delay={i * 0.08}>
                <Card
                  href={`/blog/${relatedPost.slug}`}
                  eyebrow={relatedPost.category}
                  title={relatedPost.title}
                  description={relatedPost.excerpt}
                  footer="Read article"
                  className="h-full"
                />
              </FadeInUp>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/blog" className="text-sm font-semibold text-cyan hover:underline">
              ← Back to all articles
            </Link>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
