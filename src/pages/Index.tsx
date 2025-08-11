import { Helmet } from "react-helmet-async";
import Hero from "@/components/Hero";
import Gallery3D from "@/components/Gallery3D";
import MapEmbed from "@/components/MapEmbed";
import Reviews from "@/components/Reviews";
import img1 from "@/assets/showcase-1.jpg";
import img2 from "@/assets/showcase-2.jpg";
import img3 from "@/assets/showcase-3.jpg";
import img4 from "@/assets/showcase-4.jpg";
import img5 from "@/assets/showcase-5.jpg";
import img6 from "@/assets/showcase-6.jpg";

const Index = () => {
  const title = "Riya Jewelry | Premium Imitation Jewelry & 3D Gallery";
  const description = "Premium imitation jewelry in Artesia, CA. Visit 18609 Pioneer Blvd. Open Tue–Sun.";
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: 'Riya Jewelry',
    image: '/src/assets/hero-jewelry.jpg',
    telephone: '+17149097528',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '18609 Pioneer blvd',
      addressLocality: 'Artesia',
      addressRegion: 'CA',
      postalCode: '90701',
      addressCountry: 'US'
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '00:00', closes: '00:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '11:00', closes: '19:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '11:00', closes: '19:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '11:00', closes: '19:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '11:00', closes: '19:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '11:00', closes: '19:30' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '11:00', closes: '19:30' }
    ],
    url: '/',
  };

  const showcase = [img1, img2, img3, img4, img5, img6];

  return (
    <main className="container mx-auto min-h-screen px-4 py-10">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Hero />
      <Gallery3D />

      <section className="mt-16 animate-fade-in">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-semibold">Signature Pieces</h2>
          <p className="text-muted-foreground">Less words, more brilliance.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {showcase.map((src, i) => (
            <figure key={i} className="group overflow-hidden rounded-2xl">
              <img
                src={src}
                alt={`Signature jewelry ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
        <div className="mt-6 text-center">
          <a href="/instagram" className="story-link">See more on Instagram</a>
        </div>
      </section>

      <section className="mt-16 animate-fade-in">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <article>
            <h2 className="text-3xl font-semibold">Premium Imitation Jewelry</h2>
            <p className="mt-2 text-muted-foreground">
              Luxurious look, lightweight comfort. Curated designs for weddings, parties, and everyday elegance—crafted with quality
              finishes and durable plating for lasting shine.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
              <li>Bridal & party sets</li>
              <li>Necklaces & chokers</li>
              <li>Bangles & bracelets</li>
              <li>Earrings & jhumkas</li>
            </ul>
            <div className="mt-6">
              <a href="/collections" className="story-link">Explore Collections</a>
            </div>
          </article>
          <figure className="overflow-hidden rounded-2xl">
            <img src={img4} alt="Styled imitation jewelry display" loading="lazy" className="h-full w-full object-cover" />
          </figure>
        </div>
      </section>


      <Reviews />
      <MapEmbed />

      <footer className="mt-16 rounded-2xl border p-6 text-center">
        <div className="mb-2 text-sm text-muted-foreground">Call / WhatsApp</div>
        <a href="https://wa.me/17149097528" className="text-lg font-medium story-link">+1 714-909-7528</a>
      </footer>
    </main>
  );
};

export default Index;
