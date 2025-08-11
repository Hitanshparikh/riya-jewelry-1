const MapEmbed = () => {
  const address = encodeURIComponent("18609 Pioneer blvd, Artesia CA 90701");
  const mapSrc = `https://www.google.com/maps?q=${address}&output=embed`;
  return (
    <section className="relative mt-16 rounded-2xl">
      <div className="glass-card overflow-hidden rounded-2xl p-0">
        <div className="relative h-[420px] w-full">
          <iframe
            title="Riya Jewelry - Map"
            aria-label="Interactive map showing Riya Jewelry location"
            src={mapSrc}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col items-center justify-between gap-3 p-6 md:flex-row">
          <div>
            <h3 className="text-xl font-medium">Visit Our Showroom</h3>
            <p className="text-muted-foreground">18609 Pioneer blvd, Artesia CA 90701</p>
          </div>
          <div className="text-sm text-muted-foreground">
            <span>Open Hours:</span>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-left">
              <li>Mon: Closed</li>
              <li>Tue: 11:00 am – 07:30 pm</li>
              <li>Wed: 11:00 am – 07:30 pm</li>
              <li>Thu: 11:00 am – 07:30 pm</li>
              <li>Fri: 11:00 am – 07:30 pm</li>
              <li>Sat: 11:00 am – 07:30 pm</li>
              <li>Sun: 11:00 am – 07:30 pm</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapEmbed;
