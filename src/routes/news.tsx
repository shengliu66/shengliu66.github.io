import { createFileRoute } from "@tanstack/react-router";
import { news } from "@/lib/news";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News — Sheng Liu" },
      {
        name: "description",
        content:
          "Latest news from Sheng Liu: papers, awards, invited talks, workshops, and academic service.",
      },
      { property: "og:title", content: "News — Sheng Liu" },
      {
        property: "og:description",
        content:
          "Research highlights, awards, invited talks, and academic service.",
      },
    ],
  }),
  component: News,
});

function News() {
  return (
    <div className="fade-up space-y-16">
      <header>
        <h1 className="font-display italic">Latest News</h1>
      </header>

      {news.map((group) => (
        <section key={group.year}>
          <h2 className="eyebrow mb-8 border-b border-[var(--rule)] pb-2">
            {group.year}
          </h2>

          <ul className="space-y-7">
            {group.items.map((item, i) => {
              const highlight = item.highlight ?? "";
              const index = highlight
                ? item.text.indexOf(highlight)
                : -1;

              return (
                <li key={i} className="group flex gap-8">
                  <span className="meta w-16 shrink-0 pt-1">
                    {group.year}.{item.date}
                  </span>

                  <p className="text-[15px] leading-normal text-foreground/90 transition-colors group-hover:text-foreground">
                    {index === -1 ? (
                      item.text
                    ) : (
                      <>
                        {item.text.slice(0, index)}

                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-foreground hover:underline underline-offset-4"
                          >
                            {highlight}
                          </a>
                        ) : (
                          <strong className="font-semibold text-foreground">
                            {highlight}
                          </strong>
                        )}

                        {item.text.slice(index + highlight.length)}
                      </>
                    )}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}