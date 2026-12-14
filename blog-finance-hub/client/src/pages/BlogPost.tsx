import { storyQuotes } from "@/data/storyQuotes";
import { PanelRight } from "lucide-react";
import { essays } from "./SankofaCollection";
import { categoryLabel } from "@/lib/categoryLabel";
import { useEffect, useMemo, useState } from "react";
import { useRoute, Link } from "wouter";
import { POSTS, type Post } from "@/data/posts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";
import NewsletterSignup from "@/components/NewsletterSignup";
import SocialShareButtons from "@/components/SocialShareButtons";
import AuthorBio from "@/components/AuthorBio";
import { updateMetaTags, createBlogPostSchema, injectStructuredData } from "@/lib/seo";
import NewsletterPopup from "@/components/NewsletterPopup";
import { calculateReadingTime, formatReadingTime } from "@/lib/readingTime";
import { articleText } from "@/lib/articleText";

function ReadingTime({ content }: { content: React.ReactNode }) {
  const readingTime = useMemo(
    () => formatReadingTime(calculateReadingTime(articleText(content))),
    [content]
  );
  return <>{readingTime}</>;
}

function CitePost({ post, url }: { post: Post; url: string }) {
  const [status, setStatus] = useState("");
  const date = post.date ? `, ${post.date}` : "";
  const citation = `Wade, Dekena. “${post.title}.” DeCodes Life${date}. ${url}`;

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(citation);
      setStatus("Citation copied.");
    } catch {
      setStatus("Select and copy the citation above.");
    }
  }

  return (
    <details className="mt-4 text-sm">
      <summary className="w-fit cursor-pointer font-semibold underline underline-offset-4">
        Cite me
      </summary>
      <p className="my-2 break-words">{citation}</p>
      <button type="button" className="underline underline-offset-4" onClick={copyCitation}>
        Copy citation
      </button>
      <p aria-live="polite">{status}</p>
    </details>
  );
}

