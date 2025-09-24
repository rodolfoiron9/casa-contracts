import React, { useState } from 'react';

const SavingsCalculator: React.FC = () => {
  const [postcode, setPostcode] = useState('');
  const [propertyType, setPropertyType] = useState('Terrace');
  const [result, setResult] = useState<{ savings: number; grant: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postcode) return;
    setIsLoading(true);
    setResult(null);

    // Simulate API call and calculation
    setTimeout(() => {
      const isEligible = postcode.toLowerCase().startsWith('e') || postcode.toLowerCase().startsWith('n');
      const grant = isEligible ? 7500 : 0;
      let savings = 0;
      if (isEligible) {
          switch(propertyType) {
              case 'Terrace': savings = 950; break;
              case 'Semi-detached': savings = 1250; break;
              case 'Detached': savings = 1600; break;
              case 'Flat': savings = 600; break;
          }
      }
      setResult({ grant, savings });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-secondary py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-card p-8 md:p-12 rounded-xl shadow-lg border">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Is Your London Home Eligible?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Enter your details below to get an instant estimate on grants and annual savings.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="postcode" className="block text-sm font-medium text-foreground mb-1">Your London Postcode</label>
              <input
                type="text"
                id="postcode"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="e.g., E17, SW4"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </div>
            <div>
              <label htmlFor="propertyType" className="block text-sm font-medium text-foreground mb-1">Property Type</label>
              <select
                id="propertyType"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option>Terrace</option>
                <option>Semi-detached</option>
                <option>Detached</option>
                <option>Flat</option>
              </select>
            </div>
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transform transition-all duration-300 hover:shadow-lg hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 w-full"
              >
                {isLoading ? 'Calculating...' : 'Calculate My Savings'}
              </button>
            </div>
          </form>

          {result && (
            <div className="mt-10 text-center bg-background p-6 rounded-lg border-2 border-accent">
              {result.grant > 0 ? (
                <>
                  <h3 className="text-2xl font-bold text-primary">Congratulations! You're likely eligible.</h3>
                  <div className="mt-4 flex flex-col md:flex-row justify-center items-center gap-8">
                      <div>
                          <p className="text-5xl font-extrabold text-destructive">£{result.grant.toLocaleString()}</p>
                          <p className="text-lg text-muted-foreground">In Government Grants</p>
                      </div>
                      <div>
                          <p className="text-5xl font-extrabold text-destructive">£{result.savings.toLocaleString()}</p>
                           <p className="text-lg text-muted-foreground">Estimated Annual Savings</p>
                      </div>
                  </div>
                   <p className="mt-6 text-muted-foreground">This is an estimate. Book a free survey for a precise quote.</p>
                </>
              ) : (
                <>
                   <h3 className="text-2xl font-bold text-primary">Check Your Eligibility</h3>
                   <p className="mt-4 text-lg text-muted-foreground">Based on the postcode provided, you may not be eligible for the primary grants. However, other financing options are available. Contact us for a free consultation.</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SavingsCalculator;