import React, { useState } from 'react';

interface ToggleProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  id: string;
}

const ControlToggle: React.FC<ToggleProps> = ({ label, description, enabled, onToggle, id }) => (
  <div className="flex items-center justify-between p-4 rounded-lg border bg-transparent hover:bg-secondary/50">
    <div className="mr-4">
      <label htmlFor={id} className="text-base font-medium text-foreground cursor-pointer">{label}</label>
      <p className="text-sm text-muted-foreground mt-1">{description}</p>
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      id={id}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
        enabled ? 'bg-primary' : 'bg-input'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);


const AdminDashboardPage: React.FC = () => {
  const [controls, setControls] = useState({
    autoPublishBlog: false,
    autoDeployBoroughs: true,
    humanReviewChatbot: false,
    autoApproveTestimonials: true,
  });

  const handleToggle = (control: keyof typeof controls) => {
    setControls(prev => ({...prev, [control]: !prev[control]}));
  }

  return (
    <div className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary">Admin Dashboard</h1>
          <p className="mt-4 text-xl text-muted-foreground">Control Center for Project Terra Helios</p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-card p-8 rounded-xl shadow-lg border">
            <h2 className="text-2xl font-bold text-foreground mb-6 pb-4 border-b">
              🔥 Autonomy Controls
            </h2>
            <div className="space-y-6">
              <ControlToggle 
                id="autoPublishBlog"
                label="Auto-Publish Blog Posts"
                description="Disable to review AI-generated drafts before they go live."
                enabled={controls.autoPublishBlog}
                onToggle={() => handleToggle('autoPublishBlog')}
              />
              <ControlToggle 
                id="autoDeployBoroughs"
                label="Auto-Deploy New Boroughs"
                description="Enable to automatically generate and publish new borough landing pages."
                enabled={controls.autoDeployBoroughs}
                onToggle={() => handleToggle('autoDeployBoroughs')}
              />
               <ControlToggle 
                id="humanReviewChatbot"
                label="Human Review Chatbot Leads"
                description="Blocks direct sync to HubSpot, requiring manual approval for qualified leads."
                enabled={controls.humanReviewChatbot}
                onToggle={() => handleToggle('humanReviewChatbot')}
              />
               <ControlToggle 
                id="autoApproveTestimonials"
                label="Auto-Approve Testimonials"
                description="Automatically publish AI-generated testimonials for new boroughs."
                enabled={controls.autoApproveTestimonials}
                onToggle={() => handleToggle('autoApproveTestimonials')}
              />
            </div>
          </div>

          <div className="mt-12 text-center text-muted-foreground">
            <p>More sections like Lead Monitor and Health Monitor coming soon.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;