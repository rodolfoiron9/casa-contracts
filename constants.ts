import type { Service, Testimonial, BlogPost, Borough, Grant } from './types';
import React from 'react';

export const NAV_LINKS = [
  { name: 'Home', href: '#/' },
  { name: 'London Boroughs', href: '#/borough/hackney' },
  { name: 'Blog', href: '#/blog' },
  { name: 'Contact Us', href: '#/contact' },
];

// FIX: Replaced JSX with React.createElement to be compatible with .ts files.
// JSX syntax is not allowed in .ts files, only in .tsx files.
// Using React.createElement produces the same JSX.Element output without syntax errors.
export const SERVICES: Service[] = [
  {
    title: 'Air Source Heat Pumps',
    description: 'Ultra-efficient heating systems that lower your bills and carbon footprint. Qualify for government grants up to £7,500.',
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-8 h-8 text-primary" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.25 12l8.954-8.955a.75.75 0 011.06 0l8.955 8.955V21a.75.75 0 01-.75.75H3a.75.75 0 01-.75-.75V12z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", stroke: "hsl(var(--accent))", d: "M6.75 12a5.25 5.25 0 0110.5 0" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", stroke: "hsl(var(--accent))", d: "M6.75 15.75a5.25 5.25 0 0110.5 0" }))
  },
  {
    title: 'Solar Panel Installation',
    description: 'Generate your own clean electricity, reduce reliance on the grid, and enjoy long-term savings on your energy bills.',
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-8 h-8 text-primary" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", stroke: "hsl(var(--accent))", d: "M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-1.5-3.75l-1.5-1.5" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.25 14.25h19.5m-19.5 0v.25c0 .966.784 1.75 1.75 1.75h16c.966 0 1.75-.784 1.75-1.75v-.25m-19.5 0a1.75 1.75 0 00-1.75 1.75v3.5c0 .966.784 1.75 1.75 1.75h16c.966 0 1.75-.784 1.75-1.75v-3.5a1.75 1.75 0 00-1.75-1.75" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6.75 17.25h.008v.008h-.008v-.008zm4.5 0h.008v.008h-.008v-.008zm4.5 0h.008v.008h-.008v-.008z" }))
  },
  {
    title: 'Boiler Replacements',
    description: 'Upgrade your old, inefficient boiler to a modern, A-rated system for better performance and lower running costs.',
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-8 h-8 text-primary" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 21a9 9 0 007.5-13.437A9 9 0 004.5 7.563 9 9 0 0012 21z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", stroke: "hsl(var(--accent))", d: "M12 15.75a3 3 0 01-3-3c0-1.657 1.343-3 3-3s3 1.343 3 3c0 1.657-1.343 3-3 3z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", stroke: "hsl(var(--accent))", d: "M10.5 12.75s.75-1.5 1.5-1.5 1.5 1.5 1.5 1.5" }))
  },
  {
    title: 'EV Charging Points',
    description: 'Conveniently charge your electric vehicle at home with a professionally installed charging station. Future-proof your property.',
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-8 h-8 text-primary" }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25z" }), React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", stroke: "hsl(var(--accent))", d: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" }))
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "CASA cut my bills by £900/yr – they saved me from a winter crisis! The whole process was seamless and the team was incredibly professional.",
    author: "Sarah M.",
    location: "Croydon"
  },
  {
    quote: "I was skeptical about getting a heat pump for my Victorian terrace, but CASA handled everything, including the planning questions. It's the best home improvement I've ever made.",
    author: "David L.",
    location: "Walthamstow"
  },
  {
    quote: "The grant application seemed daunting, but CASA's team made it ridiculously easy. We got the full £7,500 off. Can't recommend them enough!",
    author: "Priya K.",
    location: "Hackney"
  }
];

export const BLOG_POSTS: BlogPost[] = [
    {
      slug: 'eco4-grant-success-london',
      title: 'ECO4 Grant Success in London: How We Got Maria £7,500 for Her Heat Pump',
      metaDescription: 'ECO4 grants in London: Eligibility, deadlines & how to claim £7,500. We’ve helped 1,247 Londoners – here’s your step-by-step guide.',
      author: 'CASA Contracts Team',
      date: 'October 26, 2023',
      imageUrl: 'https://placehold.co/800x400/052960/ffffff?text=eco4-grant-success-london.webp',
      tags: ['Grants', 'ECO4', 'London', 'Success Story'],
      content: [
        { type: 'paragraph', text: 'Navigating the world of government grants can feel like a maze. But for Maria, a homeowner in Brixton, it led to a £7,500 discount on a brand new, high-efficiency air source heat pump. Here’s how we made it happen and what you need to know to do the same.'},
        { type: 'heading', text: '3 Things Londoners Miss That Deny ECO4 Claims'},
        { type: 'list', text: [
          'Incorrect Property Assessment: Your home\'s Energy Performance Certificate (EPC) rating is critical. We ensure it\'s up-to-date and accurate before applying.',
          'Missing Council-Specific Paperwork: Some London boroughs have additional requirements. We handle all the local nuances for you.',
          'Not Choosing a TrustMark Registered Installer: The grant is only valid if a certified installer like CASA Contracts does the work.'
        ]},
        { type: 'heading', text: 'How Maria (Brixton) Got £7,500 + £0 Upfront Cost'},
        { type: 'paragraph', text: 'Maria\'s old boiler was inefficient and costing her a fortune. After a free home survey, we determined she was eligible for the full ECO4 grant. We handled 100% of the paperwork. Combined with our flexible financing, Maria got her new system installed with no upfront payment, and her monthly energy savings now more than cover the finance cost!'},
        { type: 'paragraph', text: 'Ready to see if you qualify? Use our free, instant grant checker on our homepage!'},
      ]
    },
    {
        slug: 'heat-pumps-victorian-homes',
        title: 'Will a Heat Pump Work in My London Victorian Terrace?',
        metaDescription: 'The definitive guide to installing air source heat pumps in older London properties. Busting myths about insulation, radiators, and efficiency.',
        author: 'John Carter, Lead Engineer',
        date: 'October 22, 2023',
        imageUrl: 'https://placehold.co/800x400/052960/ffffff?text=heat-pumps-victorian-homes.webp',
        tags: ['Technology', 'Victorian Homes', 'London', 'Installation'],
        content: [
          { type: 'paragraph', text: 'It\'s a common question we hear from London homeowners: "My house is over 100 years old. Can I really get a heat pump?" The answer is a resounding YES. Modern heat pumps are incredibly versatile, and with the right approach, they are a perfect fit for London\'s iconic Victorian and Edwardian housing stock.'},
          { type: 'heading', text: 'Myth 1: You Need Perfect Insulation'},
          { type: 'paragraph', text: 'While more insulation is always better, you don\'t need a perfectly sealed home. We conduct a detailed heat loss calculation to size the heat pump correctly for YOUR property. Often, simple improvements like loft insulation or draught-proofing are enough to make a massive difference.'},
          { type: 'heading', text: 'Myth 2: You Have to Replace All Your Radiators'},
          { type: 'paragraph', text: 'Not necessarily. Heat pumps work best with larger surface area radiators because they run at a lower, more consistent temperature. In many cases, your existing radiators are sufficient. If needed, we might recommend upgrading one or two key radiators, but a full replacement is rare.'},
        ]
    }
];

