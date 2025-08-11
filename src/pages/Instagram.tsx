import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import img1 from "@/assets/showcase-1.jpg";
import img2 from "@/assets/showcase-2.jpg";
import img3 from "@/assets/showcase-3.jpg";
import img4 from "@/assets/showcase-4.jpg";
import img5 from "@/assets/showcase-5.jpg";
import img6 from "@/assets/showcase-6.jpg";

const Instagram = () => {
  const items = [img1, img2, img3, img4, img5, img6];
  const title = "Instagram Gallery – Riya Jewelry";
  const description = "See our latest jewelry highlights. Follow us on Instagram for daily sparkle.";

  return (
    <main className="container mx-auto min-h-screen px-4 py-10">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/instagram" />
      </Helmet>

      <header className="mb-8 text-center">
        <h1 className="text-4xl font-semibold">Instagram Highlights</h1>
        <p className="mt-2 text-muted-foreground">
          Follow us for new drops, behind the scenes and more shimmer.
        </p>
      </header>

      <section className="glass-card rounded-2xl p-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {items.map((src, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl">
              <img
                src={src}
                alt={`Luxury jewelry ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-center gap-4">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="hover-scale"
          >
            <Button variant="hero" size="lg">Follow on Instagram</Button>
          </a>
          <a href="/" className="story-link">Back to Home</a>
        </div>
      </section>
    </main>
  );
};

export default Instagram;
