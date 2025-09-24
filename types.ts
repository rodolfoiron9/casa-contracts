import type React from 'react';

export interface Service {
  title: string;
  description: string;
  // FIX: Replaced JSX.Element with React.ReactElement to resolve namespace error in .ts file.
  icon: React.ReactElement;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  content: {
    type: 'paragraph' | 'list' | 'heading';
    text: string | string[];
  }[];
  author: string;
  date: string;
  imageUrl: string;
  tags: string[];
}

export interface Borough {
    slug: string;
    name:string;
    description: string;
    mapUrl: string;
    testimonials: Testimonial[];
    localHook: string;
    landmarks?: string[];
    challenges?: string[];
}

export interface Grant {
  name: string;
  amount: string;
  description: string;
  eligibility: string[];
  ctaText: string;
  ctaLink: string;
}