import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { blogService } from '../services/blogService';
import { BlogPostItem } from '../types';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { formatDate } from '../lib/utils';
import { ArrowLeft, Calendar, User } from 'lucide-react';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        try {
          const item = await blogService.getPostBySlug(slug);
          setPost(item);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      }
    }
    load();
  }, [slug]);

  if (loading) return <div className="py-24"><LoadingSpinner size="lg" /></div>;

  if (!post) {
    return (
      <div className="py-24 text-center max-w-lg mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-4">Post Not Found</h2>
        <p className="text-muted-foreground mb-6">The article you are searching for does not exist.</p>
        <Link to="/blog">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Insights</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${post.seo_title || post.title} | GramBytes Nexus Insights`}
        description={post.seo_description || post.excerpt}
      />
      <div className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Insights</span>
          </Link>

          <div className="space-y-4 mb-8">
            <Badge variant="accent">{post.category}</Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-xs text-muted-foreground pt-2">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-accent" />
                {post.author_name || 'GramBytes Team'}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-accent" />
                {formatDate(post.published_at)}
              </span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-secondary/50 border border-border text-base text-foreground font-medium leading-relaxed mb-10">
            {post.excerpt}
          </div>

          <div className="prose prose-slate max-w-none text-foreground/90 leading-relaxed text-base whitespace-pre-line">
            {post.content}
          </div>
        </div>
      </div>
    </>
  );
};