export const BOROUGHS: Borough[] = [
    {
        slug: 'hackney',
        name: 'Hackney',
        description: 'From the Victorian terraces of Stoke Newington to the modern flats in Dalston, we provide expert heat pump installations across Hackney.',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39706.34752601057!2d-0.08819074099195325!3d51.5471822452285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761c7752e5a599%3A0x6917ab62a186419e!2sLondon%20Borough%20of%20Hackney%2C%20London!5e0!3m2!1sen!2suk!4v1700000000000',
        localHook: "Hackney Council's extra £500 grant for conservation areas – we’ve claimed it 23 times!",
        testimonials: [
            { quote: "CASA handled our conservation area application in De Beauvoir Town flawlessly. The new system is incredibly quiet and efficient.", author: "Emily R.", location: "Hackney" },
            { quote: "I thought getting a heat pump in my Stoke Newington flat would be impossible. The CASA team were brilliant and the grant covered most of the cost.", author: "Ben S.", location: "Hackney" }
        ],
        landmarks: ['Victoria Park', 'London Fields', 'Broadway Market'],
        challenges: ['navigating strict conservation area rules', 'retrofitting Victorian terraces for high efficiency', 'optimizing systems for flats and apartments']
    },
    {
        slug: 'walthamstow',
        name: 'Walthamstow',
        description: 'As specialists in retrofitting Warner flats and terraced homes, we are the go-to installers for Walthamstow. We help residents slash their energy bills while preserving the unique character of their properties.',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39686.30521749871!2d-0.04581179092496853!3d51.58619665551328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761c00a45401b9%3A0x3d30102715003af1!2sWalthamstow%2C%20London!5e0!3m2!1sen!2suk!4v1700000000001',
        localHook: "We've installed 87 heat pumps in Walthamstow since January, mastering the art of the Warner flat conversion.",
        testimonials: [
            { quote: "Our energy bills in our Warner flat were astronomical. CASA installed a heat pump and we're saving over £100 a month. Life-changing.", author: "Sophie T.", location: "Walthamstow" },
            { quote: "From the initial survey to the final sign-off, the service was impeccable. Proud to have a green heating system in Walthamstow.", author: "Mark C.", location: "Walthamstow" }
        ],
        landmarks: ['Walthamstow Market', 'the William Morris Gallery', 'Epping Forest'],
        challenges: ['mastering Warner flat conversions', 'working with diverse housing stock from different eras', 'ensuring minimal disruption on quiet residential streets']
    }
];

export const GRANTS: Grant[] = [
  {
    name: 'Boiler Upgrade Scheme (BUS)',
    amount: '£7,500',
    description: 'The main government grant for homeowners in England and Wales to help with the upfront cost of installing a heat pump.',
    eligibility: [
      'Homeowner or small landlord',
      'Property in England or Wales',
      'Valid Energy Performance Certificate (EPC)',
      'Replacing a fossil fuel system (gas, oil, LPG)'
    ],
    ctaText: 'Check My Eligibility',
    ctaLink: '#calculator'
  },
  {
    name: 'ECO4 Scheme',
    amount: 'Up to 100% Funded',
    description: 'Aimed at low-income households to make homes more energy-efficient. Can often cover the full cost of a heat pump and insulation.',
    eligibility: [
      'Receiving certain income-related benefits',
      'Living in a home with a low EPC rating (D-G)',
      'Scheme is administered by energy suppliers'
    ],
    ctaText: 'Contact Us to Learn More',
    ctaLink: '#/contact'
  },
  {
    name: 'Home Energy Scotland Grant',
    amount: '£7,500 + Loan',
    description: 'A specific scheme for homeowners in Scotland, offering grants and optional interest-free loans for green energy installations.',
    eligibility: [
      'Homeowner in Scotland',
      'Funding is for energy efficiency improvements',
      'Must be recommended by Home Energy Scotland advisor'
    ],
    ctaText: 'Contact for Info',
    ctaLink: '#/contact'
  }
];