import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Logo = () => (
    <div className="flex items-center space-x-3" aria-label="CASA Contracts Homepage">
        {/* Icon */}
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill="hsl(var(--primary-foreground))"/>
             {/* House shape in negative space */}
            <path d="M10 21L20 11L30 21V30H10V21Z" fill="hsl(var(--primary))"/>
            {/* Leaf/Energy accent */}
            <path d="M20 11C25.5228 11 30 15.4772 30 21" stroke="hsl(var(--accent))" strokeWidth="3" strokeLinecap="round"/>
        </svg>
        {/* Wordmark */}
        <span className="text-2xl font-bold text-primary-foreground">CASA Contracts</span>
    </div>
)

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <Link to="/">
                <Logo />
             </Link>
            <p className="text-primary-foreground/80 text-base">
              London's trusted local experts in eco-friendly air source heat pump installations. Lowering bills with cleaner energy.
            </p>
            <div className="flex space-x-6">
              {/* Social media icons can be added here */}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">Solutions</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base text-primary-foreground/80 hover:text-primary-foreground">Heat Pumps</a></li>
                  <li><a href="#" className="text-base text-primary-foreground/80 hover:text-primary-foreground">Solar Panels</a></li>
                  <li><a href="#" className="text-base text-primary-foreground/80 hover:text-primary-foreground">EV Chargers</a></li>
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  {NAV_LINKS.map(link => (
                    <li key={`footer-${link.name}`}>
                      <Link to={link.href} className="text-base text-primary-foreground/80 hover:text-primary-foreground">{link.name}</Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/admin" className="text-base text-primary-foreground/80 hover:text-primary-foreground">Admin</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
               <div>
                <h3 className="text-sm font-semibold text-accent tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base text-primary-foreground/80 hover:text-primary-foreground">Privacy Policy</a></li>
                  <li><a href="#" className="text-base text-primary-foreground/80 hover:text-primary-foreground">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/20 pt-8">
          <p className="text-base text-primary-foreground/80 xl:text-center">&copy; {new Date().getFullYear()} CASA Contracts Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;