import blogsData from "@/data/blogs.json";
import teamData from "@/data/team.json";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import FadeInUp from "@/components/motion/FadeInUp";
import ContactCta from "@/components/sections/ContactCta";

export const metadata = {
  title: "Blog",
  description: "Field notes on web design, growth marketing, and product strategy from the Pulseforge team.",
};

const POSTS_PER_PAGE = 6;

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default async function BlogPage({ searchParams }) {
  const params = await searchParams;
  const categoryFilter = params?.category || "all";
  const page = Number(params?.page) || 1;

  const categories = ["all", ...new Set(blogsData.map((post) => post.category))];

  const filtered =
    categoryFilter === "all" ? blogsData : blogsData.filter((post) => post.category === categoryFilter);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const paginated = filtered.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  return (
    <>
      <section className="relative overflow-hidden pt-40 pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-0 h-96 w-96 rounded-full bg-magenta/15 blur-[120px]"
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
          <FadeInUp>
            <Badge className="mx-auto">The Journal</Badge>
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.02] tracking-tight text-ink">
              Straight talk on design, growth, and code.
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              No gated ebooks, no filler. Just what we&apos;re actually seeing across client work.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <FadeInUp className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <a
                key={category}
                href={category === "all" ? "/blog" : `/blog?category=${encodeURIComponent(category)}`}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium capitalize transition-colors ${
                  category === categoryFilter
                    ? "border-cyan/60 bg-cyan/10 text-cyan"
                    : "border-white/10 text-ink-muted hover:border-white/25 hover:text-ink"
                }`}
              >
                {category}
              </a>
            ))}
          </FadeInUp>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginated.map((post, i) => {
              const author = teamData.find((m) => m.slug === post.author);
              return (
                <FadeInUp key={post.slug} delay={i * 0.06}>
                  <Card
                    href={`/blog/${post.slug}`}
                    eyebrow={post.category}
                    title={post.title}
                    description={post.excerpt}
                    footer="Read article"
                    className="h-full"
                  >
                    <div
                      aria-hidden="true"
                      className={`mb-5 mt-1 h-32 w-full rounded-2xl bg-gradient-to-br ${post.coverGradient}`}
                    />
                    <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
                      <span>{author?.name}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{formatDate(post.date)}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </Card>
                </FadeInUp>
              );
            })}
          </div>

          {paginated.length === 0 && (
            <p className="mt-16 text-center text-sm text-ink-muted">No posts in this category yet.</p>
          )}

          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center gap-3">
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                const href =
                  categoryFilter === "all"
                    ? `/blog?page=${pageNum}`
                    : `/blog?category=${encodeURIComponent(categoryFilter)}&page=${pageNum}`;
                return (
                  <a
                    key={pageNum}
                    href={href}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-medium transition-colors ${
                      pageNum === currentPage
                        ? "border-cyan/60 bg-cyan/10 text-cyan"
                        : "border-white/10 text-ink-muted hover:border-white/25 hover:text-ink"
                    }`}
                  >
                    {pageNum}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
