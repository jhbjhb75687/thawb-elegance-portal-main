import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-8 text-center">
            About THAWB EL-HUSAM
          </h1>

          <div className="space-y-8 text-lg leading-relaxed">
            <div className="animate-fade-in">
              <h2 className="font-playfair text-3xl font-semibold mb-4 text-primary">
                Our Story
              </h2>
              <p className="text-muted-foreground">
                THAWB EL-HUSAM was born from a deep appreciation for Islamic tradition and a commitment
                to providing the Muslim community with clothing that reflects both faith and elegance.
                Our name, inspired by strength and honor, represents our mission to empower individuals
                through quality, modest attire.
              </p>
            </div>

            <div className="animate-fade-in">
              <h2 className="font-playfair text-3xl font-semibold mb-4 text-primary">
                Our Mission
              </h2>
              <p className="text-muted-foreground">
                We strive to create premium Islamic clothing that seamlessly blends traditional values
                with contemporary design. Each garment is carefully crafted to ensure comfort, modesty,
                and timeless style. We believe that modest fashion should never compromise on quality
                or aesthetics.
              </p>
            </div>

            <div className="animate-fade-in">
              <h2 className="font-playfair text-3xl font-semibold mb-4 text-primary">
                Our Commitment
              </h2>
              <p className="text-muted-foreground">
                At THAWB EL-HUSAM, we are committed to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-4 ml-4">
                <li>Using high-quality, sustainable fabrics</li>
                <li>Maintaining ethical production practices</li>
                <li>Honoring Islamic traditions in every design</li>
                <li>Providing exceptional customer service</li>
                <li>Building a community of faith and fashion</li>
              </ul>
            </div>

            <div className="animate-fade-in bg-muted p-8 rounded-lg">
              <h2 className="font-playfair text-3xl font-semibold mb-4 text-center">
                Our Values
              </h2>
              <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="text-center">
                  <h3 className="font-semibold text-xl mb-2 text-primary">Faith</h3>
                  <p className="text-muted-foreground">
                    Rooted in Islamic principles and values
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-xl mb-2 text-primary">Quality</h3>
                  <p className="text-muted-foreground">
                    Premium materials and craftsmanship
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-xl mb-2 text-primary">Elegance</h3>
                  <p className="text-muted-foreground">
                    Timeless designs with modern sophistication
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
