import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sankofa from "@/components/Sankofa";
import { POSTS } from "@/data/posts";

export const essays = [
  {
    slug: "yeah-i-was-short-sighted",
    quote: "I still want to know where we’re going to get all that electricity. I just wish I’d been as curious about the people keeping the lights on.",
  },
  {
    slug: "politics-of-emerging-technology",
    quote: "Some of the tasks I was excited about making easier were the very tasks I would have welcomed the opportunity to learn on the job.",
  },
];

export default function SankofaCollection() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Helmet>
        <title>The Sankofa collection | DeCodes Life</title>
        <link rel="canonical" href="https://decodes.space/sankofa" />
      </Helmet>
      <Header />
      <main className="sankofa-collection sunlit-sheet">
        <div className="collection-intro">
          <div>
            <p className="learning-kicker">Public policy · Two companion essays</p>
            <h1>The Sankofa collection</h1>
            <p>I went into AI enablement hoping to find my place in tech. I came away thinking about City Hall, the people keeping our institutions running, and the jobs that might never get posted.</p>
          </div>
          <Sankofa className="sankofa-bird" />
        </div>
        {essays.map(({ slug }, index) => (
          <Link key={slug} href={`/post/${slug}`} className="collection-story">
            <i>0{index + 1}</i>
            <div><small>{POSTS[slug].tag}</small><h2>{POSTS[slug].title}</h2></div>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
        <Link href="/#policy">← Sankofa &amp; public policy</Link>
      </main>
      <Footer />
    </>
  );
}