function EssayReader({ index }: { index: number }) {
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    const update = () => {
      const end = document.getElementById("essay-sources");
      if (!end) return;
      const distance = end.getBoundingClientRect().top + window.scrollY - window.innerHeight;
      setPercent(Math.min(100, Math.max(0, Math.round(window.scrollY * 100 / Math.max(distance, 1)))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [index]);
  return (
    <>
      <div className="essay-progress" aria-hidden="true" style={{ width: `${percent}%` }} />
      <nav className="essay-reader" aria-label="Reading controls">
        <span>{percent}%</span>
        <a href="#essay-sources">Sources ↓</a>
        <Link href={`/post/${essays[1 - index].slug}`}>
          {index === 0 ? "Next essay →" : "← First essay"}
        </Link>
      </nav>
    </>
  );
}

export default function BlogPost() {
  const [match, params] = useRoute("/post/:slug");
  const slug = params?.slug;
  const post = slug ? POSTS[slug] : null;

  const [expanded, setExpanded] = useState(() => window.matchMedia("(min-width: 901px)").matches);
  const essayIndex = essays.findIndex(essay => essay.slug === slug);
  const essay = essays[essayIndex];
  const companion = essays[1 - essayIndex];
  const quote = essay?.quote ?? (post && storyQuotes[post.slug]);
  const canonicalUrl = post ? `https://decodes.space/post/${post.slug}` : "";

  // Preserve section links when opening an article directly or reloading it.
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    const section = sectionId ? document.getElementById(sectionId) : null;
    if (section) {
      section.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [slug]);

  // Set meta tags and structured data for SEO
  useEffect(() => {
    if (!post || !post.seoKeywords) return;

    const metaTitle = post.seoTitle || post.title;
    const metaDescription = post.seoDescription || post.description || '';
    const metaImage = post.thumbnail || 'https://finbloghub.space/og-image.png';
    let canonicalTag = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    (canonicalTag as HTMLLinkElement).href = canonicalUrl;

    updateMetaTags(
      metaTitle,
      metaDescription,
      metaImage,
      post.seoKeywords
    );

    const schema = createBlogPostSchema(
      post.title,
      metaDescription,
      metaImage,
      post.date,
      post.seoKeywords
    );
    injectStructuredData(schema);
  }, [post, canonicalUrl]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
          <h1 className="font-serif text-3xl mb-4">Post not found</h1>
          <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist or has been moved.</p>
          <Link href="/" className="btn btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {essay && <EssayReader index={essayIndex} />}
      <main className="editorial-main">
        <div className={essay ? "sunlit-sheet sunlit-essay" : undefined}>

        {/* ── EDITORIAL HEADER ── */}
        <div className="editorial-header-wrap">
          <div className="editorial-header container">
            <Link href={essay ? "/sankofa" : "/"} className="editorial-back">
              {essay ? "← Collection" : "← All Posts"}
            </Link>
            <h1 className="editorial-title">{post.title}</h1>
            <div className="editorial-header-meta">
              <span className="editorial-category">{categoryLabel(post.tag)}</span>
              <span className="editorial-meta-sep">·</span>
              <span className="editorial-date">{post.date}</span>
              <span className="editorial-meta-sep meta-break" aria-hidden="true">·</span>
              <span className="editorial-byline">By <span translate="no">Dekena Wade</span></span>
              <span className="editorial-meta-sep">·</span>
              <span className="editorial-reading-time">
                <ReadingTime content={post.content} />
              </span>
            </div>
            {post.description && (
              <p className="editorial-subtitle">{post.description}</p>
            )}
            <div className={essay ? "essay-tools" : undefined}>
              <CitePost key={post.slug} post={post} url={canonicalUrl} />
              {essay && <>
                <a href="#essay-share">Share</a>
                <a href="#essay-sources">Sources ↓</a>
              </>}
            </div>
          </div>
        </div>


        <div className="editorial-body-wrap container">
          <div className={expanded ? "editorial-layout" : "story-column"}>
            <aside className="story-sidebar">
              <button type="button" title="Article details" aria-controls="story-details" aria-expanded={expanded}
                onClick={() => setExpanded(value => !value)}>
                <PanelRight size={17} aria-hidden="true" />
                <span>Article details</span>
                <span aria-hidden="true">{expanded ? "−" : "+"}</span>
              </button>
              <div id="story-details" hidden={!expanded}>
                {quote && <blockquote>“{quote}”</blockquote>}
                <Link href="/portfolio" className="story-author" translate="no">Dekena Wade</Link>
                {post.seoKeywords?.length ? (
                  <div className="story-topics">
                    <span>Tags</span>
                    <ul>{post.seoKeywords.map(topic => <li key={topic}>{topic}</li>)}</ul>
                  </div>
                ) : null}
                {essay && (
                  <Link href={`/post/${companion.slug}`} className="story-companion">
                    {essayIndex === 0 ? "Read the second essay →" : "← Read the first essay"}
                  </Link>
                )}
              </div>
            </aside>

            {/* Main content column */}
            <article className="editorial-article">
              {post.thumbnail && (
                <div className="editorial-hero-img">
                  <img src={post.thumbnail} alt={post.title} />
                </div>
              )}
              <div className="post-content editorial-content">
                {post.content}
              </div>
            </article>
          </div>
        </div>

        </div>
        {/* Below-article components */}
        <div className="editorial-below container">
          <div id="essay-share">
            <SocialShareButtons
              title={post.title}
              url={canonicalUrl}
              description={post.seoDescription || post.description}
            />
          </div>
          <AuthorBio />
          <RelatedPosts currentSlug={post.slug} currentCategory={categoryLabel(post.tag)} />
          <NewsletterSignup source="blog-post" />
        </div>

        {/* Slide-in newsletter popup — triggers at 40% scroll */}
        <NewsletterPopup postSlug={post.slug} />

      </main>

      <Footer />
    </div>
  );
}
