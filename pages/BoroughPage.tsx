import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BOROUGHS } from '../constants';
import type { Borough } from '../types';

const BoroughPage: React.FC = () => {
  const { boroughSlug } = useParams<{ boroughSlug: string }>();
  const navigate = useNavigate();
  const borough: Borough | undefined = BOROUGHS.find(b => b.slug === boroughSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (borough) {
      document.title = `Heat Pump Grants in ${borough.name} | CASA Contracts`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', `Find out about air source heat pump grants and installations in ${borough.name}. We are local experts in ${borough.name}, helping residents save money.`);
      document.querySelector('meta[name="keywords"]')?.setAttribute('content', `heat pump ${borough.name}, air source heat pump ${borough.name}, ${borough.name} grants, boiler upgrade scheme ${borough.name}, eco heating ${borough.name}`);
    }
  }, [boroughSlug, borough]);

  if (!borough) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Borough not found</h1>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">Return Home</Link>
      </div>
    );
  }
  
  const boroughSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `CASA Contracts - ${borough.name} Heat Pump Specialists`,
    "description": `Local experts for air source heat pump installations in ${borough.name}. Helping ${borough.name} residents access the £7,500 Boiler Upgrade Scheme grant.`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": borough.name,
      "addressRegion": "London",
      "addressCountry": "GB"
    },
    "provider": {
      "@type": "LocalBusiness",
      "name": "CASA Contracts"
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": borough.name
    },
    "makesOffer": {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": `Air Source Heat Pump Installation in ${borough.name}`,
        "serviceType": "Heating, Ventilation & A/C Service",
        "areaServed": {
          "@type": "AdministrativeArea",
          "name": borough.name
        }
      }
    }
  };


  const generateDynamicDescription = (borough: Borough): React.ReactNode => {
    let fullDescription = borough.description;

    if (borough.landmarks && borough.landmarks.length > 0) {
      const landmarksText = borough.landmarks.map(l => `**${l}**`).join(', ').replace(/, ([^,]*)$/, ' and $1');
      fullDescription += ` We have extensive experience working near local landmarks such as ${landmarksText}.`;
    }

    if (borough.challenges && borough.challenges.length > 0) {
      const challengesText = borough.challenges.map(c => `**${c}**`).join(', ').replace(/, ([^,]*)$/, ' and $1');
      fullDescription += ` Our team is adept at navigating the unique challenges of the area, including ${challengesText}.`;
    }
    
    const parts = fullDescription.split('**');

    return (
      <p className="text-lg text-muted-foreground leading-relaxed mb-6">
        {parts.map((part, index) =>
          index % 2 === 1 ? (
            <strong key={index} className="text-primary font-semibold">{part}</strong>
          ) : (
            part
          )
        )}
      </p>
    );
  };
  
  const dynamicDescription = generateDynamicDescription(borough);

  return (
    <div className="bg-background">
       <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(boroughSchema) }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-center mb-4">
          <div className="relative">
            <select 
              onChange={(e) => navigate(`/borough/${e.target.value}`)} 
              value={boroughSlug}
              className="appearance-none bg-secondary border-2 border-primary text-primary font-bold py-3 pl-5 pr-10 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {BOROUGHS.map(b => <option key={b.slug} value={b.slug}>{b.name}</option>)}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-primary">
              <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>
        
        <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary">Heat Pump Grants in {borough.name}</h1>
            <p className="mt-4 text-xl text-muted-foreground">£7,500 Off + 0% Finance | CASA Contracts (Local Experts)</p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
                <h2 className="text-2xl font-bold text-foreground mb-4">Your {borough.name} Heat Pump Specialists</h2>
                {dynamicDescription}
                <div className="bg-accent/10 border-l-4 border-accent p-4 rounded-r-lg">
                    <p className="font-semibold text-foreground">Local Insight: <span className="font-normal text-muted-foreground">{borough.localHook}</span></p>
                </div>

                <div className="mt-10">
                    <h3 className="text-2xl font-bold text-foreground mb-6">What Our {borough.name} Neighbours Say</h3>
                    <div className="space-y-6">
                        {borough.testimonials.map((testimonial, index) => (
                             <div key={index} className="bg-card p-6 rounded-lg border">
                                <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                                <div className="font-bold text-primary">{testimonial.author}, {testimonial.location}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="lg:col-span-2">
                <div className="sticky top-24">
                     <div className="bg-card p-8 rounded-lg shadow-lg border">
                         <h3 className="text-2xl font-bold text-center text-foreground mb-6">Get a Free Survey in {borough.name}</h3>
                         <p className="text-center text-muted-foreground mb-6">Find out your exact savings and grant eligibility. No obligation.</p>
                         <Link to="/contact" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transform transition-all duration-300 hover:shadow-lg hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-destructive text-destructive-foreground hover:bg-destructive/90 h-11 px-8 w-full text-lg">
                            Book My Free Survey Now
                         </Link>
                     </div>
                     <div className="mt-8 rounded-lg overflow-hidden shadow-lg border">
                        <iframe 
                            src={borough.mapUrl} 
                            width="100%" 
                            height="400" 
                            style={{ border: 0 }} 
                            allowFullScreen={false} 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            title={`Map of ${borough.name}`}
                        ></iframe>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BoroughPage;