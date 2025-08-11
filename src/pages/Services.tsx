import { Helmet } from "react-helmet-async";
import { Gem, Wrench, Shield } from "lucide-react";

const services = [
  { icon: Gem, title: "Bridal & Party Sets", desc: "Statement sets with luxurious finishes and modern designs." },
  { icon: Wrench, title: "Necklaces & Chokers", desc: "Elegant styles from delicate chains to bold chokers." },
  { icon: Shield, title: "Bangles & Bracelets", desc: "Classic bangles and contemporary bracelets to stack and style." },
];

const Services = () => {
  const title = "Offerings | Riya Jewelry";
  const description = "Premium imitation jewelry in Artesia, CA — bridal sets, necklaces, bangles, earrings.";

  return (
    <main className="container mx-auto min-h-screen px-4 py-10 animate-fade-in">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/services" />
      </Helmet>

      <h1 className="mb-6 text-3xl font-semibold">What We Offer</h1>
      <section className="grid gap-6 md:grid-cols-3">
        {services.map(({ icon: Icon, title, desc }) => (
          <article key={title} className="rounded-2xl border p-6 transition-shadow hover:shadow-lg">
            <Icon className="mb-3 h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </article>
        ))}
      </section>
    </main>
  );
};

export default Services;
