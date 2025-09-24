import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPage: React.FC = () => {
  useEffect(() => {
    document.title = "Heat Pump & Energy Savings Blog | CASA Contracts London";
    document.querySelector('meta[name="description"]')?.setAttribute('content', "Our blog covers everything you need to know about air source heat pumps, government grants (ECO4, BUS), and energy savings for London homes.");
    document.querySelector('meta[name="keywords"]')?.setAttribute('content', "heat pump blog, energy savings tips, eco4 grant guide, boiler upgrade scheme details, london home efficiency");
  }, []);

  return (
    <div className="bg-secondary py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary">Our Blog & Knowledge Hub</h1>
          <p className="mt-4 text-xl text-muted-foreground">Insights on grants, technology, and London home energy savings.</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <ul className="space-y-12">
            {BLOG_POSTS.map(post => (
              <li key={post.slug}>
                <article className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-card p-6 rounded-lg border shadow-sm transition-shadow hover:shadow-md">
                  <div className="md:col-span-1">
                    <Link to={`/blog/${post.slug}`}>
                      <img src={post.imageUrl} alt={post.title} loading="lazy" className="rounded-lg aspect-video object-cover w-full hover:opacity-90 transition-opacity" />
                    </Link>
                  </div>
                  <div className="md:col-span-2">
                    <div className="text-sm text-muted-foreground mb-2">
                      <span>{post.date}</span> &bull; <span>{post.tags[0]}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-3">
                      <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">{post.title}</Link>
                    </h2>
                    <p className="text-muted-foreground mb-4">{post.metaDescription}</p>
                    <Link to={`/blog/${post.slug}`} className="font-semibold text-primary hover:underline">Read more &rarr;</Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;