import { Helmet } from "react-helmet-async";
import img1 from "@/assets/showcase-1.jpg";
import img2 from "@/assets/showcase-2.jpg";
import img3 from "@/assets/showcase-3.jpg";
import img4 from "@/assets/showcase-4.jpg";
import img5 from "@/assets/showcase-5.jpg";
import img6 from "@/assets/showcase-6.jpg";

const Collections = () => {
  const title = "Collections | Riya Jewelry";
  const description = "Browse premium imitation jewelry collections: bridal sets, necklaces, bangles, earrings.";
  const gallery = [img1, img2, img3, img4, img5, img6, img1, img2, img3, img4, img5, img6];

  return (
    <main className="container mx-auto min-h-screen px-4 py-10 animate-fade-in">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/collections" />
      </Helmet>

      <h1 className="mb-6 text-3xl font-semibold">Collections</h1>
      <p className="mb-8 text-muted-foreground">Minimal words, maximal brilliance.</p>

      <div className="grid gap-4 md:grid-cols-3">
        {gallery.map((src, i) => (
          <figure key={i} className="group overflow-hidden rounded-2xl">
            <img src={src} alt={`Collection piece ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </figure>
        ))}
      </div>
    </main>
  );
};

export default Collections;
