import blogsData from "@/data/blogs.json";
import teamData from "@/data/team.json";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import FadeInUp from "@/components/motion/FadeInUp";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function LatestBlogs() {
  const latest = blogsData.slice(0, 3);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="From the Journal"
            title="Field notes from inside the work."
            subcopy="Straight-shooting breakdowns of what we're seeing across web, growth, and product work."
          />
          <Button href="/blog" variant="secondary" className="shrink-0">
            Read the journal
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latest.map((post, i) => {
            const author = teamData.find((m) => m.slug === post.author);
            return (
              <FadeInUp key={post.slug} delay={i * 0.1}>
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
      </div>
    </section>
  );
}
