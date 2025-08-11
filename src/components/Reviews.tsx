import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sophia R.",
    text:
      "Exquisite designs and exceptional service. The diamonds sparkle like nothing I've seen!",
    rating: 5,
  },
  {
    name: "Arjun P.",
    text:
      "A true luxury experience. Loved the attention to detail and the stunning craftsmanship.",
    rating: 5,
  },
  {
    name: "Maya C.",
    text:
      "The showroom is beautiful and the 3D gallery made choosing a piece effortless.",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <section className="mt-16">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-semibold">What Our Clients Say</h2>
        <p className="text-muted-foreground">
          Based on Google reviews — <a className="story-link" href="https://maps.app.goo.gl/6v4pnPAL5hn6DLKE7" target="_blank" rel="noreferrer">see more</a>
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => (
          <article key={i} className="glass-card rounded-2xl p-6">
            <div className="mb-3 flex items-center gap-1 text-accent">
              {Array.from({ length: r.rating }).map((_, idx) => (
                <Star key={idx} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <p className="mb-4 text-base leading-relaxed text-foreground/90">“{r.text}”</p>
            <div className="text-sm text-muted-foreground">— {r.name}</div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
