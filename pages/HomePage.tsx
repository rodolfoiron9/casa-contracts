import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS, GRANTS } from '../constants';
import SavingsCalculator from '../components/SavingsCalculator';

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "CASA Contracts",
  "image": "https://placehold.co/40x40/052960/ffffff?text=CASA",
  "url": "https://www.casacontracts.london/", // Assuming a production URL
  "telephone": "+442012345678", // Placeholder
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Eco Way",
    "addressLocality": "London",
    "postalCode": "E1 7AA",
    "addressCountry": "GB"
  },
  "description": "London's premier experts in eco-friendly air source heat pump installations. We help homeowners access the £7,500 Boiler Upgrade Scheme grant and save on energy bills.",
  "makesOffer": {
    "@type": "Offer",
    "itemOffered": {
      "@type": "Service",
      "name": "Air Source Heat Pump Installation",
      "serviceType": "Heating, Ventilation & A/C Service",
      "description": "Professional installation of high-efficiency air source heat pumps in London, eligible for the £7,500 government grant.",
      "areaServed": {
        "@type": "City",
        "name": "London"
      }
    }
  }
};

const Hero = () => (
  <div className="bg-primary">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center py-24 md:py-32">
        <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight">
          £7,500 Off Heat Pumps in London?
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-primary-foreground/80">
          We've helped over 1,200 London homeowners claim government grants. Check your eligibility in 30 seconds.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#calculator" className="inline-block bg-accent text-accent-foreground font-bold py-3 px-8 rounded-md text-lg hover:bg-accent/90 transform transition-all duration-300 hover:shadow-lg hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            Check My Eligibility
          </a>
          <Link to="/contact" className="inline-block bg-transparent border-2 border-primary-foreground text-primary-foreground font-bold py-3 px-8 rounded-md text-lg hover:bg-primary-foreground/20 transform transition-all duration-300 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            Book Free Survey
          </Link>
        </div>
      </div>
    </div>
  </div>
);

const GrantsSection = () => (
    <div className="py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Unlock Government Funding For Your Heat Pump</h2>
                <p className="mt-4 text-lg text-muted-foreground">The UK Government is offering significant grants to help homeowners switch to greener heating. Find out which one you could be eligible for.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {GRANTS.map((grant) => (
                    <div key={grant.name} className="bg-card p-8 rounded-lg border shadow-sm flex flex-col">
                        <h3 className="text-2xl font-bold text-primary mb-2">{grant.name}</h3>
                        <p className="text-5xl font-extrabold text-destructive mb-4">{grant.amount}</p>
                        <p className="text-card-foreground/80 mb-6 flex-grow">{grant.description}</p>
                        
                        <div className="mb-6">
                            <h4 className="font-bold text-card-foreground mb-2">Who's eligible?</h4>
                            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                                {grant.eligibility.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="mt-auto">
                           <a href={grant.ctaLink.startsWith('#/') ? grant.ctaLink : `#${grant.ctaLink}`} className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transform transition-all duration-300 hover:shadow-lg hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full">
                                {grant.ctaText}
                           </a>
                        </div>
                    </div>
                ))}
            </div>
             <p className="text-center mt-12 text-muted-foreground">Grant details are subject to change and depend on official government scheme rules. We handle the application process for you.</p>
        </div>
    </div>
);


const TestimonialsSection = () => (
  <div className="py-20 bg-secondary">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Trusted by London Homeowners</h2>
        <p className="mt-4 text-lg text-muted-foreground">Real stories, real savings. Here's what our customers say.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TESTIMONIALS.map((testimonial, index) => (
          <div key={index} className="bg-card p-8 rounded-lg border shadow-sm">
            <p className="text-muted-foreground mb-6">"{testimonial.quote}"</p>
            <div className="font-bold text-card-foreground">{testimonial.author}</div>
            <div className="text-sm text-accent">{testimonial.location}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ServicesSection = () => (
    <div className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Your Complete Eco-Home Solution</h2>
          <p className="mt-4 text-lg text-muted-foreground">From heating to charging, we provide expert installations for a sustainable future.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.title} className="bg-card p-6 rounded-lg text-center border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="flex justify-center items-center mb-4 h-10">{service.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
);

const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = "CASA Contracts | London's Heat Pump & Grant Specialists";
    document.querySelector('meta[name="description"]')?.setAttribute('content', "Get a £7,500 government grant for an air source heat pump in London. We've helped 1,200+ homeowners save on energy bills. Check eligibility now.");
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', "air source heat pumps london, heat pump grant, boiler upgrade scheme, eco4, london heating engineer, renewable energy london");
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <Hero />
      <div id="calculator">
        <SavingsCalculator />
      </div>
      <ServicesSection />
      <GrantsSection />
      <TestimonialsSection />
    </>
  );
};

export default HomePage;