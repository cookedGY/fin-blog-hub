import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "wouter";
import { ArrowUpRight, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { POSTS } from "@/data/posts";
import { categoryLabel } from "@/lib/categoryLabel";
import "./Archive.css";

const articles = Object.values(POSTS).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
const categories = Array.from(new Set(articles.map(post => post.tag))).sort();

export default function Archive() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const term = query.trim().toLowerCase();
  const results = articles.filter(post =>
    (!category || post.tag === category) &&
    [post.title, post.description, categoryLabel(post.tag), post.tag, post.date]
      .some(value => value?.toLowerCase().includes(term))
  );

  return (
    <>
      <Helmet>
        <title>Article archive | DeCodes Life</title>
        <link rel="canonical" href="https://decodes.space/archive" />
      </Helmet>
      <Header />
      <main className="archive-page sunlit-sheet">
        <Carousel opts={{ align: "start" }} aria-label="Recent articles">
          <div className="archive-heading">
            <h1>Article archive</h1>
            <div className="flex gap-2">
              <CarouselPrevious className="static size-10 translate-y-0" />
              <CarouselNext className="static size-10 translate-y-0" />
            </div>
          </div>
          <CarouselContent>
            {articles.slice(0, 6).map(post => (
              <CarouselItem key={post.slug} className="md:basis-1/2">
                <Link className="archive-feature" href={`/post/${post.slug}`}>
                  <small>{categoryLabel(post.tag)} · {post.date}</small>
                  <h2>{post.title}</h2>
                  <span>Read article →</span>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <section aria-label="All articles">
          <div className="archive-heading">
            <h2 aria-live="polite">{results.length} {results.length === 1 ? "article" : "articles"}</h2>
            <label>
              <Search aria-hidden size={18} />
              <input type="search" aria-label="Search articles" placeholder="Search articles"
                value={query} onChange={event => setQuery(event.target.value)} />
            </label>
          </div>
          <div className="flex flex-wrap gap-2 mb-5">
            {["", ...categories].map(tag => (
              <button key={tag} type="button" aria-pressed={category === tag}
                onClick={() => setCategory(tag)}>{tag ? categoryLabel(tag) : "All topics"}</button>
            ))}
          </div>
          {results.map(post => (
            <Link className="archive-entry" key={post.slug} href={`/post/${post.slug}`}>
              <small>{post.date}</small>
              <h3>{post.title}</h3>
              <span>{categoryLabel(post.tag)}</span>
              <ArrowUpRight aria-hidden size={19} />
            </Link>
          ))}
          {!results.length && <p>No articles found. <button onClick={() => {
            setCategory("");
            setQuery("");
          }}>Clear filters</button></p>}
        </section>
      </main>
      <Footer />
    </>
  );
}
