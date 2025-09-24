import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogPostPage: React.FC = () => {
  const { postSlug } = useParams<{ postSlug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === postSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) {
      document.title = `${post.title} | CASA Contracts Blog`;
      document.querySelector('meta[name="description"]')?.setAttribute('content', post.metaDescription);
      document.querySelector('meta[name="keywords"]')?.setAttribute('content', `${post.tags.join(', ')}, air source heat pump, london grants, energy savings`);
    }
  }, [postSlug, post]);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link to="/blog" className="text-primary hover:underline mt-4 inline-block">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-background py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <article>
            <header className="mb-8">
              <div className="flex items-center text-sm text-muted-foreground space-x-2 mb-4">
                <time dateTime={post.date}>{post.date}</time>
                <span>&bull;</span>
                <span>{post.tags.join(', ')}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-primary leading-tight mb-4">{post.title}</h1>
              <p className="text-lg text-muted-foreground">By {post.author}</p>
            </header>
            
            <img src={post.imageUrl} alt={post.title} loading="lazy" className="w-full rounded-lg shadow-lg mb-8 aspect-video object-cover" />

            <div className="prose prose-lg max-w-none text-foreground leading-relaxed space-y-6">
              {post.content.map((item, index) => {
                if (item.type === 'heading') {
                  return <h2 key={index} className="text-2xl font-bold text-foreground mt-8 mb-4">{item.text}</h2>;
                }
                if (item.type === 'paragraph') {
                  return <p key={index} className="text-muted-foreground">{item.text}</p>;
                }
                if (item.type === 'list' && Array.isArray(item.text)) {
                  return (
                    <ul key={index} className="list-disc pl-6 space-y-2 text-muted-foreground">
                      {item.text.map((li, liIndex) => <li key={liIndex}>{li}</li>)}
                    </ul>
                  );
                }
                return null;
              })}
            </div>
          </article>

          <div className="mt-16 border-t pt-8 text-center">
            <Link to="/blog" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transform transition-all duration-300 hover:shadow-lg hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
              &larr; Back to All Posts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostPage;