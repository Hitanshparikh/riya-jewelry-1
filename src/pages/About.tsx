import { Helmet } from "react-helmet-async";

const About = () => {
  const title = "About Riya Jewelry | Premium Imitation Jewelry";
  const description = "Discover our story and curated selection of premium imitation jewelry in Artesia, CA.";

  return (
    <main className="container mx-auto min-h-screen px-4 py-10 animate-fade-in">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/about" />
      </Helmet>

      <h1 className="mb-6 text-3xl font-semibold">About Riya Jewelry</h1>
      <section className="grid items-center gap-8 md:grid-cols-2">
        <article>
          <p className="text-muted-foreground">
            Riya Jewelry is your destination for premium imitation jewelry with a luxurious look and feel—without the premium price.
            We curate elegant pieces for weddings, parties, and everyday style with modern, 2077-inspired aesthetics.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted-foreground">
            <li>Premium imitation jewelry</li>
            <li>Gold-plated & rhodium finishes</li>
            <li>Bridal & party sets</li>
            <li>Hypoallergenic options</li>
          </ul>
        </article>
        <figure className="overflow-hidden rounded-2xl">
          <img src="/src/assets/showcase-2.jpg" alt="Imitation jewelry showcase close-up" loading="lazy" className="h-full w-full object-cover" />
        </figure>
      </section>
    </main>
  );
};

export default About;
