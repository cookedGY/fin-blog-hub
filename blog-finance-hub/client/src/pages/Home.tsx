import { useLayoutEffect } from "react";
import { categoryLabel } from "@/lib/categoryLabel";
import { Link } from "wouter";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Code2, Database, GitBranch, type LucideIcon } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import { POSTS } from "@/data/posts";

const learningSkills: Array<{ name: string; focus: string; Icon: LucideIcon }> = [
  { name: "Legacy systems & integration", focus: "How new applications fit existing systems and everyday operations", Icon: GitBranch },
  { name: "Data access & pipelines", focus: "Where data lives, how it moves, and who can use it", Icon: Database },
  { name: "System administration & reliability", focus: "Configuration, permissions, testing, and what happens after launch", Icon: Code2 },
  { name: "AI evaluation & governance", focus: "Useful outputs, human review, ownership, and accountability", Icon: Code2 },
];

export default function Home() {
  useLayoutEffect(() => {
    const section = window.location.hash.slice(1);
    if (section) document.getElementById(section)?.scrollIntoView();
  }, []);

  const sortedPosts = Object.values(POSTS).sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });
  const financialPosts = sortedPosts.filter((post) => post.tag === "De's Financial Takes");
  const lifePosts = sortedPosts.filter((post) => post.tag === "Life & Growth");
  const spotlightPosts = [
    "career-path-not-linear-never-random",
    "reading-crosscurrents-ai-oil-inflation-q4-2026",
    "from-tumblr-html-to-financial-technology",
  ]
    .map((slug) => POSTS[slug])
    .filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col animate-in fade-in duration-500">
      <Helmet>
        <title>DeCodes Life | Risk, Technology & Everyday Observations</title>
        <meta name="description" content="DeCodes Life is Dekena Wade's ideas portfolio: observations on risk, business, technology, culture, and the skills she is building along the way." />
        <meta name="keywords" content="DeCodes Life, Dekena Wade, Dcodes, observations, applied AI, audit, risk analysis, AI implementation, career reflections, business strategy, Mandarin learning, Guyanese heritage" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://finbloghub.space/" />
        <meta property="og:title" content="DeCodes Life | Risk, Technology & Everyday Observations" />
        <meta property="og:description" content="Observations on business, technology, risk, culture, and the systems Dekena Wade is learning to understand and build." />
        <meta property="og:image" content="https://files.manuscdn.com/user_upload_by_module/session_file/310519663195299521/gbPCcanLrCwSoRTK.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://decodeslife.com/" />
        <meta property="twitter:title" content="DeCodes Life | Risk, Technology & Everyday Observations" />
        <meta property="twitter:description" content="DeCodes Life by Dekena Wade: risk analysis, applied AI, audit-minded analysis, career growth, travel, business strategy, and learning in public." />
        <meta property="twitter:image" content="https://files.manuscdn.com/user_upload_by_module/session_file/310519663195299521/gbPCcanLrCwSoRTK.png" />
      </Helmet>
      <Header />

      {/* HERO SECTION */}
      <div className="home-hero-stage">
        <section className="hero">
        <div className="hero-inner container">
          <div className="hero-text">
            <p className="hero-tag">Finance • Technology • Public Policy • Culture • Curiosity</p>
            <h1>Making sense of risk, systems, and everyday life.</h1>
            <p className="hero-subtitle">Hi, I'm De — asking questions, connecting ideas, and sharing what I notice.</p>
            <p className="hero-sub">
              I studied finance and worked in insurance and AI. Lately, I keep coming back to public policy. When a company says a new tool saved it money, I want to know what changed for the people doing the work.
            </p>
            <div className="hero-actions">
              <a href="#latest" className="btn btn-primary">Read the latest</a>
              <a href="#about" className="btn btn-ghost">Who’s De?</a>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-pill">Currently</div>
            <ul>
              <li>🎓 Connecting my finance studies with business and technology</li>
              <li>🎬 The world of C-Drama: stories, culture, and new perspectives</li>
              <li>🤖 Learning about enterprise systems modernization</li>
              <li>🧩 Exploring legacy systems, data flows, and reliable AI adoption</li>
            </ul>
          </div>
        </div>
        </section>
      </div>

      <section className="sankofa container" aria-labelledby="sankofa-title" id="policy">
        <svg viewBox="0 0 160 160" className="sankofa-bird" role="img"
          aria-label="Sankofa bird stepping forward with its head turned back to retrieve an egg">
          <circle cx="80" cy="80" r="76" fill="none" stroke="currentColor" opacity=".35" />
          <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeDasharray="1 6" />
          <g stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M77 104l-14 23h15m11-23 12 19h16" />
            <path d="M48 88Q23 81 23 60q20 4 33 19M49 94Q27 96 20 82l24 3" />
            <path d="M108 93C151 49 107 16 75 41" strokeWidth="12" />
          </g>
          <g fill="currentColor">
            <path d="M35 80Q63 63 87 69Q113 78 126 65Q118 109 85 112Q52 113 35 80Z" />
            <ellipse cx="73" cy="42" rx="16" ry="12" />
            <path d="M63 39L42 53L65 49Z" />
          </g>
          <circle cx="68" cy="40" r="2.7" fill="var(--sankofa-gold)" />
          <ellipse cx="45" cy="60" rx="7" ry="9" fill="var(--sankofa-gold)" />
          <path d="M51 82Q76 66 100 89Q85 112 51 82ZM65 83l22 7"
            fill="none" stroke="var(--sankofa-gold)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div>
          <p className="learning-kicker">Sankofa · Public policy</p>
          <h2 id="sankofa-title">A question I brought back from City Hall</h2>
          <p>Sankofa is an Akan idea often translated as “go back and get it.” For me, it’s a question I first asked around City Hall and found myself asking again while working in AI. When a decision changes someone’s day-to-day life, how early do they get a say?</p>
          <nav aria-label="Read my policy essays">
            <Link href="/post/safety-nets-middle-class">Why I argued for safety nets →</Link>
            <Link href="/post/the-great-tech-deinvestment">The Great Tech Deinvestment →</Link>
          </nav>
        </div>
      </section>

      {/* LEARNING PROGRESS SECTION */}
      <section className="section learning-section" id="learning">
        <div className="container learning-grid">
          <div className="learning-copy">
            <p className="learning-kicker">Currently Learning</p>
            <h2>Learning how enterprise systems evolve.</h2>
            <p>
              My current focus is enterprise systems modernization: how mature firms update legacy applications, connect data and workflows, and introduce AI while keeping everyday operations running.
            </p>
            <p style={{ marginTop: "16px" }}>Building and troubleshooting smaller applications gives me a starting point. I’m now exploring the data access, system administration, testing, and governance needed at enterprise scale.</p>
            <Link href="/journey" className="btn btn-ghost learning-cta">
              Follow my learning journey
            </Link>
          </div>

          <div className="learning-panel" aria-label="Current learning topics">
            <div className="learning-panel-header">
              <span>Where my learning is heading</span>
              <Link href="/journey">See my journey →</Link>
            </div>
            <div className="learning-skill-grid">
              {learningSkills.map(({ name, focus, Icon }) => (
                <Link key={name} href="/journey" className="learning-row">
                  <div className="learning-skill-title">
                    <span className="learning-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                    <span>{name}</span>
                  </div>
                  <p>{focus}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="experience-foundation">
        <div className="container">
          <div className="section-header">
            <p className="learning-kicker">The experience behind the curiosity</p>
            <h2>What I’m building on.</h2>
            <p>Application projects, AI evaluation, and a business perspective on how technology gets used.</p>
          </div>
          <div className="grid grid-3">
            <article className="card">
              <div className="card-pill">Hands-on projects</div>
              <h3>Configuring & connecting</h3>
              <p>Configured, deployed, and troubleshot this website with Vercel. During a team hackathon, helped build application-specific Supabase configuration and n8n workflows.</p>
              <p style={{ marginTop: "12px" }}>My approach combines direct configuration with AI-assisted development, testing, and review.</p>
            </article>
            <article className="card">
              <div className="card-pill">Evaluation & requirements</div>
              <h3>From an idea to useful outputs</h3>
              <p>Evaluate AI outputs for accuracy, source support, reasoning, instruction following, and edge cases.</p>
              <p style={{ marginTop: "12px" }}>At MetLife, translate audit needs into application requirements, user stories, mockups, and development handoffs.</p>
            </article>
            <article className="card">
              <div className="card-pill">Business & risk exposure</div>
              <h3>Seeing the wider context</h3>
              <p>Aon introduced me to cyber and operational-risk concerns following technology disruptions. EY added transaction research, due-diligence documentation, and regulatory exposure.</p>
              <p style={{ marginTop: "12px" }}>Those experiences shape the questions I bring to technology.</p>
            </article>
          </div>
          <div style={{ marginTop: "24px" }}><Link href="/portfolio" className="btn btn-ghost">Explore my background & projects →</Link></div>
        </div>
      </section>

      {/* LATEST POSTS SECTION */}
      <section className="section section-alt" id="latest">
        <div className="container">
          <div className="section-header">
            <h2>Latest on the blog</h2>
            <p>Fresh from the “my life is a case study” files.</p>
          </div>

          <div className="grid grid-3">
            {sortedPosts
              .slice(0, 3)
              .map((post) => (
                <article key={post.slug} className="card">
                  <div className="card-pill">{categoryLabel(post.tag)}</div>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link href={`/post/${post.slug}`} className="card-link">
                    Read more →
                  </Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDIES SECTION */}
      <section className="section" id="featured-projects">
        <div className="container">
          <div className="section-header">
            <h2>Featured Case Studies</h2>
            <p>Deep dives into real-world financial and business analysis.</p>
          </div>

          <div className="grid grid-2">
            {/* Nokia Case Study */}
            <a href="https://nokia-casestudy.manus.space/" target="_blank" rel="noopener noreferrer" className="card hover:shadow-lg transition-shadow">
              <div className="card-pill">Case Study</div>
              <div className="text-3xl mb-3">📱</div>
              <h3>Nokia Case Study</h3>
              <p>
                A comprehensive analysis of Nokia's financial performance, market positioning, and strategic decisions in the mobile industry.
              </p>
              <div className="card-link">View Case Study →</div>
            </a>

            {/* IOMEGA Case Study */}
            <a href="/case-studies/iomega" target="_blank" rel="noopener noreferrer" className="card hover:shadow-lg transition-shadow">
              <div className="card-pill">Case Study</div>
              <div className="text-3xl mb-3">💾</div>
              <h3>IOMEGA Case Study</h3>
              <p>
                An in-depth examination of IOMEGA's business strategy, financial metrics, and competitive positioning in the storage technology market.
              </p>
              <div className="card-link">View Case Study →</div>
            </a>
          </div>
        </div>
      </section>

      {/* CHECK OUT MY PROJECTS SECTION */}
      <section className="section section-alt" id="projects">
        <div className="container">
          <div className="section-header">
            <h2>Check Out My Projects</h2>
            <p>Applied AI tools, financial models, and case studies — built to solve real problems.</p>
          </div>

          <div className="grid grid-3">
            <article className="card">
              <div className="card-pill">AI/LLM</div>
              <div className="text-3xl mb-3">🔍</div>
              <h3>RAG Assistant</h3>
              <p>Query corporate financial reports (Iomega, Nokia, American Greetings) using Retrieval-Augmented Generation and semantic search.</p>
              <Link href="/projects/rag" className="card-link">Explore →</Link>
            </article>

            <article className="card">
              <div className="card-pill">AI Governance</div>
              <div className="text-3xl mb-3">🛡️</div>
              <h3>AI Risk & Hallucination Tracker</h3>
              <p>Real-time monitoring system for detecting AI model risks, hallucinations, biases, and safety violations with incident management.</p>
              <Link href="/projects/risk-tracker" className="card-link">Explore →</Link>
            </article>

            <article className="card">
              <div className="card-pill">Observability</div>
              <div className="text-3xl mb-3">📊</div>
              <h3>AI Workflow Observability</h3>
              <p>Monitor AI workflow execution in real time — step-level metrics, latency tracking, and cost analysis across model pipelines.</p>
              <Link href="/projects/workflow-observability" className="card-link">Explore →</Link>
            </article>

            <article className="card">
              <div className="card-pill">Data Analysis</div>
              <div className="text-3xl mb-3">📉</div>
              <h3>Financial Anomaly Detection</h3>
              <p>Detect financial distress signals using machine learning on SEC 10-K filings — Iomega, Nokia, and American Greetings case studies.</p>
              <Link href="/projects/anomaly" className="card-link">Explore →</Link>
            </article>

            <article className="card">
              <div className="card-pill">AI Evaluation</div>
              <div className="text-3xl mb-3">🧪</div>
              <h3>LLM Evaluation Dashboard</h3>
              <p>Score AI responses for accuracy, hallucination risk, and reasoning quality across finance Q&A tasks. Built for applied AI evaluation.</p>
              <Link href="/projects/llm-evaluation" className="card-link">Explore →</Link>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', background: 'var(--accent)', border: '2px dashed var(--primary)' }}>
              <div className="text-3xl mb-3">📁</div>
              <h3>View All Projects</h3>
              <p>Explore the full portfolio: case studies, applied AI tools, financial models, and strategy work.</p>
              <Link href="/portfolio" className="card-link">Go to About Me & Portfolio →</Link>
            </article>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTIONS */}
      {/* De's Financial Takes */}
      <section className="section" id="finance">
        <div className="container section-split finance-showcase">
          <div className="section-text">
            <h2>De's Takes</h2>
            <p>
              My observations on what’s happening in the world: business decisions, technology,
              markets, risk, and the questions that stay with me. A place to follow an idea across subjects.
            </p>
            <ul className="tag-list">
              <li>Risk & emerging signals</li>
              <li>Business & technology</li>
              <li>Systems & institutions</li>
              <li>Work & changing perspectives</li>
            </ul>
          </div>
          <div className="section-cards finance-article-grid">
            {financialPosts
              .slice(0, 4)
              .map(post => (
                <Link key={post.slug} href={`/post/${post.slug}`} className="finance-expand-card">
                  <article>
                    <span className="finance-card-date">{post.date}</span>
                    <h3>{post.title}</h3>
                    <div className="finance-card-reveal">
                      <p>{post.description}</p>
                      <span className="mini-link">Read article →</span>
                    </div>
                  </article>
                </Link>
              ))}
            {financialPosts.length > 4 && (
              <Link href="/files" className="finance-expand-card finance-archive-card">
                <article>
                  <span className="finance-card-date">Archive</span>
                  <h3>Browse the full finance writing library</h3>
                  <div className="finance-card-reveal">
                    <p>See the rest of the markets, AI, insurance, inflation, and finance systems essays in one organized place.</p>
                    <span className="mini-link">Open archive →</span>
                  </div>
                </article>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Global De */}
      <section className="section section-alt" id="global">
        <div className="container section-split">
          <div className="section-text">
            <h2>Global De</h2>
            <p>
              Guyanese roots, Brooklyn life, Ghana lessons, C-drama discoveries, and a growing love
              for Mandarin and global systems. This is where my passport, curiosity, and career collide.
            </p>
            <ul className="tag-list">
              <li>Study abroad reflections</li>
              <li>Language learning (Mandarin)</li>
              <li>Culture, food & identity</li>
            </ul>
          </div>
          <div className="section-cards category-article-stack">
            {Object.values(POSTS)
              .filter(p => p.tag === "Global De")
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map(post => (
                <article key={post.slug} className="mini-card">
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link href={`/post/${post.slug}`} className="mini-link">Read →</Link>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* Life & Growth */}
      <section className="section section-alt" id="life">
        <div className="container section-split">
          <div className="section-text">
            <h2>Life & Growth</h2>
            <p>
              Grief, family, adulthood, and the pressure of being “the responsible one.”
              The unfiltered side of the story behind the resumes and LinkedIn posts.
            </p>
            <ul className="tag-list">
              <li>Grief & healing</li>
              <li>Mental health & boundaries</li>
              <li>Growing up in real time</li>
            </ul>
          </div>
          <div className="section-cards category-article-stack">
            {lifePosts
              .map(post => (
                <article key={post.slug} className="mini-card">
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link href={`/post/${post.slug}`} className="mini-link">Read →</Link>
                </article>
              ))}
            {lifePosts.length === 0 && (
              <p className="text-muted-foreground text-sm">Coming soon — posts in progress.</p>
            )}
          </div>
        </div>
      </section>

      {/* Fun Stuff */}
      <section className="section" id="fun">
        <div className="container section-split">
          <div className="section-text">
            <h2>Fun Stuff</h2>
            <p>
              C-dramas, room makeovers, karaoke nights, food runs, and the little joys that keep me from combusting.
            </p>
            <ul className="tag-list">
              <li>C-dramas & recs</li>
              <li>NYC eats & bubble tea</li>
              <li>Room & aesthetic projects</li>
            </ul>
          </div>
          <div className="section-cards category-article-stack">
            {Object.values(POSTS)
              .filter(p => p.tag === "Fun Stuff")
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .map(post => (
                <article key={post.slug} className="mini-card">
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link href={`/post/${post.slug}`} className="mini-link">Read →</Link>
                </article>
              ))}
            {Object.values(POSTS).filter(p => p.tag === "Fun Stuff").length === 0 && (
              <p className="text-muted-foreground text-sm">Coming soon — posts in progress.</p>
            )}
          </div>
        </div>
      </section>

      {/* ARTICLE SPOTLIGHT SECTION */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>Have You Read These?</h2>
            <p>A smaller starting point for the essays that best explain what I am building, learning, and thinking through.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {spotlightPosts.map((post) => (
              <Link key={post.slug} href={`/post/${post.slug}`} className="block">
                <article className="spotlight-card h-full">
                  <p className="card-pill">{categoryLabel(post.tag)}</p>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span className="card-link">Read this →</span>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="section">
        <div className="container">
          <NewsletterSignup source="homepage" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section section-alt" id="about">
        <div className="container about-grid">
          <div className="about-text">
            <h2 className="about-title">About Me</h2>
            <p className="about-intro">
              I’m Dekena Wade, a Guyanese American based in Brooklyn. I studied finance, worked in insurance and AI, and keep finding my way back to public policy.
            </p>
            <p className="about-body">
              On DeCodes Life, I write about the decisions behind the numbers. Who gets heard when a company adopts a new tool? Who keeps it running? And what changes for the people who depend on it?
            </p>
            <Link href="/portfolio" className="btn btn-primary about-cta">See About Me & Portfolio</Link>
          </div>
          <div className="about-card">
            <h3>Quick background</h3>
            <ul>
              <li>🎓 Finance graduate, class of 2026 — building across disciplines</li>
              <li>🌍 Guyanese-American, Brooklyn-based, curious about the world</li>
              <li>📈 Experience: JPMorgan, EY, PwC, Aon, Handshake & more</li>
              <li>🤖 Learning: Python, Git, databases, React, TypeScript, and AI systems</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
