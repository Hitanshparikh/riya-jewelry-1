import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-jewelry.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden rounded-2xl shadow-elegant">
      <img
        src={heroImage}
        alt="Luxury diamond and gold jewelry on soft nude background"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/10 to-background/40" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 py-20 text-center">
        <div className="glass-card mx-auto max-w-3xl rounded-2xl px-8 py-10 animate-enter">
          <h1 className="mb-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Riya Jewelry
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Premium imitation jewelry — bridal sets, necklaces, bangles, earrings. Explore our 3D gallery and visit our Artesia showroom.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#gallery" className="hover-scale">
              <Button variant="hero" size="lg" aria-label="View 3D Gallery">
                View 3D Gallery
              </Button>
            </a>
            <a
              href="https://wa.me/17149097528"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-scale"
            >
              <Button variant="hero" size="lg" aria-label="Chat on WhatsApp">
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
