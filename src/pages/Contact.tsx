import { Helmet } from "react-helmet-async";
import MapEmbed from "@/components/MapEmbed";

const Contact = () => {
  const title = "Contact | Riya Jewelry";
  const description = "Visit our Artesia store or reach us via WhatsApp for product availability and pricing.";

  return (
    <main className="container mx-auto min-h-screen px-4 py-10 animate-fade-in">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <h1 className="mb-6 text-3xl font-semibold">Contact Us</h1>

      <section className="grid gap-8 md:grid-cols-2">
        <article className="rounded-2xl border p-6">
          <h2 className="text-lg font-semibold">Showroom</h2>
          <p className="mt-2 text-muted-foreground">18609 Pioneer blvd, Artesia CA 90701</p>
          <div className="mt-4">
            <div className="text-sm text-muted-foreground">Hours</div>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>Mon — Closed</li>
              <li>Tue–Sun — 11:00 am – 07:30 pm</li>
            </ul>
          </div>
          <div className="mt-4">
            <a href="https://wa.me/17149097528" className="story-link text-primary">Chat on WhatsApp: +1 714-909-7528</a>
          </div>
        </article>
        <div>
          <MapEmbed />
        </div>
      </section>
    </main>
  );
};

export default Contact;
