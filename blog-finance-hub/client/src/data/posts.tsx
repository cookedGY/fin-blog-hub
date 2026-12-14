import React from "react";
import { Link } from "wouter";

import DataCenterMap from '@/components/DataCenterMap';

export interface Post {
  slug: string;
  tag: string;
  title: string;
  date: string;
  description?: string;
  thumbnail?: string;
  content: React.ReactNode;
  seoTitle?: string;
  seoKeywords?: string[];
  seoDescription?: string;
}

export const POSTS: Record<string, Post> = {
  "yeah-i-was-short-sighted": {
    slug: "yeah-i-was-short-sighted",
    tag: "Life & Growth",
    title: "Yeah, I Was Short-Sighted",
    date: "December 13, 2026",
    description: "Working in AI enablement brought me back to a question I wish I’d asked sooner. Who do you go to when you’re worried about the work you’re doing?",
    seoKeywords: ["AI enablement", "cybersecurity", "public policy", "AI governance", "technology staffing"],
    seoDescription: "Working in AI enablement brought me back to a question I wish I’d asked sooner. Who do you go to when you’re worried about the work you’re doing?",
    content: (
      <>
        <p>Three years ago, I was already pretty skeptical about AI. I think that’s part of why I’ve been so embarrassed lately.</p>
        <p>I wanted to know how much electricity we’d use if AI became part of everybody’s day-to-day life. I was curious about the data centers we’d have to build, where we’d source the hardware, and what that kind of demand would mean for all the other industries relying on some of the same materials.</p>
        <p>I could follow that train of thought all the way back to where we’d get the raw materials for a piece of equipment. Somehow, once that equipment was up and running, I was comfortable assuming somebody had the rest covered.</p>
        <p>I’ve thought about that a lot over the past three months.</p>
        <p>Working on the AI enablement side of things, I got to be part of something I’d been eager to do for a long time. I’d finally made my way into tech. Around the same time, I kept hearing about cyberattacks, some of which seemed very targeted to me. And I started to realize how little I knew about what it took to keep an institution’s systems running.</p>
        <p>I had a lot of faith in the rules I assumed were in place to protect our information. I figured that if someone managed to take down a website we depended on, the institution could respond pretty quickly. It genuinely surprised me to learn how much routine maintenance could fall behind.</p>
        <p>What’s been hard to admit is that I already knew how much pressure there was to cut costs on technology teams. I remember thinking there was some merit to the argument that companies had overhired, especially in tech sales. I gave very little thought to what the workload might look like for the people who stayed.</p>
        <p>I started to get a sense of how thin some teams were stretched. They were helping people adopt AI while trying to anticipate how someone might use it to attack their systems. Even within their own organizations, they had to contend with people finding ways around security policies.</p>
        <p>And here I was, trying to help people get comfortable using AI. I wish I’d spent more time wondering what I was asking of my colleagues in the process.</p>
        <p>There was another part of this that I had a hard time talking about. I knew people who’d majored in tech who were struggling to get a job. As happy as I was to finally get some experience, there were moments when I felt like I was taking up a space one of them was supposed to be in.</p>
        <p>I wanted to speak up about some of what concerned me. I didn’t feel comfortable doing that in the environment I was in. And even if I had, I honestly couldn’t have told you where to start.</p>
        <p>I regret that. Especially given how much of my time around City Hall I’d spent taking an interest in public policy, I wish I’d been as curious about how to advocate for something in tech as I’d been about how to get into the field.</p>
        <p>I’ve since come across a passage in the <a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf" target="_blank" rel="noopener noreferrer">AI Risk Management Framework</a> that the National Institute of Standards and Technology released in January 2023. In a section called GOVERN 2.1, the voluntary guidance says the people working in an organization should understand who’s responsible for managing AI risks and how to communicate about them.</p>
        <p>What I wish I’d had was somewhere to go before I even knew whether what I was worried about was a problem.</p>
        <p>At the institution where I worked, there wasn’t a central AI enablement committee I could go to. Different teams had their own AI projects, and very little about that work was shared across the institution in a way I could see. I didn’t know who else might have been asking the same questions or what they’d already figured out.</p>
        <p>I’d spent a lot of time wishing I’d had the courage to speak up. Reading that passage, I started to wonder how much easier it would’ve been to say something if I’d known who I could sit down with and ask, “Are you seeing this, too?”</p>
        <p>I have so much appreciation now for the policymakers who saw some of this coming. I think about how difficult it must be to make a case for funding the people who keep a service running when, as far as most of us can tell, it’s working just fine. For a long time, the fact that it worked was enough for me to assume those people had everything they needed.</p>
        <p>I feel a little foolish saying that out loud. I also feel more drawn to policy than I have in a long time.</p>
        <p>I’d like to go back and read some of the proposals I paid very little attention to three years ago. I’d like to hear from the people responsible for putting those recommendations into practice, especially about what they’ve had to put off and what they wish someone had asked them before a decision was made.</p>
        <p>And the next time I’m helping introduce a new tool at work, I want to know early on who’ll be looking after it, what else is already on their plate, and where any of us can go if we’re worried about how it’s being used.</p>
        <p>I still want to know where we’re going to get all that electricity. I just wish I’d been as curious about the people keeping the lights on.</p>
        <h2 id="essay-sources">Sources</h2>
        <ul>
          <li>National Institute of Standards and Technology, <a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf" target="_blank" rel="noopener noreferrer">Artificial Intelligence Risk Management Framework (AI RMF 1.0)</a>, January 2023, GOVERN 2.1.</li>
        </ul>
      </>
    ),
  },
  "politics-of-emerging-technology": {
    slug: "politics-of-emerging-technology",
    tag: "Global De",
    title: "I Didn’t Understand How Political Emerging Technology Could Be",
    date: "December 13, 2026",
    description: "I was excited to help people adopt AI. I was also watching my peers struggle to find their first jobs in tech.",
    seoKeywords: ["technology policy", "AI and work", "Iomega", "social safety nets", "AI transparency"],
    seoDescription: "I was excited to help people adopt AI. I was also watching my peers struggle to find their first jobs in tech.",
    content: (
      <>
        <p>One of the things I’ve had a hard time reconciling over the past few months is how much I wanted an opportunity to work in technology and how uneasy I felt once I got one.</p>
        <p>In hindsight, entering the technology sector felt a little like walking into a burning house. If you’re familiar with the scene from <em>Community</em> where Donald Glover’s character, Troy, walks back into the apartment carrying pizzas and finds the place in chaos, that’s probably the closest visual representation of how I felt.</p>
        <p>I’d been following the pressure on companies to cut costs and scale back their technology teams. Meanwhile, there was an extraordinary amount of excitement about AI. I shared in that excitement.</p>
        <p>What I hadn’t quite reconciled was how much money companies were prepared to <a href="https://decodes.space/post/the-great-tech-deinvestment" target="_blank" rel="noopener noreferrer">invest in AI infrastructure</a> and how reluctant some seemed to invest in the people I knew who were trying to get their first jobs in tech.</p>
        <p>Working in AI enablement, I found myself encouraging people to adopt a technology while growing increasingly uneasy about the circumstances surrounding its implementation. Some of the tasks I was excited about making easier were the very tasks I would have welcomed the opportunity to learn on the job.</p>
        <p>I’d been so preoccupied with finding my way into technology that I’d given very little thought to who would get that opportunity after me.</p>
        <p>If a department saves twenty hours a week, for instance, it might finally have time to train a new employee. It might also decide it can manage without hiring one. I wish I’d been more curious about who got to make that decision and how much say the people doing the work would have.</p>
        <p>At the institution where I worked, different teams had their own AI initiatives. I had little insight into what other departments were working on, and there wasn’t a central AI enablement committee I could approach. Even now, I wonder whether some of my colleagues were having similar reservations.</p>
        <p>I used to think I wanted more coverage of AI. What I wanted in that setting was a more open conversation about what we were trying to accomplish and what it would mean for the people working there.</p>
        <p>I’ve come to appreciate how many different things we mean by transparency. In the debate over open-weight and open-source AI, for example, the <a href="https://opensource.org/ai/open-source-ai-definition" target="_blank" rel="noopener noreferrer">Open Source Initiative’s definition</a> goes beyond access to a model’s weights to include code, information about the training data and the freedom to study and modify the system. Even with that access, an employee could still know very little about how their employer planned to use it.</p>
        <p>I’m a little embarrassed by how unprepared I was for the politics of technology, especially considering how much of my time around City Hall I spent thinking about public policy.</p>
        <p>When I <a href="https://iomegafin-usztjjag.manus.space/" target="_blank" rel="noopener noreferrer">analyzed Iomega Corporation</a>, I went back through financial data from the 1990s. I was fascinated by the international cooperation involved in developing storage technology. I could appreciate what a delayed shipment of components might mean for a company’s earnings. I gave considerably less thought to who could decide whether that shipment was allowed to leave in the first place.</p>
        <p>In December 2024, the U.S. Department of Commerce <a href="https://www.bis.gov/press-release/commerce-strengthens-export-controls-restrict-chinas-capability-produce-advanced-semiconductors-military" target="_blank" rel="noopener noreferrer">announced export controls on certain chipmaking equipment, software and high-bandwidth memory</a>, citing concerns about China’s ability to produce advanced chips for military applications.</p>
        <p>I’ve been thinking about how often the technologies we depend on for commerce also shape the course of a conflict. More than a century ago, tanks, cannons and machine guns shaped the battlefields of the First World War, while <a href="https://www.iwm.org.uk/history/first-world-war/western-front/transport-and-supply" target="_blank" rel="noopener noreferrer">railways helped sustain armies in the field for years</a>. What unsettles me about the railways is how easily I can imagine studying their economic benefits and giving very little consideration to their role in prolonging a war.</p>
        <p>I recognize a similar gap in the way I thought about AI. I was eager to learn what it could do and assumed that the people responsible for regulating its use were keeping pace. I have a much greater appreciation now for the policymakers who were asking early on what protections people would need. I regret how little attention I paid to those discussions while I was actively encouraging others to use the technology.</p>
        <p>My concern about hiring has grown since the January 2025 directive for agencies to <a href="https://www.whitehouse.gov/presidential-actions/2025/01/ending-radical-and-wasteful-government-dei-programs-and-preferencing/" target="_blank" rel="noopener noreferrer">close federal DEI offices</a> and the <a href="https://www.whitehouse.gov/presidential-actions/2025/01/ending-illegal-discrimination-and-restoring-merit-based-opportunity/" target="_blank" rel="noopener noreferrer">revocation of Executive Order 11246, which required covered federal contractors to take affirmative action</a>. I’ve had the impression that fewer people like me are getting hired. I can’t tell from my own experience how much those policy changes or AI have contributed to what I’m seeing.</p>
        <p>What I can speak to is how discouraging it feels to watch efforts to widen access to employment lose support at the same time I’m questioning whether some of the work I championed could narrow that access further.</p>
        <p>I’ve <a href="https://decodes.space/post/safety-nets-middle-class" target="_blank" rel="noopener noreferrer">written before about defending social safety nets in my microeconomics class</a>. It gives me some comfort to know that people who share those concerns have a voice in deciding which bills become law.</p>
        <p>Still, I think about how quickly one setback can lead to another for a working family. A car repair goes on a credit card. If the <a href="https://www.consumerfinance.gov/ask-cfpb/when-can-my-credit-card-company-increase-my-interest-rate-what-can-i-do-to-get-the-rate-back-down-en-69/" target="_blank" rel="noopener noreferrer">interest rate on that variable-rate card rises</a>, the balance can become more expensive to carry. Then the extra shift someone was counting on to pay it down disappears from the holiday schedule.</p>
        <p>It makes me sad to think about someone who spent the year helping an institution run more efficiently going home in December wondering how to make up the difference in their paycheck. I worry about what that experience does to their trust in the institution, too.</p>
        <p>I still want to work in technology. I’m also beginning to understand why I feel such a pull to return to public policy.</p>
        <p>Those twenty hours a week sound very different to me now. I’d like to know what the people who saved them would do with that time if the decision were theirs. And I’d like to be part of making sure they get asked while the decision is still open.</p>
        <h2 id="essay-sources">Sources</h2>
        <ul>
          <li><a href="https://opensource.org/ai/open-source-ai-definition" target="_blank" rel="noopener noreferrer">Open Source Initiative, The Open Source AI Definition</a></li>
          <li><a href="https://iomegafin-usztjjag.manus.space/" target="_blank" rel="noopener noreferrer">Iomega Corporation financial analysis, 1995–2007</a></li>
          <li><a href="https://www.bis.gov/press-release/commerce-strengthens-export-controls-restrict-chinas-capability-produce-advanced-semiconductors-military" target="_blank" rel="noopener noreferrer">U.S. Department of Commerce, semiconductor export controls, December 2, 2024</a></li>
          <li><a href="https://www.iwm.org.uk/history/first-world-war/western-front/transport-and-supply" target="_blank" rel="noopener noreferrer">Imperial War Museums, Transport and Supply During the First World War</a></li>
          <li><a href="https://www.consumerfinance.gov/ask-cfpb/when-can-my-credit-card-company-increase-my-interest-rate-what-can-i-do-to-get-the-rate-back-down-en-69/" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau, When can my credit card company increase my interest rate?</a></li>
          <li><a href="https://www.whitehouse.gov/presidential-actions/2025/01/ending-radical-and-wasteful-government-dei-programs-and-preferencing/" target="_blank" rel="noopener noreferrer">White House, federal DEI programs, January 20, 2025</a></li>
          <li><a href="https://www.whitehouse.gov/presidential-actions/2025/01/ending-illegal-discrimination-and-restoring-merit-based-opportunity/" target="_blank" rel="noopener noreferrer">White House, revocation of Executive Order 11246, January 21, 2025</a></li>
        </ul>
      </>
    ),
  },
  "the-great-tech-deinvestment": {
    slug: "the-great-tech-deinvestment",
    tag: "De's Financial Takes",
    title: "The Great Tech Deinvestment",
    date: "November 25, 2026",
    description: "What my spring Nvidia presentation made me wonder about AI valuations, data center financing, and who pays when demand takes longer to arrive.",
    seoDescription: "A personal analysis of Nvidia, CoreWeave, and Anthropic’s IPO, and who carries the financial risk of the AI data center buildout.",
    seoKeywords: ["Nvidia", "Anthropic IPO", "CoreWeave", "AI infrastructure financing", "data center leases", "Nvidia liquidity"],
    content: (
      <>
        <p>Back in the spring, every time someone brought up Nvidia in my Security Analysis and AI class, I’d roll my eyes. I thought the stock was inflated. I was already watching people unload tech stocks, and I wanted to call a series of articles <em>The Great Tech Deinvestment</em>. By the time I gave <a href="https://nvdapresen-cehp3wfn.manus.space" target="_blank" rel="noopener noreferrer">my Nvidia presentation</a>, I’d already researched hardware companies like Seagate, SanDisk, and Intel. I kept thinking about what could happen if a company that investors expected to get everything right ran into a problem they hadn’t priced in.</p>
        <p>I could see how years of investment in research and development had gotten Nvidia to where it was. It reminded me of <a href="https://iomegafin-usztjjag.manus.space/" target="_blank" rel="noopener noreferrer">Iomega</a>, whose labs kept turning out impressive products even as the cost of keeping that work going became harder for the company to carry. My case studies on Iomega, Seagate, IBM, and Nokia left me with a few questions I still ask about tech investments. What problem does the product solve? How much will it cost to keep developing it? Can the company get it in front of enough people who understand why they should pay for it? If investors pull their money while a product is still finding its market, they can cut short the very thing they were waiting to see.</p>
        <p>In the FAANG era, some of those answers were easier to see. You could open an app that afternoon and understand what it did. Investors could look at subscriptions, advertising, or purchases and see how usage might turn into revenue. With advanced computing chips, I kept coming back to a different question. Can investors see what a more powerful chip might let developers build, and how do they put a price on that before anyone knows what customers will pay for? Someone still has to finance the data center, secure the power, and buy the chips while those uses are taking shape.</p>
        <p>Then tech got some momentum back over the summer. By November, I was watching the market try to figure out how much of Nvidia’s future depended on one person. Jensen Huang resigned on November 12. On <a href="https://s201.q4cdn.com/141608511/files/content_files/NVDA-3Q27-Earnings-Transcript.pdf">November 17</a>, the board said it didn’t intend to bring him back. Six days later, <a href="https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Board-Reinstates-Jensen-Huang-as-President-CEO-and-Board-Director/">Nvidia announced his return</a> as president and CEO, and the stock rallied. <a href="https://ca.investing.com/news/stock-market-news/nvidia-reinstates-jensen-huang-as-ceo-amid-pressure-from-president-trump-investors-4976255">Reuters reported</a> that President Trump urged Nvidia to reinstate Huang. Trump publicly backed him after meeting with Xi Jinping and Vladimir Putin and <a href="https://www.cbsnews.com/live-updates/trump-press-conference-live-stream-2026-11-20/">said he spoke little with Xi about Nvidia</a>. The timing made me curious about what was said privately. The reporting I’ve seen establishes Trump’s public support and leaves the private conversations largely out of view. A rally after the announcement tells me how investors reacted. It gives me little to go on about anyone’s trading or motives.</p>
        <p>That’s the irony for me. In the spring, I wondered what would happen if investors suddenly had a reason to rethink Nvidia. I had no idea it would be this. Huang’s return gave the market an answer about who would run the company. The question I had about who pays for the buildout was still there.</p>
        <p>Nvidia’s long-term debt caught my attention in class because I was trying to understand how much financial risk the company was taking on as its customers built data centers. Then in November, while Huang was out, Nvidia’s CFO, Colette Kress, stepped in as interim CEO and talked about the other side of that question. Some AI labs and cloud providers, <a href="https://www.marketwatch.com/story/coreweaves-stock-pops-even-as-nvidia-talks-up-a-disciplined-approach-to-financing-e7f00876">she said</a>, were growing faster than their balance sheets and access to long-term credit could support. Nvidia was helping certain customers secure the land, power, and data center capacity they needed to expand. That was the part I wanted to understand. If those customers took longer to make money, how much of the risk had Nvidia agreed to carry?</p>
        <p>When I went back through the <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm">January financials</a>, Nvidia had about <strong>$2.3 billion in cash itself</strong>, <strong>$8.3 billion in cash equivalents</strong>, mostly money market funds, and <strong>$39.1 billion in current marketable debt securities</strong>, against <strong>$8.5 billion in borrowings</strong>. By October, <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/supplementalfinancialinfor.htm">cash and marketable securities</a> together came to nearly $98 billion. About $31 billion of the increase since January came from the current equity balance. Nvidia has substantial resources, and the mix matters if it needs to raise cash quickly. Money market funds are designed to convert quickly, bonds can change in value before a sale, and some equity holdings can fall in price while Nvidia is still locked out of selling them.</p>
        <p>One deal makes it easier to see when those commitments might turn into bills. <strong>CoreWeave is a cloud provider that rents out access to Nvidia GPUs so companies can train and run AI models.</strong> To house those GPUs, it signed <a href="https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm">15-year leases with data center developer Applied Digital</a> at its North Dakota campus. CoreWeave sells computing power to customers such as Microsoft, which alone accounted for <a href="https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm">67% of its 2025 revenue</a>.</p>
        <p>Nvidia supplies CoreWeave with GPUs and owns a stake in the company. It also <a href="https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm">agreed to buy certain computing capacity that CoreWeave leaves unsold</a> through April 2032, subject to delivery, service availability, and termination terms. CoreWeave disclosed an initial order value of $6.3 billion. If demand comes in slower than expected, Nvidia could feel it twice. It could sell fewer chips and have to pay for some of the computing capacity that goes unsold.</p>
        <p>Then I watched Anthropic go public. It priced at $83, opened at $111.50, and <a href="https://www.reuters.com/business/anthropic-breaks-below-83-ipo-price-debut-rally-unravels-2026-11-24/">traded below $83 within days</a>. Its <a href="https://www.sec.gov/Archives/edgar/data/2157947/000215794726000004/xslF345X06/form4-11232026_101129.xml">CEO</a> and <a href="https://www.sec.gov/Archives/edgar/data/2130357/000215812026000003/xslF345X06/form4-11232026_101148.xml">president</a> each sold about $280 million of stock to the IPO underwriters at the offering price. Meanwhile, Nvidia put about <a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm">$10 billion into Anthropic</a> through a private placement alongside the IPO. That’s the part I keep coming back to. A public investor can change their mind about an AI company in an afternoon. Nvidia has put billions into one, and it could take years to see how that bet pays off.</p>
        <p>That’s the part that feels like an IOU to me. Applied Digital is counting on lease payments. CoreWeave is counting on customers to buy computing time. Nvidia has agreed to cover some of what goes unsold. The contracts tell us who owes whom. Whether the buildout pays off depends on what businesses can do with all that computing power and how much they’ll pay for it. Better chips could make software possible that we can barely imagine today. A business still has to find a use for it, trust it with its data, and decide it’s worth the money. A cybersecurity incident can make that decision take longer. The interest payments keep coming due.</p>
        <p>I thought that by the time the industry was committing this much money, I’d be able to see more of the plan. Which customers are ready to pay? What will it cost to secure the systems they’ll use? How long can a project carry itself if adoption takes twice as long as expected? Some of these bets may pay off. But this is where I keep landing, back at the question I had in class. <strong>The market can change its mind in six days. The leases run for 15 years. And some of the customers everyone’s counting on are still figuring out what they’d buy.</strong></p>
        <h2 id="off-balance-sheet-commitments" className="article-section-heading">November 29 update — What it costs to stay ahead</h2>
        <p>The more I look at Nvidia’s financials, the more I think about Iomega. R&amp;D is how Nvidia got ahead. How much will it cost to stay there? Nvidia reported <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm">$7.45 billion in R&amp;D expense for the October quarter, up from $4.71 billion a year earlier</a>. That’s about 58% more in a year. I’d like to know what Nvidia originally expected to spend to develop and test the next generation of chips. The filings show how quickly spending grew. They give us little visibility into what Nvidia originally budgeted for individual projects.</p>
        <p>Then you have to make the chips and sell them. Nvidia’s <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm">supply commitments rose from $279 billion to $390 billion in a quarter</a>, largely because it was securing memory for several years. That gives me a sense of how far ahead Nvidia has to commit to parts before it knows where every chip can be sold. These chips are also a U.S. national security concern, which can change the economics after Nvidia has already placed orders. When the U.S. imposed a license requirement on H20 exports to China, Nvidia recorded a <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm">$4.5 billion charge for excess inventory and purchase obligations</a>.</p>
        <p>The <a href="https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf#page=32">Fed’s November report</a> shows how far that kind of long-term exposure extends. Across seven tech companies, it counted more than $3 trillion in undiscounted commitments, including leases that hadn’t started, guarantees, and contracts that require payment even if the buyer uses less than agreed. Nvidia separately disclosed $102 billion in cloud service and data center lease commitments and up to $118 billion in gross guarantee exposure. Those figures cover different obligations, and the guarantees depend on what happens down the road. What I’m wondering now is how much Nvidia has to spend to keep its lead, and how much it can earn back if the rules change after the money’s committed.</p>
        <p>That brings me back to pricing. A newer GPU can be more powerful, but a cloud operator still has to decide what it can afford to pay for it. How many hours can it rent the chip out, and at what rate? If customers push back on the hourly price or too many hours go unsold, the operator has less room to pay for its next round of hardware. That’s where I’d expect pricing pressure to reach chipmakers. And if an operator upgrades before earning back what it paid for the last generation, the resale value of those older chips matters too.</p>
        <p>So far, some of the prices are moving in the other direction. On Nvidia’s November earnings call, <a href="https://s201.q4cdn.com/141608511/files/content_files/NVDA-3Q27-Earnings-Transcript.pdf">Colette Kress said some older Hopper GPUs were renewed on multiyear rental contracts at up to twice their original rates</a>. I can see why a cloud provider would keep those chips running if customers are still paying for the work they can do. A rental rate tells me what someone is willing to pay for computing time. I’d also want to see how often the chips are rented and what they cost to finance and run.</p>
        <p>Some projects are already hitting delays. <a href="https://www.fidelity.com/news/article/default/202609241858RTRSNEWSCOMBINED_KBN3VA2UG-OUSBS_1">Reuters reported that Oracle issued a force majeure notice tied to the Jupiter data center project in New Mexico</a>, and <a href="https://www.reuters.com/world/asia-pacific/us-chip-curbs-will-slow-asia-data-center-investment-fitch-says-2026-11-26/">Fitch warned that new U.S. chip curbs could delay financing for some projects in Asia</a>. Those are different pressures, but they both change the timing. If a data center opens late, it starts earning money later. If customers rent fewer hours than planned once it opens, it takes longer to earn back what it cost to build. I’m watching how much Nvidia’s customers can afford to pay for the next generation of chips when they’re still trying to make the last round of spending work.</p>
        <h2 className="article-section-heading">Sources and related work</h2>
        <ul>
          <li><Link href="/portfolio">DeCodes Portfolio</Link> and <Link href="/speaking">Speaking</Link></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm">Nvidia FY2026 10-K</a> and <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/supplementalfinancialinfor.htm">Q3 FY2027 supplemental financial information</a></li>
          <li><a href="https://s201.q4cdn.com/141608511/files/content_files/NVDA-3Q27-Earnings-Transcript.pdf">Nvidia’s November 17 earnings call</a> and <a href="https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Board-Reinstates-Jensen-Huang-as-President-CEO-and-Board-Director/">reinstatement announcement</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm">Applied Digital FY2026 10-K</a>, <a href="https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm">CoreWeave 2025 10-K</a>, and <a href="https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm">CoreWeave capacity agreement filing</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm">Anthropic’s final prospectus</a>, <a href="https://www.sec.gov/Archives/edgar/data/2157947/000215794726000004/xslF345X06/form4-11232026_101129.xml">Dario Amodei’s Form 4</a>, and <a href="https://www.sec.gov/Archives/edgar/data/2130357/000215812026000003/xslF345X06/form4-11232026_101148.xml">Daniela Amodei’s Form 4</a></li>
        </ul>
      </>
    ),
  },
  "cyberwar-critical-infrastructure-ai-governance": {
    slug: "cyberwar-critical-infrastructure-ai-governance",
    tag: "Global De",
    title: "A Decade After Cyberwar, We’re Still Catching Up on Cybersecurity",
    date: "November 25, 2026",
    description: "Watching VICELAND’s Cyberwar a decade ago made me take online conflict seriously. What have we done since to protect critical infrastructure and govern frontier AI?",
    seoTitle: "Cyberwar, Critical Infrastructure and AI Governance",
    seoDescription: "A decade after VICELAND’s Cyberwar, what can the U.S. do to protect critical infrastructure, strengthen data privacy, and hold frontier AI labs accountable?",
    seoKeywords: ["VICELAND Cyberwar", "critical infrastructure cybersecurity", "AI governance", "frontier AI safety testing", "data privacy", "Volt Typhoon"],
    content: (
      <>
        <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:items-start">
          <div>
            <p>This piece started because I was following a cybersecurity analyst who keeps an archive of malware going back to the early 2000s. Seeing that history in one place sent me back to the news with a different question. How much have we changed the way we defend our systems since then?</p>
            <p>I still remember watching VICELAND’s <em>Cyberwar</em> about ten years ago. I kept coming back to one idea: the next world war might be fought online. What stayed with me was how much of that conflict was already visible. Some people used hacking as a form of protest. Others used it to steal data, extort companies, or advance the interests of a government. Their motives varied, but the consequences could reach people who had no part in the conflict.</p>
            <p>By the time COVID-19 pushed more of our lives online, I expected that dependence to make cybersecurity a bigger priority. Instead, it still felt as though it took a breach or an outage to get people to ask whether an institution had the staff, funding, and authority to fix weaknesses it already knew about.</p>
          </div>
          <figure className="m-0 min-w-0">
            <iframe
              className="aspect-video w-full rounded-lg border-0"
              src="https://www.youtube-nocookie.com/embed/6pzRww-4X30?start=3861&end=5153"
              title="Who Is Anonymous? — VICELAND Cyberwar, Season 1, Episode 1"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <figcaption className="mt-2 text-sm">
              <em>Cyberwar</em>, Season 1, Episode 1. <a href="https://www.youtube.com/watch?v=6pzRww-4X30&t=3861s" target="_blank" rel="noopener noreferrer">Watch the full episode on YouTube</a>.
            </figcaption>
          </figure>
        </div>

        <h2 className="article-section-heading">We knew critical infrastructure was a target</h2>
        <p>Watching <em>Cyberwar</em> in the 2010s made me pay attention to how vulnerable essential services were. Some accounts were difficult to verify independently, but the public record already showed that attackers were targeting U.S. infrastructure. Federal agencies later documented a <a href="https://www.cisa.gov/sites/default/files/2023-03/AA21-201A_Chinese_Gas_Pipeline_Intrusion_Campaign_2011_to_2013_508c.pdf">2011–2013 campaign against U.S. natural gas pipeline operators</a>. Federal prosecutors also <a href="https://www.justice.gov/usao-sdny/pr/manhattan-us-attorney-announces-charges-against-seven-iranians-conducting-coordinated">alleged a 2013 intrusion into the control system at New York’s Bowman Dam</a>.</p>
        <p>In Ukraine, the risk became a blackout. The <em>Cyberwar</em> episode <a href="https://www.youtube.com/watch?v=KtmItYMJlFo">“Lights Out in Ukraine”</a> examined the December 2015 attack that cut power to parts of the country. The <a href="https://www.justice.gov/usao-wdpa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware">U.S. Justice Department later charged Russian military intelligence officers</a> in connection with operations that included attacks on Ukraine’s grid in 2015 and 2016.</p>
        <p>U.S. agencies have since identified multiple state-linked groups targeting critical infrastructure, including <a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-249a">actors affiliated with Russia’s military intelligence Unit 29155</a> and <a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a">Volt Typhoon, which agencies attributed to the Chinese government</a>. In the Volt Typhoon case, agencies confirmed access to U.S. networks across communications, energy, transportation, and water. They assessed that the group was positioning itself to disrupt essential services in a future crisis and reported indications that it had retained access in some networks for at least five years.</p>
        <p>In December 2025, a <a href="https://www.ic3.gov/CSA/2025/251209.pdf">joint cybersecurity advisory</a> identified pro-Russia hacktivist groups including Cyber Army of Russia Reborn and Z-Pentest among those targeting critical infrastructure in the U.S. and elsewhere. The advisory named water and wastewater, energy, and food and agriculture among the sectors targeted and described impacts ranging from disruption to physical damage. A decade after the attack in Ukraine, the systems that keep everyday services running were still in the sights of multiple groups.</p>
        <p>In July 2026, the <a href="https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions">FBI and EPA reported incidents at water and wastewater utilities in at least seven states</a>. Some incidents degraded operations, with reported effects including loss of water pressure and flooding.</p>
        <p>On November 24, 2026, <a href="https://apnews.com/article/bfa6d3b02e3b0e2779dfb613c900bd77">the Associated Press reported a breach of an unclassified CIA system</a> used to handle intelligence from publicly available sources, citing a person familiar with the incident. <a href="https://www.washingtonpost.com/national-security/2026/11/24/hackers-breach-cia-unclassified-computer-system/">The Washington Post reported other federal agency cyberattacks that month</a>, including at the FBI and Department of Agriculture. How quickly can an organization detect unauthorized access, figure out what was exposed, and keep operating while it responds?</p>
        <p>Following these stories back to back has made me think more carefully about who had access and what motivated the people behind an incident. Investigators may need to consider whether someone inside an organization was involved or whether an outside actor used a trusted account. And some hackers have used intrusions as political protest, a history that <a href="https://www.vice.com/en/article/cyberwar-anonymous-episode/">VICELAND explored in its episode on Anonymous</a>. When people feel that institutions ignore their grievances, some may turn to hacking to draw attention to them. For any individual breach, it takes evidence to establish who was behind it and why.</p>
        <p>I’ve watched security get discussed like an insurance premium: an expense you question until something happens. I want organizations that provide essential services to fund defensive teams as part of running the business. In the U.S., I think that means having a core team based here, with the staffing and authority to investigate an incident and make decisions when service is on the line.</p>
        <p>For a water utility, that can mean keeping service running while a compromised system is isolated. For a bank, it can mean protecting customer records and keeping payments available at the same time. Those responsibilities take years of investment. A recovery plan needs to be rehearsed, and a small utility still needs enough people to put it into practice on a bad day.</p>

        <h2 className="article-section-heading">AI security starts before release</h2>
        <p>Working as a liaison with frontier AI companies made me pay closer attention to what happens before a model reaches the public. Employees, contractors, and outside evaluators may need access during development and testing. In the verification process I encountered, a third-party vendor scanned my face and matched it against a government-issued ID. That check can help establish who is present at enrollment. It has limits when someone is paid to lend their identity, and it leaves open the question of who controls the account afterward.</p>
        <p>With so much personal information already exposed, I also want to know what happens to the ID and facial data collected during verification. <a href="https://pages.nist.gov/800-63-4/sp800-63a.html">NIST’s digital identity guidelines</a> call for collecting only the data needed for identity proofing. Frontier AI labs should already have had security rules in place before opening pre-release testing. Limit access to what each person needs, monitor for misuse, revoke access quickly, and set clear rules for how long vendors can keep identity data.</p>
        <p>OpenAI has described offering a cybersecurity-focused version of GPT‑5.4 through <a href="https://openai.com/index/scaling-trusted-access-for-cyber-defense/">a trusted-access program for defensive work</a>. A model can help defenders find and fix weaknesses, and some of the same capabilities can be misused. I want labs to explain how they test for misuse, what findings would delay a launch or limit access, and who has the authority to make that decision when a release is already on the calendar.</p>
        <p>The pressure to ship is real. That makes it all the more important to decide, before testing starts, which findings would justify holding a release. Otherwise, the people reviewing the evidence have to make that call at the moment when the business has the most riding on the launch.</p>

        <h2 className="article-section-heading">What Congress could require</h2>
        <p>Listening to University of Ottawa law professor Michael Geist discuss <a href="https://www.michaelgeist.ca/2026/11/three-fixes-for-lawful-access-making-the-case-for-amending-bill-c-22-at-the-senate-national-security-committee/">Canada’s lawful access proposal</a> brought me back to the relationship between privacy and security. His Senate testimony asked how Canada could give investigators the tools they need while protecting privacy and taking the cybersecurity consequences seriously. That same scrutiny belongs in U.S. debates about who can access sensitive information, under what authority, and with what oversight.</p>
        <p><a href="https://www.ised-isde.canada.ca/site/ised/en/voluntary-code-conduct-responsible-development-and-management-advanced-generative-ai-systems">Canada’s voluntary code for advanced generative AI</a> outlines practices companies can adopt. The <a href="https://digital-strategy.ec.europa.eu/en/faqs/guidelines-obligations-general-purpose-ai-providers">European Union’s AI Act imposes legal duties on providers of general-purpose models that pose systemic risk</a>, including model evaluations, serious incident reporting, and cybersecurity protections. The EU approach gives Congress a concrete example of how to tie stronger obligations to the risk a model poses.</p>
        <p>I’d start with three obligations for developers of the highest-risk models. Require independent testing in secure environments before release, with documented criteria for delaying or limiting deployment. Require companies to show how they protect personal data and control access to unreleased models. And require timely reporting of serious incidents to a regulator that can demand corrective action. On the infrastructure side, Congress should pair security requirements with sustained funding for operators that lack the staff or budget to modernize systems and test how they’ll recover.</p>
        <p>When I think back to <em>Cyberwar</em>, I remember wondering what it would take for people to treat these threats as urgent. A decade later, I’d ask a more specific question. Who has the money and authority to fix a problem when someone raises it, and who answers for the decision if it gets put off?</p>

        <h2 className="article-section-heading">Sources</h2>
        <ul>
          <li><a href="https://www.vicetv.com/en_us/video/who-is-anonymous/5771776a4939b9e7078f1f55">VICE TV’s episode listing for Who Is Anonymous?</a></li>
          <li><a href="https://www.vice.com/en/article/cyberwar-anonymous-episode/">VICE’s reporting on Anonymous and political protest</a></li>
          <li><a href="https://www.cisa.gov/sites/default/files/2023-03/AA21-201A_Chinese_Gas_Pipeline_Intrusion_Campaign_2011_to_2013_508c.pdf">CISA advisory on the 2011–2013 gas pipeline campaign</a></li>
          <li><a href="https://www.justice.gov/usao-sdny/pr/manhattan-us-attorney-announces-charges-against-seven-iranians-conducting-coordinated">Justice Department account of the Bowman Dam intrusion</a></li>
          <li><a href="https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions">FBI and EPA alert on disruptions at water and wastewater utilities</a></li>
          <li><a href="https://www.youtube.com/watch?v=KtmItYMJlFo">VICE TV’s clip from Lights Out in Ukraine</a></li>
          <li><a href="https://www.justice.gov/usao-wdpa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware">Justice Department announcement of charges related to the Ukrainian power grid attacks</a></li>
          <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-249a">Joint advisory on Russian military intelligence activity</a></li>
          <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a">CISA’s joint advisory on Volt Typhoon</a></li>
          <li><a href="https://www.ic3.gov/CSA/2025/251209.pdf">December 2025 joint advisory on pro-Russia hacktivists targeting critical infrastructure</a></li>
          <li><a href="https://apnews.com/article/bfa6d3b02e3b0e2779dfb613c900bd77">Associated Press reporting on the CIA breach</a></li>
          <li><a href="https://www.washingtonpost.com/national-security/2026/11/24/hackers-breach-cia-unclassified-computer-system/">The Washington Post’s reporting on federal cyberattacks</a></li>
          <li><a href="https://pages.nist.gov/800-63-4/sp800-63a.html">NIST’s guidelines on identity proofing and enrollment</a></li>
          <li><a href="https://openai.com/index/scaling-trusted-access-for-cyber-defense/">OpenAI’s trusted-access program for cyber defense</a></li>
          <li><a href="https://www.michaelgeist.ca/2026/11/three-fixes-for-lawful-access-making-the-case-for-amending-bill-c-22-at-the-senate-national-security-committee/">Michael Geist’s Senate committee remarks</a></li>
          <li><a href="https://www.ised-isde.canada.ca/site/ised/en/voluntary-code-conduct-responsible-development-and-management-advanced-generative-ai-systems">Canada’s voluntary AI code</a></li>
          <li><a href="https://digital-strategy.ec.europa.eu/en/faqs/guidelines-obligations-general-purpose-ai-providers">European Commission guidance on general-purpose AI</a></li>
        </ul>
      </>
    ),
  },
  "maybe-we-do-need-a-mac-at-work": {
    slug: "maybe-we-do-need-a-mac-at-work",
    tag: "Business Builder",
    title: "Maybe We Do Need a Mac at Work",
    date: "November 21, 2026",
    description: "What two weeks of outages made me ask about technology vendors, cost savings, and how much work we can still do offline.",
    seoKeywords: ["technology vendor risk", "Microsoft 365 outages", "business continuity", "offline work", "cybersecurity budgets", "technology upgrades", "AI security"],
    seoDescription: "A look at the cost of relying on one technology vendor and what businesses can still do when a critical service goes down.",
    content: (
      <>
        <p><em>What two weeks of outages made me ask about technology vendors, cost savings, and how much work we can still do offline.</em></p>
        <p>When Microsoft 365 goes down, how much of your job can you still do? Can you open the document you were working on? Can you reach your team? Can you find the instructions for what to do during an outage if those instructions are stored in the same place as everything else?</p>
        <p>That’s what I kept thinking about in November, when disruptions hit Microsoft 365, JPMorgan Chase, and the FAA within days of one another. Microsoft traced its disruption to a <a href="https://labs.cloudsecurityalliance.org/research/csa-research-note-november-outage-cluster-correlated-fragili/" target="_blank" rel="noopener noreferrer">software defect</a>. Chase reported a software bug in systems it ran on its own premises. The FAA issued a nationwide ground stop after a communications failure. The agency said its <a href="https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers" target="_blank" rel="noopener noreferrer">network vendor had been installing a new router</a> at the site. That made me wonder how the FAA chose the vendor and what it required the vendor to prove before upgrading a network that air traffic controllers depend on. The timing invited speculation about AI and coordinated cyberattacks, but the <a href="https://www.reuters.com/world/us-official-says-recent-tech-woes-not-tied-cyberattacks-2026-11-17/" target="_blank" rel="noopener noreferrer">public accounts pointed to separate failures</a>. Each one made me ask how much of an ordinary day depends on systems most of us have no way to work around.</p>
        <p>I understand why a company would want its Windows laptops, email, documents, and employee accounts to work together. One vendor can make those things easier to buy and manage. The price can look good in a strategy meeting. What I don’t understand is how you can approve that deal without asking someone to show you what employees will still be able to do when a service they all depend on goes down.</p>
        <p>Twenty years ago, plenty of office work could continue for a while without a connection. You could open a file saved on your computer, finish what you were doing, and send it later. I’m thinking about that ordinary ability to keep working. If the company’s outage instructions now live behind the same sign-in as its email and shared files, where exactly are people supposed to go for help?</p>
        <p>And yes, part of me thought, maybe we do need a Mac at work. But if I open the Mac and have to sign in through the same service that’s down, all I’ve got is a different laptop telling me I can’t work. That’s what I mean when I say companies need to diversify. Give people a second way to do the work that has to get done. A separate way to reach employees or an offline copy of the procedures they need can do more for them in that moment than another subscription.</p>
        <p>There’s only so much money you can save on technology before you have to ask where the cost went. The discount on a contract is easy to put in a spreadsheet. How do you account for hours of work that stop, payments customers can’t make, or staff trying to piece together instructions while the usual channels are down? Vendor quality should include how the vendor tests updates, how quickly it tells you what went wrong, and whether it can show that its recovery plan works. I’d want the cost of keeping essential operations going on the same page as the vendor’s price.</p>
        <p>Especially when technology is changing this quickly, I’d expect every major upgrade to come with a plan for what happens if it fails. That belongs in the strategy meeting with the CIO or CTO, while there’s still time and money to do something about it. Can we roll back the change? Which teams can work offline? Who has the authority to decide what stays open and what has to pause? A service outage and a suspected breach call for different decisions. In a breach, taking a system offline may be the right move. In either case, somebody inside the company needs to know what comes next.</p>
        <p>I’m sure some version of that plan is already on somebody’s memo. What I want to know is whether anybody has tried it. Give a team an hour without its usual tools and see what happens. Can they reach the person who makes the decision? Can they get the procedures? Can they finish the work that has to go out that day?</p>
        <p>That’s also where I think the conversation about AI gets too vague. When someone says these are the downsides of AI, what exactly do they mean? An attacker using AI to speed up work they could already do is one concern. A company giving a new AI tool access to systems it needs to protect is another. Organized attacks predate today’s AI tools, and critical infrastructure operators have been getting concrete advice on how to prepare for years. In 2024, federal agencies were already urging water utilities to <a href="https://www.cisa.gov/sites/default/files/2024-02/fact-sheet-top-cyber-actions-for-securing-water-systems.pdf" target="_blank" rel="noopener noreferrer">inventory their systems, back them up, and practice responding to incidents</a>.</p>
        <p>I want companies to use AI where it makes sense. I also want them to put real money behind the people who defend their systems and help the business recover. An IT team already has a full-time job keeping things running. For a bank, an airline, or a public agency, cybersecurity needs dedicated staff and a budget. The people who run the business also need enough expertise in-house to make decisions while a vendor is still figuring out what happened.</p>
        <p>The next time leadership says an upgrade is going to save money, I’d like them to show us the fallback at the same meeting. If a critical service goes down tomorrow morning, what can your team still do by noon?</p>
        <h2 id="sources" className="article-section-heading">Sources</h2>
        <ul>
          <li><a href="https://labs.cloudsecurityalliance.org/research/csa-research-note-november-outage-cluster-correlated-fragili/" target="_blank" rel="noopener noreferrer">Cloud Security Alliance analysis of the November outages</a></li>
          <li><a href="https://www.reuters.com/world/us-official-says-recent-tech-woes-not-tied-cyberattacks-2026-11-17/" target="_blank" rel="noopener noreferrer">Reuters reporting on the FAA and Chase disruptions</a></li>
          <li><a href="https://www.cisa.gov/sites/default/files/2024-02/fact-sheet-top-cyber-actions-for-securing-water-systems.pdf" target="_blank" rel="noopener noreferrer">CISA, EPA, and FBI guidance for water systems</a></li>
        </ul>
      </>
    ),
  },
  "growing-pains-of-technical-advancements": {
    slug: "growing-pains-of-technical-advancements",
    tag: "Life & Growth",
    title: "The Growing Pains of Technical Advancements",
    date: "November 8, 2026",
    description: "An opinion essay on the cost of keeping up: education, unequal access to skills, AI, changing work, creative ownership, and environmental accountability.",
    seoKeywords: ["technological change", "education access", "career development", "AI and jobs", "automation", "AI and copyright", "AI environmental impact"],
    seoDescription: "Who can afford to adapt to technological change? A personal essay on education, AI, work, copyright, and the pressure to keep up.",
    content: (
      <>
        <p className="article-opinion-label">Opinion · Work, education &amp; technology</p>
        <p>Every technology boom comes with an invitation: learn these skills, earn this credential, and prepare for the future. What often goes unspoken is how much that preparation demands and how uncertain the return can be.</p>
        <p>A certificate that opens doors in one region may carry little weight in another. A degree may satisfy an employer’s requirements while leaving its holder with debt and no clear entry point. For someone already balancing work, family, and financial pressure, “keeping up” can become another job.</p>
        <p>These growing pains are often treated as individual shortcomings: you didn’t learn fast enough, choose the right program, or anticipate the next shift. But navigating an industry surge involves more than motivation. It involves geography, money, social connections, and the biases that influence who gets a chance.</p>
        <p>The institutions offering preparation are also trying to keep pace. A new program may promise access to an emerging field while its curriculum struggles to meet changing workplace demands. Students must decide whether to invest, often without enough information to know where that investment will lead.</p>
        <p>The question is not simply how to stay competitive. It is how to pursue opportunity without allowing the pursuit to consume your sense of worth.</p>
        <nav className="article-toc" aria-labelledby="article-toc-title">
          <h2 id="article-toc-title">On this page</h2>
          <ol>
            <li><a href="#preparing-for-a-moving-target">Preparing for a moving target</a></li>
            <li><a href="#who-can-afford-to-adapt">Who can afford to adapt?</a></li>
            <li><a href="#when-the-institutions-are-catching-up-too">When the institutions are catching up, too</a></li>
            <li><a href="#appreciating-ai-while-questioning-its-costs">Appreciating AI while questioning its costs</a></li>
            <li><a href="#am-i-helping-it-take-someone-s-job">Am I helping it take someone’s job?</a></li>
            <li><a href="#the-changes-reach-beyond-the-workplace">The changes reach beyond the workplace</a></li>
            <li><a href="#when-someone-else-s-work-becomes-a-shortcut">When someone else’s work becomes a shortcut</a></li>
            <li><a href="#environmental-concern-deserves-a-specific-conversation">Environmental concern deserves a specific conversation</a></li>
            <li><a href="#finding-a-pace-that-belongs-to-you">Finding a pace that belongs to you</a></li>
            <li><a href="#sources">Sources</a></li>
          </ol>
        </nav>
        <h2 id="preparing-for-a-moving-target" className="article-section-heading">Preparing for a moving target</h2>
        <p>There is no shortage of advice about preparing for the future. Go to college. Get certified. Learn independently. Build a portfolio. Find a mentor.</p>
        <p>What is harder to find is guidance that accounts for your circumstances.</p>
        <p>Will employers in your region recognize the certificate you are considering? Does the program teach skills you can practice and demonstrate? Can you afford the time required to finish it? And if the opportunities are somewhere else, can you realistically relocate?</p>
        <p>Access to an online course does not necessarily mean access to the career advertised alongside it. Someone may complete the training while still living far from employers offering entry positions. Remote work can expand the possibilities, but those positions can also come with location restrictions and considerable competition.</p>
        <p>Even good advice has a context. A person describing how they entered an industry may have started under different hiring conditions. They may have had connections, financial support, or the freedom to accept an unpaid opportunity. Their experience can be useful without being a reliable map for everyone else.</p>
        <p>That leaves people making consequential decisions with incomplete information. A learning path becomes a calculation involving money, time, hope, and the possibility of having to start again.</p>
        <h2 id="who-can-afford-to-adapt" className="article-section-heading">Who can afford to adapt?</h2>
        <p>The instruction to remain adaptable sounds straightforward until we consider what adaptation requires and how people are supposed to pay for it.</p>
        <p>For students who depend on financial aid, changes to <a href="https://studentaid.gov/understand-aid/eligibility" target="_blank" rel="noopener noreferrer">eligibility rules</a>, funding, or the FAFSA application process can complicate an already difficult decision. Uncertainty about available assistance can affect whether someone pursues a degree, delays enrollment, or looks for another route into a field. Tax rules can add another layer when they affect household finances or <a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" target="_blank" rel="noopener noreferrer">education benefits</a>.</p>
        <p>A certificate program, free course, or installment payment option may become the more manageable choice. These paths can offer valuable training. But choosing one because it fits your goals is different from choosing it because a degree has become financially out of reach. A less expensive program may still leave someone facing employers who require a degree.</p>
        <p>Tuition is only part of the calculation. Someone with savings may be able to reduce their working hours to study. Someone supporting a household may have to fit coursework around shifts and caregiving. Even a free program requires time, access to technology, and enough energy to learn.</p>
        <p>Race, gender, and socioeconomic status can shape these experiences, too. They do not determine someone’s ability, but discrimination and unequal access to resources can influence whose qualifications are recognized and who gets an opportunity to demonstrate what they know.</p>
        <p>Professional connections matter. So does having someone who can explain the unwritten rules of an industry. Even the freedom to make a mistake, choose an unhelpful course, or change direction is a resource.</p>
        <p>When these differences disappear from the conversation, success becomes easy to explain as effort, and difficulty becomes easy to interpret as failure.</p>
        <p>Many industries are telling people that new skills are necessary. We should pay equal attention to whether the pathways to acquiring them remain affordable, accessible, and recognized by the employers asking for them.</p>
        <h2 id="when-the-institutions-are-catching-up-too" className="article-section-heading">When the institutions are catching up, too</h2>
        <p>Educational institutions face their own pressure to respond to emerging industries. New programs can be a meaningful attempt to prepare students for changing work.</p>
        <p>But introducing a program and supporting it well are different undertakings.</p>
        <p>A curriculum needs thoughtful development and regular review. Instructors need time and resources to update their knowledge. Students need practical experience, appropriate equipment, and a clear understanding of what their education will prepare them to do.</p>
        <p>There is a balance to maintain. A program focused too narrowly on a particular tool may lose relevance as that tool changes. A program that stays too far removed from workplace practices may leave students struggling to apply what they have learned.</p>
        <p>Students bear the consequences when that balance falls short. They can finish a qualification only to discover that employers expect another credential, a stronger portfolio, or experience they have not had the opportunity to gain.</p>
        <p>After investing in preparation, they are asked to prepare again.</p>
        <p>No institution can predict every industry shift. Still, students deserve transparent claims about career outcomes and a curriculum that receives sustained attention. The responsibility to stay current cannot rest entirely on the person paying to learn.</p>
        <h2 id="appreciating-ai-while-questioning-its-costs" className="article-section-heading">Appreciating AI while questioning its costs</h2>
        <p>These pressures become especially personal for me in conversations about artificial intelligence.</p>
        <p>I like what AI can help me do. I appreciate being able to explore an unfamiliar subject, organize questions, and find a starting point for gathering information. That access has value to me, even though the information still needs to be checked.</p>
        <p>Yet admitting that appreciation can come with guilt.</p>
        <p>I see posts predicting whose job will disappear next. I hear concerns about environmental damage. Within my own social circle, some people’s opposition to AI is strong enough that I struggle to know where to begin explaining my perspective.</p>
        <p>I want to take those concerns seriously. I also want room to talk about why I find the technology useful.</p>
        <p>Part of the difficulty is that “AI” has become an enormous container for different systems and applications. It encompasses computational approaches used to recognize patterns, <a href="https://oecd.ai/en/wonk/ai-system-definition-update" target="_blank" rel="noopener noreferrer">make predictions, generate content</a>, and perform other tasks associated with intelligence. The chatbot someone uses to explore a topic is one application within a much broader field.</p>
        <p>In everyday conversation, that complexity can collapse into a single presence: AI. Something powerful, vaguely understood, and seemingly everywhere.</p>
        <p>It begins to resemble a boogeyman. Meanwhile, the specific systems and the people deciding how to use them become harder to see.</p>
        <h2 id="am-i-helping-it-take-someone-s-job" className="article-section-heading">Am I helping it take someone’s job?</h2>
        <p>Sometimes I catch myself asking: Am I helping AI take someone’s job simply by using it?</p>
        <p>Then I have to slow down and examine what I mean.</p>
        <p>A job usually contains many tasks. <a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" target="_blank" rel="noopener noreferrer">Automating some of them can change the role</a> without replacing everything a person does. Those tasks might involve organizing information, processing documents, or completing repetitive steps. Automation can affect cognitive work as well as physical work.</p>
        <p>Responsibilities may shift toward reviewing results, handling exceptions, maintaining systems, or making sure an automated process has accurate data, appropriate context, and a clear purpose. Someone still has to consider whether the output makes sense and whether the process serves the people it is supposed to serve.</p>
        <p>But I cannot assume that every displaced task will become a better opportunity for the same worker.</p>
        <p>An employer might invest in training, reduce staffing, or raise expectations for the employees who remain. New responsibilities can emerge without affected workers receiving a path into them.</p>
        <p>That is why “AI will take your job” feels like an incomplete explanation. It leaves out decisions about staffing, training, ownership, and how financial gains will be distributed.</p>
        <p>My use of a tool connects me to that larger economy, but it does not give me control over an employer’s decisions. I can appreciate its usefulness while asking whether workers have a meaningful voice in how their work changes.</p>
        <h2 id="the-changes-reach-beyond-the-workplace" className="article-section-heading">The changes reach beyond the workplace</h2>
        <p>Technological advancement also influences the legal and financial landscape around an industry.</p>
        <p>It raises questions about who owns work, who is responsible for errors, how personal information is used, and what protections people need. It can change what businesses pay for, which skills they reward, and where investment flows.</p>
        <p>Are we paying close enough attention to how those changes connect?</p>
        <p>A person deciding whether to enroll in a program is also making a financial bet on an industry’s direction. A worker learning to use an automated system may need to understand responsibilities that their employer has not clearly explained. Someone experimenting with a creative tool may encounter disputed questions about ownership.</p>
        <p>People are making everyday decisions within systems whose rules and incentives may be changing around them.</p>
        <p>It is unreasonable to expect everyone to become an expert in computing, labor law, finance, and public policy just to understand their place in that transition. We need institutions that explain these changes clearly and give people meaningful ways to respond.</p>
        <h2 id="when-someone-else-s-work-becomes-a-shortcut" className="article-section-heading">When someone else’s work becomes a shortcut</h2>
        <p>There is another part of this transition that makes me uncomfortable: the ease with which someone can attempt to reproduce another person’s work.</p>
        <p>A game, an app, or a tool can represent years of learning, experimentation, and revision. Seeing someone use new technology to imitate that work quickly, and potentially sell the result, raises questions about what we are rewarding.</p>
        <p>Copying and imitation existed long before AI. What these tools can change is the speed, cost, and scale at which someone can attempt it.</p>
        <p><a href="https://www.copyright.gov/help/faq/faq-protect.html" target="_blank" rel="noopener noreferrer">Building something with similar functionality is not automatically copyright infringement.</a> Copying protected code, artwork, or writing raises different legal questions. But when imitation can happen faster, I wonder whether the systems for protecting creators can respond quickly enough.</p>
        <p>What does it take to identify copying, establish ownership, and pursue a remedy, especially for someone without the resources for a legal dispute?</p>
        <p>Existing rules still matter. So does whether platforms, enforcement systems, and dispute processes can adequately address how the tools are being used. The ethical concern can be broader still: how much of another person’s effort is being treated as free material, and how honestly is the resulting work being presented?</p>
        <p>This feels especially troubling alongside the constant instruction to develop new skills. People are encouraged to invest in their abilities and create something distinctive while tools can also be used to imitate what they produce.</p>
        <p>I can appreciate AI’s usefulness and still find particular uses exploitative. Access to powerful tools matters, but so do attribution, permission, and creators’ ability to challenge misuse.</p>
        <h2 id="environmental-concern-deserves-a-specific-conversation" className="article-section-heading">Environmental concern deserves a specific conversation</h2>
        <p>The environmental concerns surrounding AI deserve that same clarity.</p>
        <p>The infrastructure supporting these systems requires electricity and manufactured hardware. <a href="https://www.oecd.org/en/publications/oecd-digital-economy-outlook-2024-volume-2_3adf705b-en/full-report/digital-technologies-and-the-environment_c0701b0b.html" target="_blank" rel="noopener noreferrer">Some facilities also use substantial water for cooling.</a> Understanding the consequences means examining where infrastructure is built, how it is powered, what demands it places on local resources, and how equipment is produced and eventually discarded.</p>
        <p>Those questions reach across local communities, national laws, and international supply chains. Countries have different energy systems, regulatory priorities, and enforcement capacities.</p>
        <p><a href="https://www.oecd.org/en/publications/oecd-digital-economy-outlook-2024-volume-2_3adf705b-en/full-report/digital-technologies-and-the-environment_c0701b0b.html" target="_blank" rel="noopener noreferrer">These conversations are happening.</a> But the fact that a concern is being discussed does not tell us whether the response is adequate. We still need to examine whose concerns receive attention, what companies disclose, and whether commitments lead to enforceable protections.</p>
        <p>The continuous development of technology makes accountability more necessary. It does not make every consequence inevitable or acceptable.</p>
        <p>For me, appreciating a tool does not require dismissing its environmental costs. Concern about those costs also leaves room to distinguish between applications, question companies’ decisions, and consider what responsible use should involve.</p>
        <p>That is the conversation I want to have, including with people who reach different conclusions from mine.</p>
        <h2 id="finding-a-pace-that-belongs-to-you" className="article-section-heading">Finding a pace that belongs to you</h2>
        <p>Underneath all these questions is the pressure to keep moving.</p>
        <p>There is always another credential, another tool, another prediction about what will matter next. Other people’s promotions and certificates are visible. The support, setbacks, and financial circumstances behind them often are not.</p>
        <p>It becomes easy to feel behind without ever deciding what you are trying to move toward.</p>
        <p>I do not want curiosity to become a permanent state of panic. I want to learn because something is useful, meaningful, or worth understanding, without every announcement making me afraid that my future is disappearing.</p>
        <p>That requires practical judgment. Before paying for training, we can investigate what accessible jobs require, ask about a program’s curriculum, and speak with people who have completed it. We can give learning a purpose and choose commitments that fit the rest of our lives.</p>
        <p>But individual judgment has limits. Employers need to invest in workers. Educational institutions need to stand behind their promises. Governments need to examine whether protections and public resources match the changes taking place.</p>
        <p>People need the material support to adapt, along with the freedom to question what they are adapting to.</p>
        <p>I want to participate in technological progress without feeling obligated to applaud every use of it. I want to question its costs without feeling that curiosity itself is a betrayal. And I want people trying to find their footing to have more than another instruction to keep up.</p>
        <p>Every technology boom comes with an invitation. We deserve enough information, support, and influence to decide how we answer it.</p>
        <h2 id="sources" className="article-section-heading">Sources</h2>
        <ul>
          <li><a href="https://studentaid.gov/understand-aid/eligibility" target="_blank" rel="noopener noreferrer">Federal Student Aid: Financial Aid Eligibility</a></li>
          <li><a href="https://www.irs.gov/credits-deductions/individuals/education-credits-aotc-and-llc" target="_blank" rel="noopener noreferrer">IRS: Education Credits</a></li>
          <li><a href="https://oecd.ai/en/wonk/ai-system-definition-update" target="_blank" rel="noopener noreferrer">OECD: AI System Definition</a></li>
          <li><a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" target="_blank" rel="noopener noreferrer">ILO: Generative AI and Jobs</a></li>
          <li><a href="https://www.copyright.gov/help/faq/faq-protect.html" target="_blank" rel="noopener noreferrer">U.S. Copyright Office: What Does Copyright Protect?</a></li>
          <li><a href="https://www.oecd.org/en/publications/oecd-digital-economy-outlook-2024-volume-2_3adf705b-en/full-report/digital-technologies-and-the-environment_c0701b0b.html" target="_blank" rel="noopener noreferrer">OECD: Digital Technologies and the Environment</a></li>
        </ul>
      </>
    ),
  },
  "when-nsa-says-update-php-security-alert": {
    slug: "when-nsa-says-update-php-security-alert",
    tag: "Business Builder",
    title: "When the NSA Says Update: Understanding the PHP Security Alert",
    date: "October 22, 2026",
    description: "A guide in plain language to the PHP security warning: how websites work, what failed, what CVE and remote code execution mean, and where AI fits in.",
    seoTitle: "Understanding the NSA PHP Security Alert",
    seoKeywords: ["PHP security alert October 2026", "NSA PHP advisory", "PHP2Shell explained", "CVE-2026-109618", "CVE-2026-109619", "remote code execution explained", "AI vulnerability discovery", "cybersecurity for beginners"],
    seoDescription: "Understand the October 2026 PHP security alert, the flaws behind it, key cybersecurity terms, AI’s role in discovery, and why timely updates matter.",
    content: (
      <>
        <p><strong>Before you begin:</strong> This is a longer read, about 10 to 12 minutes, written for people without a technical background. We’ll unpack the warning, follow a request through a website, and explore how AI is changing the work of finding security flaws.</p>
        <h3>What happened inside widely used web software and why it matters beyond the technical team</h3>
        <p><em>This article discusses the PHP security disclosures and updates released on October 21, 2026. Release information below reflects that announcement; check the linked advisories and your vendor for subsequent guidance.</em></p>
        <p>The <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4630238/nsa-advisory-critical-patches-recommended-for-php-vulnerabilities/" target="_blank" rel="noopener noreferrer"><strong>National Security Agency (NSA)</strong></a>, a U.S. intelligence agency whose cybersecurity mission includes protecting national security systems, issued an urgent warning about critical vulnerabilities affecting PHP. Affected organizations were advised to update immediately or take systems offline if updating was not feasible.</p>
        <p>For someone maintaining an affected system, that calls for immediate attention. For everyone else, it raises a question worth unpacking:</p>
        <p><strong>What is PHP, and why could a problem in it affect so many different organizations?</strong></p>
        <p>For the past month, I have been following cybersecurity discussions more closely, watching researchers describe weaknesses, organizations assess their exposure, and technical discoveries develop into public warnings.</p>
        <p>But following the discussion is different from understanding it.</p>
        <p>Headlines mention “memory corruption,” “CVE numbers,” and “unauthenticated remote code execution.” Those terms explain the urgency to a security professional. But if you do not work in cybersecurity, you might still be asking what actually happened.</p>
        <p>So let’s start with something familiar: opening a website.</p>
        <h2>Your browser is the front door</h2>
        <p>Imagine visiting a website and opening your account page.</p>
        <p>Your browser sends a <strong>request</strong> to a <strong>server</strong>: a computer that provides information or services to other computers.</p>
        <p>The server may run software, retrieve your account information, and assemble a response before sending it back.</p>
        <p>We often talk about “the website” as one thing. Behind it, several components may be working together:</p>
        <div className="article-table-scroll"><table><thead><tr><th scope="col">Component</th><th scope="col">Its job</th></tr></thead><tbody><tr><td><strong>Browser</strong></td><td>Displays the website and sends your requests</td></tr><tr><td><strong>Server</strong></td><td>Provides computing resources and responds to requests</td></tr><tr><td><strong>Hosting provider</strong></td><td>Supplies infrastructure where the website runs</td></tr><tr><td><strong>Web server</strong></td><td>Receives web requests and sends responses</td></tr><tr><td><strong>Application</strong></td><td>Provides features such as accounts, forms, or shopping</td></tr><tr><td><strong>Runtime</strong></td><td>Executes the application’s instructions</td></tr><tr><td><strong>Database</strong></td><td>Stores organized information</td></tr></tbody></table></div>
        <p>These components may share one machine or operate across several services.</p>
        <p>That matters because a weakness in one component can threaten an application that depends on it, even when the page visitors see looks perfectly normal.</p>
        <h2>Where does PHP fit?</h2>
        <p><strong>PHP is a programming language commonly used to build software that runs on the server side of websites.</strong></p>
        <p>Developers write PHP instructions. The <strong>PHP runtime</strong> executes them.</p>
        <p>Those instructions might retrieve an article, process a form, or calculate a shopping cart.</p>
        <p>A simplified journey looks like this:</p>
        <p><strong>Your browser requests a page → the web server receives the request → PHP runs the relevant application instructions → a response returns to your browser.</strong></p>
        <p>PHP is one possible technology in that process. Other websites use different languages, and some primarily deliver prepared files without running PHP.</p>
        <p>The important distinction here is between <strong>application code</strong> and <strong>the runtime executing it</strong>. Both are software. Both need maintenance.</p>
        <h2>Why has PHP been around so long?</h2>
        <p><a href="https://www.php.net/manual/en/history.php.php" target="_blank" rel="noopener noreferrer">PHP began in 1994</a>, when Rasmus Lerdorf created tools for his personal website. Those early tools evolved into a language for generating web content on a server.</p>
        <p>Over time, PHP became part of an extensive ecosystem of applications, hosting services, development tools, and technical expertise.</p>
        <p>It is used by websites of many sizes, from small sites to large institutions and businesses with enterprise infrastructure.</p>
        <p>Large organizations can, however, face a particularly complicated maintenance challenge. They may operate applications built at different times, maintained by different teams, and purchased from different vendors.</p>
        <p>Replacing an established system can require moving data, rebuilding features, checking integrations, and changing business processes. Organizations often maintain existing technology alongside newer systems.</p>
        <p><strong>A language’s age alone does not establish its security.</strong> Whether software is supported, patched, configured appropriately, and maintained matters much more.</p>
        <h2>Picture the website as a restaurant</h2>
        <p>A restaurant provides a useful analogy for what happens behind the screen.</p>
        <div className="article-table-scroll"><table><thead><tr><th scope="col">Website component</th><th scope="col">Restaurant equivalent</th></tr></thead><tbody><tr><td>Your request</td><td>An order</td></tr><tr><td>Web server</td><td>The front desk receiving it</td></tr><tr><td>Application code</td><td>Instructions for preparing it</td></tr><tr><td>PHP runtime</td><td>Machinery carrying out those instructions</td></tr><tr><td>Working memory</td><td>Counter space used during preparation</td></tr><tr><td>Database</td><td>Organized records and stored information</td></tr></tbody></table></div>
        <p>The analogy is not perfect, but it helps us see where the problem sits.</p>
        <p>The reported PHP failures concern how the machinery handles its temporary working space.</p>
        <h2>What does “memory” mean here?</h2>
        <p>Computer memory, usually RAM, is working space used while software runs.</p>
        <p>It is different from a saved file or a database record.</p>
        <p>A program may reserve memory, place information there, use that information, and release the memory when finished. It must track whether the information is ready to use and whether the memory remains valid.</p>
        <p>An <strong>out-of-memory error</strong> occurs when a memory allocation cannot be satisfied, including when a configured limit is reached.</p>
        <p>Software should handle that failure safely. A request failing should not become an opportunity for an outsider to execute code.</p>
        <p>The danger arises when error handling or cleanup acts on invalid internal data.</p>
        <h2>Before the technical details: what is a CVE?</h2>
        <p>Security alerts give vulnerabilities identifiers such as <strong>CVE-2026-109618</strong>.</p>
        <p><strong>CVE</strong> stands for <a href="https://www.cve.org/Resources/Media/Archives/OldWebsite/about/faqs.html" target="_blank" rel="noopener noreferrer"><strong>Common Vulnerabilities and Exposures</strong></a>. Its identifiers help researchers, vendors, and organizations refer to the same vulnerability.</p>
        <p>Think of one as a case number.</p>
        <div className="article-table-scroll"><table><thead><tr><th scope="col">Part</th><th scope="col">What it tells you</th></tr></thead><tbody><tr><td><strong>CVE</strong></td><td>The identification system</td></tr><tr><td><strong>2026</strong></td><td>The identifier’s year component, associated with assignment or public disclosure, not necessarily when the flaw first existed</td></tr><tr><td><strong>109618</strong></td><td>The sequence number identifying the record</td></tr></tbody></table></div>
        <p>The final number is <strong>not a severity rating, a count of attacks, or a reliable publication order</strong>. A larger number does not mean a more dangerous flaw.</p>
        <h3>What about the “9.2 out of 10” rating?</h3>
        <p>PHP rated both vulnerabilities <a href="https://www.php.net/archive/2026.php" target="_blank" rel="noopener noreferrer"><strong>9.2 under CVSS version 4.0</strong></a>. <strong>CVSS</strong> stands for <a href="https://www.first.org/cvss/v4.0/specification-document" target="_blank" rel="noopener noreferrer"><strong>Common Vulnerability Scoring System</strong></a> and is separate from the CVE identifier.</p>
        <p>CVSS describes a vulnerability’s severity using characteristics such as the conditions required for exploitation and its potential impact. A score of <strong>9.2 falls in the Critical range</strong>.</p>
        <p>It does not mean there is a 92% chance of being hacked.</p>
        <p><strong>CVE identifies the issue. CVSS describes its severity.</strong></p>
        <p>Organizations still need to determine whether their systems are affected, how exposed they are, and what protections are in place.</p>
        <h2>What failed inside PHP?</h2>
        <p>The PHP team identified two critical vulnerabilities:</p>
        <div className="article-table-scroll"><table><thead><tr><th scope="col">Identifier</th><th scope="col">Failure described by PHP</th></tr></thead><tbody><tr><td><strong>CVE-2026-109618</strong></td><td>An out-of-memory interruption can leave request data partially initialized. Cleanup may then treat invalid data as valid.</td></tr><tr><td><strong>CVE-2026-109619</strong></td><td>Internal state can persist after its backing memory has been freed. A later request may use that stale state.</td></tr></tbody></table></div>
        <p>Both can allow <strong>unauthenticated remote code execution</strong>.</p>
        <p>In our restaurant analogy, imagine machinery acting on an unfinished order as though it were complete, or following an old reference after the information behind it has been discarded.</p>
        <p>The actual attack involves computer memory. The underlying idea is that software acts on information it cannot safely use.</p>
        <h2>What does “unauthenticated remote code execution” mean?</h2>
        <p>Break the phrase into three pieces:</p>
        <div className="article-table-scroll"><table><thead><tr><th scope="col">Term</th><th scope="col">Meaning</th></tr></thead><tbody><tr><td><strong>Unauthenticated</strong></td><td>The attacker does not need to log in first</td></tr><tr><td><strong>Remote</strong></td><td>The attack can reach the system through a network connection</td></tr><tr><td><strong>Code execution</strong></td><td>The system can be made to execute instructions chosen by an attacker</td></tr></tbody></table></div>
        <p>That is serious because the attacker may be able to move beyond interacting with the website’s intended features and influence what its underlying software executes.</p>
        <p>Their reach still depends on the compromised process’s permissions and surrounding defenses. Code execution does not automatically grant unlimited access to every system in an organization.</p>
        <h2>Is this happening “between the website and the shell”?</h2>
        <p>The flaw occurs <strong>inside the PHP runtime while it handles requests and memory</strong>.</p>
        <p>A <strong>shell</strong> is a program that accepts commands. Attackers sometimes try to obtain shell access after compromising a system, but remote code execution does not require an interactive shell.</p>
        <p>The distinction is:</p>
        <p><strong>Runtime flaw → possible execution controlled by an attacker → possible further access</strong></p>
        <p>The hosting provider supplies the environment. The shell is a command interface. Neither describes the location of this memory handling failure.</p>
        <h2>Why can’t the login page prevent it?</h2>
        <p>A login page protects particular application features. It cannot necessarily protect the underlying software that processes a request before those features run.</p>
        <p><a href="https://www.php.net/archive/2026.php" target="_blank" rel="noopener noreferrer">PHP reports a demonstrated attack</a> against <strong>Apache with mod_php</strong>, which runs PHP inside the Apache web server. In that configuration, the attack can trigger before application code executes. Other PHP configurations serving web requests are also identified as at risk.</p>
        <p>An organization can therefore have passwords, account permissions, and carefully written application code while still needing an urgent runtime update.</p>
        <p>This is one reason security involves several layers.</p>
        <h2>Was AI involved in finding these flaws?</h2>
        <p>Yes. <a href="https://openai.com/index/coordinated-disclosure-of-critical-vulnerabilities/" target="_blank" rel="noopener noreferrer">According to OpenAI</a>, security firm <strong>Calif</strong> identified a critical PHP flaw using <strong>GPT‑5.6 Sol</strong> through its Patch the Planet initiative. <strong>Wiz independently discovered and reported both vulnerabilities</strong>, and PHP’s maintainers led the fixes and release.</p>
        <p>OpenAI describes roughly two months of coordinated response work before disclosure.</p>
        <p>This was research by people using AI tools, followed by validation and work to prepare corrections.</p>
        <p>The public conversation may have felt sudden. The investigation and response behind it took longer.</p>
        <h2>Can AI help attackers, too?</h2>
        <p>Yes. OpenAI’s account warns that capabilities useful for finding vulnerabilities can also help attackers develop offensive tools and exploits more rapidly.</p>
        <p>Two distinctions matter here.</p>
        <p><strong>AI does not automatically make a flaw critical.</strong> Severity depends on the weakness and what exploiting it allows.</p>
        <p><strong>Attacks against many systems existed before modern AI.</strong> Automated scanning and exploitation already allowed attackers to target widely deployed software.</p>
        <p>AI can accelerate parts of that work. Shared technology creates the possibility of exposure across many organizations; faster exploitation can reduce the time available for defenders to respond.</p>
        <p>That combination is what makes timely maintenance so consequential.</p>
        <h2>Who searches for vulnerabilities, and why?</h2>
        <p>A <strong>vulnerability</strong> is a weakness. An <strong>exploit</strong> is a method or piece of code that takes advantage of it.</p>
        <p>Attackers may search for weaknesses to steal information, disrupt services, commit fraud, or obtain access they can sell.</p>
        <p>Defenders search for weaknesses so they can be repaired. They include software maintainers, internal security teams, independent researchers, and penetration testers hired to assess systems.</p>
        <p>Some organizations offer <strong>bug bounties</strong>: financial rewards for eligible vulnerability reports. Researchers must follow each program’s scope and rules, and payment is not guaranteed for every finding.</p>
        <p>Responsible research includes permission where required, careful validation, and reporting through an appropriate process.</p>
        <h2>What should affected organizations do?</h2>
        <p>A <strong>patch</strong> is a software update that corrects a problem. <a href="https://www.php.net/archive/2026.php" target="_blank" rel="noopener noreferrer">In its October 21 announcement</a>, PHP listed fixes in:</p>
        <ul><li><strong>PHP 8.5.12</strong></li><li><strong>PHP 8.4.27</strong></li><li><strong>PHP 8.3.36</strong></li><li><strong>PHP 8.2.35</strong></li></ul>
        <p>Operators can also obtain corrected packages through relevant software vendors. Some vendors apply fixes to older releases, so confirm the corrected package with your vendor rather than relying only on the displayed version number. PHP warns that temporary measures do not completely resolve the vulnerabilities.</p>
        <p>The organizational task extends beyond downloading an update:</p>
        <ol><li><strong>Locate affected systems.</strong> Include applications maintained by outside providers.</li><li><strong>Identify an owner.</strong> Establish who is responsible for each system.</li><li><strong>Apply the appropriate correction.</strong> Coordinate changes with maintainers or vendors.</li><li><strong>Verify the running software.</strong> Confirm that the corrected version is actually in use.</li><li><strong>Assess possible compromise.</strong> A successful update does not establish whether an earlier intrusion occurred.</li></ol>
        <p><strong>A patch being available and a system being patched are two different things.</strong></p>
        <h2>What if a website uses another language?</h2>
        <p>A system that does not run PHP is outside the direct scope of these PHP runtime vulnerabilities. That does not establish its overall security.</p>
        <p>The visible interface also cannot tell the whole story. A React interface, for example, can communicate with a PHP backend. One organization may run several applications using different technologies.</p>
        <p>The useful question is:</p>
        <p><strong>“What software actually runs across this system, and who maintains it?”</strong></p>
        <p>Changing languages is not a substitute for understanding dependencies and keeping them maintained.</p>
        <h2>Why this matters beyond the security team</h2>
        <p>For engineers, this incident concerns runtime behavior, memory handling, and remediation.</p>
        <p>For leadership and audit, it also concerns accountability:</p>
        <ul><li>Do we know where affected software is used?</li><li>Can we reach the teams and vendors responsible?</li><li>Can urgent changes happen outside the routine maintenance schedule?</li><li>What evidence confirms that a correction is running?</li><li>What happens when a system cannot be updated promptly?</li></ul>
        <p>These questions connect a technical flaw to business operations.</p>
        <p>What drew me into this story was the speed of the discussion. What makes it significant is the coordination required underneath it: researchers identifying the weakness, maintainers developing corrections, providers distributing updates, and organizations making sure those updates reach the systems people depend on.</p>
        <p><strong>A security warning becomes protection when someone acts on it and verifies the result.</strong></p>
        <hr />
        <h3>Sources and further reading</h3>
        <ul><li><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4630238/nsa-advisory-critical-patches-recommended-for-php-vulnerabilities/" target="_blank" rel="noopener noreferrer">NSA: PHP update advisory</a></li><li><a href="https://www.php.net/archive/2026.php" target="_blank" rel="noopener noreferrer">PHP: October 2026 security announcements</a></li><li><a href="https://www.php.net/manual/en/history.php.php" target="_blank" rel="noopener noreferrer">PHP: History of PHP</a></li><li><a href="https://openai.com/index/coordinated-disclosure-of-critical-vulnerabilities/" target="_blank" rel="noopener noreferrer">OpenAI: Coordinated disclosure of critical vulnerabilities</a></li><li><a href="https://www.cve.org/Resources/Media/Archives/OldWebsite/about/faqs.html" target="_blank" rel="noopener noreferrer">CVE Program: Identifier explanations</a></li><li><a href="https://www.first.org/cvss/v4.0/specification-document" target="_blank" rel="noopener noreferrer">FIRST: CVSS version 4.0 specification and severity scale</a></li><li><a href="https://www.hackerone.com/terms/disclosure-guidelines" target="_blank" rel="noopener noreferrer">HackerOne: Vulnerability disclosure standards</a></li></ul>
      </>
    ),
  },
  "career-path-not-linear-never-random": {
    slug: "career-path-not-linear-never-random",
    tag: "Life & Growth",
    title: "My Career Path Has Not Been Linear, but It Has Never Been Random",
    date: "August 15, 2026",
    description: "A reflection on connecting participatory budgeting, asset management, international tax, nonprofit consulting, AI, and industrial real estate into one finance story.",
    seoTitle: "My Career Path Has Never Been Random",
    seoKeywords: ["finance career path", "nonlinear career", "J.P. Morgan internship", "EY international tax", "PwC nonprofit consulting", "AI in finance", "industrial real estate", "PropTech", "finance student journey", "global economy"],
    seoDescription: "A finance student's reflection on connecting asset management, international tax, nonprofit consulting, AI, and industrial real estate into one coherent career story.",
    content: (
      <>
        <p>During one of my internships, I attended a lunch with a client and another intern.</p>
        <p>He asked me about my previous experience, so I explained that my first exposure to finance came through J.P. Morgan, where I worked around asset management and investments. After that, I pursued an opportunity with EY in International Tax and Transaction Services.</p>
        <p>His reaction surprised me.</p>
        <p>"How did you get from J.P. Morgan to EY?"</p>
        <p>The question made it sound as though those experiences could not belong to the same career story.</p>
        <p>I tried to explain the connection, but I remember feeling as though I had to defend my own path. From the outside, my decisions may have appeared scattered. I had moved from asset management to international tax and transactions. I would later work in nonprofit consulting and eventually begin exploring artificial intelligence, machine learning, and industrial real estate.</p>
        <p>To me, these opportunities were never disconnected.</p>
        <p>They were different ways of pursuing a question I had been asking since high school: How does the global economy actually work?</p>

        <h2>Entering Finance Without a Family Blueprint</h2>
        <p>Even when each opportunity made sense to me, landing it often felt improbable.</p>
        <p>Sometimes, I felt like a unicorn.</p>
        <p>I do not mean that I believed I was uniquely qualified or somehow more talented than everyone else. I mean that I had no personal reference point for someone with my background entering these institutions.</p>
        <p>My mother was a nurse, and my father worked in engineering and information technology. Their careers taught me discipline, technical problem-solving, and the importance of building useful skills. However, I did not grow up hearing conversations about asset management, investment divisions, recruiting cycles, client-service expectations, or the differences among financial institutions. My parents knew nothing about finance.</p>
        <p>I was learning finance while simultaneously learning the unwritten rules surrounding finance.</p>
        <p>Before entering a major bank, one of my most important experiences was participating in Participatory Budgeting through my local government office focusing on the distribution of state and city funds. That experience introduced me to questions about how communities allocate money, how residents communicate their needs, and how public decisions affect neighborhoods.</p>
        <p>It became part of the story recruiters noticed.</p>
        <p>Participatory Budgeting demonstrated that my interest in finance did not begin with stocks, banking titles, or the prestige associated with working in a large office. It began with an interest in how money is distributed, who participates in financial decisions, and how those choices influence people's lives.</p>
        <p>That visibility helped recruiters imagine me working inside a large bank or a corporate office in the middle of the city, even when I was still learning how to imagine myself there.</p>
        <p>Every opportunity felt like a major breakthrough.</p>
        <p>I would sometimes look around and think, "Wow, I actually landed something like this."</p>
        <p>For someone raised around corporate finance, these environments may have felt familiar. They may have already known the differences among investment banking, asset management, corporate finance, consulting, taxation, and financial technology.</p>
        <p>I did not.</p>
        <p>I had to learn the industry and its internal structure while also trying to perform well enough to remain inside it.</p>
        <p>That difference matters.</p>
        <p>Someone unfamiliar with an inner-city, immigrant, working-class, or non-finance background may look at my resume and question the connection among my experiences. They may see changes in companies, industries, or functions and assume I lacked a clear direction.</p>
        <p>From my perspective, every opportunity exposed me to a professional world I had not previously known existed.</p>

        <h2>The Experience That Led Me to Finance</h2>
        <p>My first experience around asset management and investments intimidated me.</p>
        <p>I was still learning how a large bank operated. There were financial concepts and institutional structures that I had heard of but not yet encountered in real world scenarios. However, that experience also made me curious.</p>
        <p>Instead of deciding that I did not belong, I wanted to understand more. I changed my major and decided to study finance.</p>
        <p>That decision was not about chasing a prestigious title. It was about gaining the vocabulary and technical foundation to understand what I had witnessed.</p>
        <p>How was capital being invested? How were professionals evaluating companies and markets? What information did they use to make decisions? How did those decisions affect businesses and the larger economy?</p>
        <p>Asset management gave me an entry point into those questions.</p>
        <p>It did not give me every answer.</p>

        <h2>Discovering the Structure Behind Global Companies</h2>
        <p>My next opportunity was with EY in International Tax and Transaction Services.</p>
        <p>At the time, I had always been interested in international business, but my understanding was limited.</p>
        <p>I thought operating globally meant that a company had stores, offices, or customers in multiple countries that reported to the head office in the US. I did not understand the financial and operational systems required to support that presence.</p>
        <p>A multinational company may have its headquarters in one country, manufacturing operations in another, warehouses across several regions, and employees working under different tax and regulatory systems.</p>
        <p>Behind those operations are payroll records, accounting systems, transactions, ownership structures, tax requirements, reporting standards, and cross-border financial decisions.</p>
        <p>My experience at EY introduced me to the complexity behind the phrase "global company."</p>
        <p>It helped me understand that international business was not only about where a company sold its products. It was also about how the company organized information, moved capital, reported its activity, and complied with requirements across different jurisdictions.</p>
        <p>This connected directly to a goal I had shared with my economics teacher during my senior year of high school.</p>
        <p>I wanted to understand the global market. I also wanted to understand how decisions made in one country affected companies, workers, and consumers somewhere else.</p>
        <p>International tax and transaction work allowed me to see part of the machinery behind that system.</p>

        <h2>The Mentor Who Helped Me Trust My Direction</h2>
        <p>One of the most valuable outcomes of my EY experience was finding a mentor who has remained in my life for several years.</p>
        <p>I can still contact him when I have questions about where I should position myself, how an industry is changing, or whether a particular opportunity fits the direction I am trying to build.</p>
        <p>He has never treated my curiosity as a problem.</p>
        <p>Instead, he has helped me recognize the connection among my interests, even when I have struggled to explain that connection to other people.</p>
        <p>That type of mentorship is especially important when your career does not follow a familiar template.</p>
        <p>When a path is linear, there are visible steps to follow. When a path crosses industries, functions, and technologies, it can be harder to know whether you are progressing or simply moving.</p>
        <p>A good mentor can help you tell the difference.</p>
        <p>His guidance has repeatedly reminded me that a career can be coherent without being narrow.</p>
        <p>The relationships I developed through these opportunities made navigating unfamiliar spaces easier. Several mentors and colleagues remain people I value and contact today.</p>
        <p>The titles mattered, but the relationships, exposure, and confidence I gained mattered more.</p>

        <h2>Why Nonprofit Consulting Was Personal</h2>
        <p>I later worked in nonprofit consulting through PwC.</p>
        <p>On the surface, this may have looked like another change. In practice, I approached the opportunity using a framework I had developed during my earlier experiences.</p>
        <p>What decision was the team trying to make? What information had the client provided? How would that information support the organization's next action?</p>
        <p>That framework connected finance, consulting, and problem-solving.</p>
        <p>The work also carried personal meaning.</p>
        <p>Growing up as an inner-city New York student, I depended on nonprofit organizations for exposure to opportunities that were not always visible in my immediate environment.</p>
        <p>My family's experiences introduced me to nursing, engineering, and information technology. However, careers in asset management, international taxation, consulting, and corporate finance were not part of my everyday vocabulary.</p>
        <p>Nonprofits helped close that exposure gap.</p>
        <p>They introduced me to industries, educational opportunities, and professional environments that I may not have discovered through my immediate network. They showed me that there were more ways to build a career than the paths I already understood.</p>
        <p>Working with organizations similar to those that had expanded my view of the world felt like an honor.</p>
        <p>It was not a departure from finance or international business. It was another opportunity to understand how organizations use information, manage resources, and make decisions.</p>
        <p>It also allowed me to contribute to institutions serving students whose professional exposure may be as limited as mine once was.</p>

        <h2>Why AI and Industrial Real Estate Fit the Story</h2>
        <p>My current exploration of AI, machine learning, and industrial real estate may look like another unexpected turn.</p>
        <p>I understand why.</p>
        <p>Someone looking only at job titles might struggle to connect asset management, international taxation, nonprofit consulting, website development, AI, and real estate.</p>
        <p>I do not look at them as individual titles.</p>
        <p>I look at the questions connecting them.</p>
        <p>How is capital invested? How do global companies operate? How do organizations use financial information? How does infrastructure support economic activity? How is technology changing the decisions people make?</p>
        <p>AI is influencing each of those questions.</p>
        <p>Companies are investing in models, data centers, software, cybersecurity, cloud infrastructure, and workforce training. Financial institutions are developing AI-supported systems for research, risk management, underwriting, fraud detection, customer service, and internal operations.</p>
        <p>Real estate is also part of that transformation.</p>
        <p>Data centers require land, energy, construction, financing, and ongoing operations. Industrial real estate connects warehouses, manufacturing facilities, transportation networks, and the movement of goods. PropTech is changing how properties are valued, financed, managed, and analyzed.</p>
        <p>Learning about AI within industrial and commercial real estate is therefore not separate from my interest in finance.</p>
        <p>It is helping me understand how technology, capital, infrastructure, and the physical economy connect.</p>
        <p>The <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/" target="_blank" rel="noopener noreferrer">World Economic Forum</a> identifies fintech engineers, big-data specialists, and AI and machine-learning specialists among the fastest-growing roles expected through 2030.</p>
        <p>The <a href="https://www.imf.org/-/media/files/publications/weo/2026/update/july/english/text.pdf" target="_blank" rel="noopener noreferrer">International Monetary Fund</a> has also identified AI-related capital spending as an important force influencing the global economic outlook.</p>
        <p>A <a href="https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html" target="_blank" rel="noopener noreferrer">PwC analysis of AI-exposed industries</a> also found faster productivity growth and a wage premium in jobs with AI skills, which reinforces why technical fluency matters even for people who begin in finance rather than computer science.</p>
        <p>The technology is not developing in isolation. It is affecting investment, productivity, energy demand, employment, real estate, and international competition.</p>
        <p>Understanding that transformation is connected to the goal I have carried since high school.</p>
        <p>I still want to understand how the economy works.</p>
        <p>The difference is that I now understand how many systems must be examined to answer that question.</p>

        <h2>Do Not Let Someone Else Narrow Your Curiosity</h2>
        <p>If you are a finance student interested in AI or technology, do not let someone convince you that your interests are incompatible simply because the opportunity is not located inside a traditional bank.</p>
        <p>Finance exists inside technology companies, real estate organizations, nonprofits, manufacturers, healthcare systems, retailers, governments, and multinational corporations.</p>
        <p>Every organization must allocate resources, evaluate risk, interpret information, and make decisions about the future.</p>
        <p>The institution may change, but the financial questions remain.</p>
        <p>Asking how AI can affect finance within a company that is not a bank is not evidence that you lack direction. It may mean that you understand how widely finance operates.</p>
        <p>Students should still develop expertise. Curiosity should not become an excuse for avoiding depth or moving from one trend to another without learning anything meaningful.</p>
        <p>However, specialization and curiosity do not have to oppose each other.</p>
        <p>A person can build a strong financial foundation while exploring how that knowledge applies across industries. In a workforce being reshaped by technology, the ability to connect disciplines may become an advantage.</p>

        <h2>The Bigger Picture</h2>
        <p>When I consider my experiences together, I do not see a collection of unrelated internships.</p>
        <p>Participatory budgeting introduced me to how communities allocate public resources and make collective financial decisions.</p>
        <p>Asset management introduced me to how capital is invested.</p>
        <p>International tax and transaction work exposed me to the structures behind multinational companies.</p>
        <p>Nonprofit consulting showed me how financial and operational information can support organizations with a social mission.</p>
        <p>Building my website taught me about digital infrastructure and the systems underneath the platforms we use.</p>
        <p>My AI fellowship is helping me examine how technology may change industrial real estate, commercial real estate, and financial decision-making.</p>
        <p>Each experience has given me another piece of the same picture.</p>
        <p>I am still assembling that picture. I am still learning how finance, technology, infrastructure, international business, and economic development connect.</p>
        <p>But I no longer believe that I need to force every interest into one traditional career label before it becomes valid.</p>
        <p>My goal has never been to collect titles for the sake of prestige.</p>
        <p>My goal is to understand how organizations and economies work, then use that understanding to contribute wherever finance, technology, and decision-making meet.</p>
        <p>My career path has not been linear.</p>
        <p>It has never been random.</p>

        <h2>Sources</h2>
        <ol>
          <li>International Monetary Fund, "World Economic Outlook Update: Global Economy in Crosscurrents of War and Technology," July 2026: <a href="https://www.imf.org/-/media/files/publications/weo/2026/update/july/english/text.pdf" target="_blank" rel="noopener noreferrer">IMF World Economic Outlook Update</a></li>
          <li>World Economic Forum, "The Future of Jobs Report 2025," January 2025: <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/" target="_blank" rel="noopener noreferrer">World Economic Forum</a></li>
          <li>PwC, "AI Linked to a Fourfold Increase in Productivity Growth and 56% Wage Premium," June 3, 2025: <a href="https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html" target="_blank" rel="noopener noreferrer">PwC</a></li>
        </ol>
      </>
    )
  },
  "reading-crosscurrents-ai-oil-inflation-q4-2026": {
    slug: "reading-crosscurrents-ai-oil-inflation-q4-2026",
    tag: "De's Financial Takes",
    title: "Reading the Crosscurrents: AI, Oil, Inflation, and the Outlook for Q4 2026",
    date: "August 12, 2026",
    description: "A finance student's Q4 2026 outlook connecting July jobs data, CPI, oil disruptions, AI investment, Federal Reserve policy, and why uncertainty still leaves room for cautious optimism.",
    seoTitle: "AI, Oil, and Inflation in Q4 2026",
    seoKeywords: ["Q4 2026 market outlook", "AI investment economy", "oil prices 2026", "July 2026 CPI", "July 2026 jobs report", "Federal Reserve 2026", "Kevin Warsh Fed Chair", "Strait of Hormuz oil", "EIA energy outlook", "cautiously optimistic markets"],
    seoDescription: "A finance student's Q4 2026 outlook connecting July jobs data, CPI, oil market disruption, AI capital spending, Federal Reserve policy, and cautious optimism.",
    content: (
      <>
        <p>This quarter has reminded me that optimism and certainty are not the same thing.</p>
        <p>Many finance professionals have spent the year tracking inflation, interest rates, company performance, and the value of the stocks in their portfolios. None of those indicators exists independently. Employment influences consumer spending. Oil affects transportation and production costs. Interest rates shape borrowing and investment. Technology changes where companies allocate their capital and which skills they seek from workers.</p>
        <p>In 2026, artificial intelligence has added another layer to this already complicated picture.</p>
        <p>AI investment is influencing technology stocks, capital spending, data centers, electricity demand, commercial real estate, productivity expectations, and employment. At the same time, conflict in the Middle East has disrupted energy markets, inflation remains above the Federal Reserve's target, and the latest employment report suggests that the American labor market may be losing momentum.</p>
        <p>I do not pretend to know exactly where the market will go next. However, examining these developments together has helped me form a more global perspective on the fourth quarter.</p>

        <h2>A Labor Market Sending Mixed Signals</h2>
        <p>The July employment report attracted attention because the United States experienced a net decline in jobs.</p>
        <p>According to the <a href="https://www.bls.gov/news.release/empsit.nr0.htm" target="_blank" rel="noopener noreferrer">July Employment Situation report from the U.S. Bureau of Labor Statistics</a>, nonfarm payroll employment declined by 23,000. The unemployment rate remained relatively stable at 4.1%, but the labor force participation rate was 61.4%, down 0.7 percentage point since January.</p>
        <p>The headline number was not the only reason for concern.</p>
        <p>The BLS revised the employment estimates for May and June downward by a combined 103,000 jobs. May's estimated gain was lowered from 129,000 to 63,000, while June's gain was lowered from 57,000 to 20,000.</p>
        <p>Those revisions suggest that employment growth entering the third quarter was weaker than initially reported.</p>
        <p>The Wall Street Journal also drew attention to this tension in its August 7 report, "U.S. Lost 23,000 Jobs in July, While Unemployment Ticked Lower." The headline captured an important point: a declining unemployment rate does not always mean that the underlying employment picture is becoming stronger.</p>
        <p>The losses were not distributed evenly. According to the BLS, local government education lost 50,000 positions, and retail trade lost 19,000. Employment in financial activities continued to trend downward, declining by 14,000 in July and by 121,000 since its recent peak in May 2025.</p>
        <p>Health care, however, added 22,000 positions.</p>
        <p>This is why one monthly figure should not be treated as a complete diagnosis of the economy. A loss of 23,000 jobs matters, but so does the concentration of those losses. The report does not show every part of the economy contracting at the same time.</p>
        <p>Still, the combination of a negative headline number, downward revisions, and lower labor force participation deserves attention. A weaker labor market can eventually affect household spending, consumer confidence, lending performance, and business revenue.</p>

        <h2>Inflation Is Cooling, but It Has Not Disappeared</h2>
        <p>The July inflation report offered a slightly more encouraging signal.</p>
        <p>According to the <a href="https://www.bls.gov/news.release/cpi.nr0.htm" target="_blank" rel="noopener noreferrer">BLS Consumer Price Index report for July 2026</a>, consumer prices increased 0.1% during the month and 3.4% over the previous 12 months. That annual rate was slightly lower than the 3.5% recorded in June.</p>
        <p>Core inflation, which excludes food and energy, increased 2.5% over the year. This suggests that some underlying price pressures have continued to moderate.</p>
        <p>However, the overall picture remains complicated.</p>
        <p>Energy prices declined by 1.5% during July, but they were still 14.7% higher than they were a year earlier. Gasoline prices were 24.6% higher, while fuel oil prices had risen 39.1%.</p>
        <p>For consumers, inflation is not only an abstract percentage. It affects grocery bills, transportation, utilities, insurance, rent, and the amount of income available for other spending.</p>
        <p>For businesses, inflation can influence wages, shipping expenses, input costs, pricing decisions, and profit margins. The decline in monthly energy prices provided some relief, but the annual figures show that the effects of the energy shock have not disappeared.</p>

        <h2>Why Oil Requires a Global Perspective</h2>
        <p>Oil is one of the clearest examples of why financial analysis cannot stop at national borders.</p>
        <p>In its <a href="https://www.eia.gov/outlooks/steo/" target="_blank" rel="noopener noreferrer">August Short-Term Energy Outlook</a>, the U.S. Energy Information Administration reported that severe constraints continued to affect oil shipments through the Strait of Hormuz. It projected Brent crude averaging approximately $85 per barrel during the third quarter of 2026.</p>
        <p>The EIA also expected some production disruptions to continue through the end of 2027, even as much of the region's production gradually returns toward preconflict levels.</p>
        <p>Private analysts have produced a wide range of scenarios.</p>
        <p>A <a href="https://finance.yahoo.com/energy/articles/goldman-sachs-doubles-down-oil-020300577.html" target="_blank" rel="noopener noreferrer">Yahoo Finance report examining Goldman Sachs' oil outlook</a> presented a base-case forecast of approximately $80 per barrel for Brent crude during the fourth quarter. In a much more severe scenario involving persistent disruptions through the Strait of Hormuz, Goldman estimated that prices could rise substantially higher.</p>
        <p>These are scenarios, not promises.</p>
        <p>Their wide range shows how difficult it is to forecast an asset affected by military conflict, shipping access, production capacity, inventory levels, government decisions, and global demand.</p>
        <p>The consequences also extend beyond oil companies. Higher energy prices can raise shipping and manufacturing costs. They can affect airlines, logistics companies, industrial real estate, agriculture, and consumer goods.</p>
        <p>Countries that import large amounts of energy may experience different pressures from countries that export it. This is where a global perspective becomes essential. A conflict concentrated in one region can affect inflation, currencies, corporate earnings, and household budgets around the world.</p>

        <h2>AI as an Economic Counterforce</h2>
        <p>While energy disruptions are creating pressure, artificial intelligence investment is supporting activity in other parts of the economy.</p>
        <p>The <a href="https://www.imf.org/-/media/files/publications/weo/2026/update/july/english/text.pdf" target="_blank" rel="noopener noreferrer">International Monetary Fund's July 2026 World Economic Outlook Update</a> identified AI-related capital spending as one possible source of stronger short-term growth. At the same time, the IMF warned that excessive enthusiasm and elevated financial markets could contribute to macrofinancial instability.</p>
        <p>That balance is important.</p>
        <p>AI can support growth without making every AI-related investment financially sound. A technology can be transformative while individual companies remain overvalued or fail to produce the expected returns.</p>
        <p>The effects of AI investment are also spreading beyond the technology sector.</p>
        <p>The <a href="https://www.eia.gov/outlooks/steo/" target="_blank" rel="noopener noreferrer">Energy Information Administration's August outlook</a> noted that electricity generation has been rising partly to meet growing demand from data centers. Data centers require land, construction, equipment, cooling systems, electricity, security, and network infrastructure.</p>
        <p>This connects the AI economy to utilities, energy providers, industrial real estate, construction, infrastructure finance, and natural resources.</p>
        <p>Companies are also developing AI tools for investment analysis, underwriting, market research, fraud detection, risk management, property operations, and internal financial processes.</p>
        <p>This is one reason I have become interested in the intersection of finance, AI, and real estate. Technology is not operating alongside the economy as a separate category. It is changing how capital is allocated and how companies perform existing functions.</p>

        <h2>A Difficult Decision for the Federal Reserve</h2>
        <p>The Federal Reserve must consider both sides of this environment.</p>
        <p>According to the <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm" target="_blank" rel="noopener noreferrer">Federal Reserve's July 29 FOMC statement</a>, the committee maintained the federal funds target range at 3.5% to 3.75%.</p>
        <p>The decision came under the leadership of Kevin Warsh, who, according to his <a href="https://www.federalreserve.gov/aboutthefed/bios/board/warsh.htm" target="_blank" rel="noopener noreferrer">Federal Reserve biography</a>, became chair in May 2026.</p>
        <p>The vote was 9 to 3. The three dissenting members preferred to raise the target range by a quarter percentage point.</p>
        <p>That disagreement is notable.</p>
        <p>A softer labor market could support the argument for avoiding additional tightening. Persistent inflation and energy-related price pressure could support the opposite argument. The Fed is balancing risks on both sides of its mandate rather than following an obvious path.</p>
        <p>Interest-rate decisions can affect corporate borrowing, mortgages, commercial real estate financing, business expansion, stock valuations, and the cost of capital. They also influence international capital flows and currencies.</p>
        <p>For investors, the important lesson may be that weaker economic data do not automatically produce lower rates. The inflation picture also matters.</p>

        <h2>Understanding the Bullish Case</h2>
        <p>There are still reasons for optimism.</p>
        <p>At the beginning of the year, <a href="https://www.bloomberg.com/graphics/2026-investment-outlooks/" target="_blank" rel="noopener noreferrer">Bloomberg compiled investment outlooks from more than 60 financial institutions</a>. The collection showed broad optimism surrounding AI investment and risk assets, although it also identified elevated valuations, inflation, geopolitical instability, and a weakening labor market as important risks.</p>
        <p>Because Bloomberg published the analysis in January, it should not be treated as a current fourth-quarter forecast. Much has changed since then, particularly in energy markets and geopolitics.</p>
        <p>Even so, the underlying argument remains relevant. Companies are continuing to invest in technology and infrastructure. AI-related capital spending may support growth and productivity. Some industries are adapting to higher costs, and the economy has not experienced equal weakness across every sector.</p>
        <p>The latest employment report also caused some market participants to reduce their expectations for a near-term interest-rate increase. Lower expectations for tightening can support risk assets, even when the economic data producing that reaction are not entirely positive.</p>
        <p>This creates a strange market dynamic. Weak employment data can concern businesses and workers while simultaneously supporting stock prices if investors believe the data will make the Federal Reserve less likely to raise rates.</p>
        <p>It is possible for the economy and the market to interpret the same information differently.</p>

        <h2>Why I Remain Cautiously Optimistic</h2>
        <p>I am not prepared to make a definitive prediction about whether investors should take bullish or bearish positions going into the fourth quarter.</p>
        <p>That decision depends on an individual's objectives, risk tolerance, time horizon, and financial circumstances. A macroeconomic observation should not be confused with personal investment advice.</p>
        <p>What I can say is that I remain cautiously optimistic.</p>
        <p>My optimism does not come from believing that inflation is solved, the labor market is strong, oil prices are predictable, or every AI investment will succeed.</p>
        <p>It comes from observing how businesses continue to invest and adapt during uncertainty.</p>
        <p>AI is creating demand for infrastructure and technical skills. Financial institutions are developing new tools and processes. Energy markets are searching for alternative routes and sources of supply. Companies are reassessing their costs, strategies, and capital allocation.</p>
        <p>Adaptation does not guarantee a strong fourth quarter, but it gives me a reason to avoid viewing uncertainty as automatically negative.</p>

        <h2>Looking Toward the Fourth Quarter</h2>
        <p>The fourth-quarter outlook will depend on several connected questions.</p>
        <p>Will employment stabilize after July's decline? Will inflation continue moving toward the Federal Reserve's target? Will energy shipments through the Strait of Hormuz improve? Will AI investment produce measurable productivity gains? Will corporate earnings justify current valuations? How will central banks respond if growth weakens while energy prices remain elevated?</p>
        <p>No single report can answer those questions.</p>
        <p>For me, developing a global financial perspective means learning to connect them. It means looking beyond the daily movement of one stock and considering how policy, technology, labor, energy, real estate, and conflict interact.</p>
        <p>The economy is not sending one clear signal as we approach the fourth quarter. It is sending several signals at once.</p>
        <p>Some justify caution. Others provide reasons for optimism.</p>
        <p>My position is not that the market will definitely rise. It is that this period is worth studying carefully because it reveals where capital is moving, which industries are adapting, and how deeply connected the global economy has become.</p>
        <p>For now, I am observing, learning, and remaining cautiously optimistic.</p>

        <h2>Update: August 13, 2026</h2>
        <p>New economic releases continue to present a mixed picture.</p>
        <p>The Producer Price Index was unchanged in July as falling energy prices offset increases in services and construction. However, producer prices remained 4.7% higher than they were a year earlier. Prices excluding food, energy, and trade services increased 0.4% during July, suggesting that underlying business-cost pressures remain elevated.</p>
        <p>Real average hourly earnings declined 0.1% from June to July and 0.2% over the previous year. This indicates that moderating consumer inflation has not yet produced meaningful purchasing-power growth for many workers.</p>
        <p>Initial unemployment claims also increased by 9,000 to 209,000 for the week ending August 8, while continuing claims declined by 22,000 to 1.777 million. These figures do not indicate a sudden surge in layoffs, but they reinforce the view that the labor market is producing uneven signals.</p>
        <p>Together, these releases support the article's original conclusion. The outlook cannot be described as entirely bullish or bearish; inflation, employment, energy markets, and technological investment continue to move in different directions.</p>

        <h2>Sources</h2>
        <ol>
          <li>U.S. Bureau of Labor Statistics, "The Employment Situation, July 2026," August 7, 2026: <a href="https://www.bls.gov/news.release/empsit.nr0.htm" target="_blank" rel="noopener noreferrer">BLS Employment Situation</a></li>
          <li>U.S. Bureau of Labor Statistics, "Consumer Price Index, July 2026," August 12, 2026: <a href="https://www.bls.gov/news.release/cpi.nr0.htm" target="_blank" rel="noopener noreferrer">BLS Consumer Price Index</a></li>
          <li>Board of Governors of the Federal Reserve System, "Federal Reserve Issues FOMC Statement," July 29, 2026: <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm" target="_blank" rel="noopener noreferrer">Federal Reserve FOMC Statement</a></li>
          <li>Board of Governors of the Federal Reserve System, "Kevin Warsh, Chairman," updated June 17, 2026: <a href="https://www.federalreserve.gov/aboutthefed/bios/board/warsh.htm" target="_blank" rel="noopener noreferrer">Federal Reserve Biography</a></li>
          <li>U.S. Energy Information Administration, "Short-Term Energy Outlook," August 11, 2026: <a href="https://www.eia.gov/outlooks/steo/" target="_blank" rel="noopener noreferrer">EIA Short-Term Energy Outlook</a></li>
          <li>International Monetary Fund, "World Economic Outlook Update: Global Economy in Crosscurrents of War and Technology," July 2026: <a href="https://www.imf.org/-/media/files/publications/weo/2026/update/july/english/text.pdf" target="_blank" rel="noopener noreferrer">IMF World Economic Outlook Update</a></li>
          <li>Sam Potter, "Here's (Almost) Everything Wall Street Expects in 2026," <em>Bloomberg</em>, January 1, 2026: <a href="https://www.bloomberg.com/graphics/2026-investment-outlooks/" target="_blank" rel="noopener noreferrer">Bloomberg Investment Outlooks</a></li>
          <li>Hillary Remy, "Goldman Sachs Doubles Down on Oil Price Forecast for 2026," <em>Yahoo Finance</em>, July 24, 2026: <a href="https://finance.yahoo.com/energy/articles/goldman-sachs-doubles-down-oil-020300577.html" target="_blank" rel="noopener noreferrer">Yahoo Finance</a></li>
          <li><em>The Wall Street Journal</em>, "U.S. Lost 23,000 Jobs in July, While Unemployment Ticked Lower," August 7, 2026. A stable public link was unavailable when this article was prepared.</li>
          <li>U.S. Bureau of Labor Statistics, "Producer Price Indexes, July 2026," August 13, 2026: <a href="https://www.bls.gov/news.release/ppi.nr0.htm" target="_blank" rel="noopener noreferrer">BLS Producer Price Indexes</a></li>
          <li>U.S. Bureau of Labor Statistics, "Real Earnings, July 2026," August 13, 2026: <a href="https://www.bls.gov/news.release/realer.nr0.htm" target="_blank" rel="noopener noreferrer">BLS Real Earnings</a></li>
          <li>U.S. Department of Labor, "Unemployment Insurance Weekly Claims," August 13, 2026: <a href="https://www.dol.gov/ui/data.pdf" target="_blank" rel="noopener noreferrer">DOL Unemployment Insurance Weekly Claims</a></li>
        </ol>
      </>
    )
  },
  "from-tumblr-html-to-financial-technology": {
    slug: "from-tumblr-html-to-financial-technology",
    tag: "De's Financial Takes",
    title: "From Tumblr HTML to Financial Technology: What Building My Website Is Teaching Me",
    date: "August 11, 2026",
    description: "Building my finance portfolio changed how I see the industry, from a linear career path to a connected world of fintech, quantitative finance, PropTech, AI, data, and financial infrastructure.",
    seoTitle: "From Tumblr HTML to Financial Technology",
    seoKeywords: ["finance technology portfolio", "Tumblr HTML", "financial technology learning", "PropTech", "quantitative finance", "Bloomberg software engineering", "finance student coding", "GitHub Vercel portfolio", "AI in finance", "market data platforms"],
    seoDescription: "A finance graduate reflects on moving from Tumblr HTML to building a GitHub and Vercel-powered portfolio while discovering fintech, quantitative finance, PropTech, AI, data, and financial infrastructure.",
    content: (
      <>
        <p>For years, I thought finance was linear.</p>
        <p>Many of the professionals I had the pleasure of working with described finance as a field divided into four distinct areas. The path appeared relatively straightforward: choose an area, learn its principles, earn the necessary credentials, and build your career within that lane.</p>
        <p>I understood that technology supported the industry, but I did not initially see it as part of finance itself.</p>
        <p>That perspective began to change when I started paying closer attention to fintech companies, financial platforms, and the technology used within banks and other financial institutions. It changed even more when I began building my own finance portfolio.</p>
        <p>What started as a place to publish my work has become a much larger technical learning project. It has also introduced me to a layer of finance that I did not know existed.</p>

        <h2>From Tumblr Themes to Building My Own Platform</h2>
        <p>I have always been a little tech savvy.</p>
        <p>My earliest memories of building anything online come from the Tumblr era. I would change layouts, edit pieces of HTML, experiment with colors, and rearrange pages until they felt like mine.</p>
        <p>At the time, I did not think of that as programming. I was simply curious about how websites worked and willing to keep changing things until I got the result I wanted.</p>
        <p>When I decided to create a finance portfolio, I expected the experience to feel somewhat similar.</p>
        <p>It was not similar.</p>
        <p>This time, I was working with GitHub, Vercel, React, TypeScript, RSS feeds, SEO metadata, crawlers, deployment logs, static pages, and firewall traffic. Instead of customizing a template provided by a website builder, I was beginning to learn about the structure underneath the site.</p>
        <p>I had to understand how changes moved from my computer to GitHub, how Vercel turned those changes into a live website, and why something could work correctly in one environment but fail in another.</p>
        <p>I also had to think about questions I had never considered before. Could search engines understand my articles? Were my titles and descriptions appearing correctly? Could AI tools read the structure of my pages? Which bots were visiting the site? Was the firewall protecting the site or accidentally blocking legitimate traffic?</p>
        <p>Each question led to another part of the internet that I had previously used without understanding.</p>

        <h2>The Technical Layer of Finance</h2>
        <p>Building the website changed more than my understanding of web development. It also made me reconsider what I thought I knew about finance.</p>
        <p>Finance had always been presented to me through recognizable functions and career paths. Technology appeared to sit outside those paths as a support service.</p>
        <p>The more I studied financial technology, however, the more difficult it became to maintain that separation.</p>
        <p>Financial institutions do not simply use technology to host websites or store documents. Their operations depend on systems that process transactions, organize market data, calculate risk, detect fraud, price financial products, and help professionals make decisions.</p>
        <p>That realization led me to quantitative finance.</p>
        <p>I had always known that finance involved formulas and calculations. We use financial models to organize information, evaluate performance, estimate value, and support decisions. What I did not understand was how much deeper the relationship between finance, mathematics, data, and computer science could go.</p>
        <p>I had mainly associated quantitative analysts with hedge funds, trading, and algorithmic trading. As I continued learning, I discovered that quantitative professionals also work throughout banks and other financial institutions. They contribute to risk management, pricing, forecasting, portfolio construction, model development, and many other functions.</p>
        <p>Many people entering these careers have backgrounds in mathematics, computer science, statistics, engineering, or other highly quantitative disciplines. Graduate education is also common in parts of the field.</p>
        <p>This completely threw me for a loop.</p>
        <p>Here was an entire technical world within finance that I had barely encountered. It made me wonder how many students develop an incomplete picture of the industry simply because they are only introduced to its most visible career paths.</p>

        <h2>Learning Before I Feel Completely Ready</h2>
        <p>Once I became aware of that world, I did not want to wait until graduate school to begin exploring it.</p>
        <p>Over the past year, I have been learning more about R, Python, databases, machine learning, deep learning, neural networks, cybersecurity, and the infrastructure behind financial systems.</p>
        <p>I am still at the beginning of that process. I am not claiming to be a software engineer, data scientist, or quantitative analyst.</p>
        <p>What I am developing is technical fluency.</p>
        <p>There is value in understanding how a system works even if you are not the person engineering every component. A finance professional who understands data structures, automation, model limitations, and technical infrastructure may be better prepared to work with the people building those systems.</p>
        <p>Learning to code has also changed the way I solve problems.</p>
        <p>When something on my website fails, I have to identify what changed, isolate the source of the problem, test a possible solution, and evaluate the result. That process is not completely different from financial analysis. Both require patience, attention to detail, and the ability to work through uncertainty without immediately knowing the answer.</p>
        <p>AI tools have helped me build faster, but they have not eliminated the need to understand what I am building. If an AI-generated solution causes another part of the website to break, I still have to recognize the problem. I have to ask better questions, examine the output, and decide whether the proposed solution makes sense.</p>
        <p>That is one of the most important lessons this project has taught me: access to AI does not remove the need for judgment. It makes judgment even more important.</p>

        <h2>Learning Through Mentorship</h2>
        <p>My curiosity about this intersection has grown through conversations with one of my newer mentors, a software engineer at Bloomberg with more than 20 years of experience building algorithmic systems.</p>
        <p>His experience began long before today's excitement surrounding generative AI. That perspective has helped me understand that modern AI did not appear out of nowhere. It developed from decades of work involving algorithms, data, mathematics, computing infrastructure, and increasingly sophisticated models.</p>
        <p>Our conversations have made me more curious about the systems behind financial reporting, market data, analytics platforms, and the tools financial professionals rely on every day.</p>
        <p>Bloomberg has always fascinated me because it sits at the intersection of information, financial markets, data, and technology. Learning from someone who understands that infrastructure has encouraged me to look beyond the visible interface of a financial product and ask what is happening underneath it.</p>
        <p>Who designed the system? Where does the information come from? How is it organized? What models are being used? How does the platform help someone make a better decision?</p>
        <p>Those questions are now shaping the way I think about my own career.</p>

        <h2>Discovering PropTech</h2>
        <p>One of the areas I have recently begun exploring is PropTech, or property technology.</p>
        <p>PropTech brings together real estate, finance, data, and technology. Although the field itself is not new, advances in artificial intelligence and machine learning are creating additional ways to improve real estate and financial processes.</p>
        <p>These technologies can support property valuation, market research, lending, underwriting, investment analysis, due diligence, building operations, and risk assessment.</p>
        <p>This was especially interesting to me because it demonstrated that the intersection of finance and technology is not limited to trading or traditional fintech platforms. It can also influence how people evaluate properties, manage buildings, structure investments, and make lending decisions.</p>
        <p>Companies are developing both independent products and internal tools to improve specific business functions. Some tools help professionals organize information faster. Others assist with forecasting, automate repetitive processes, or identify patterns within large collections of data.</p>
        <p>These systems do not eliminate the need for financial or industry expertise. Someone must still interpret the output, question the assumptions, recognize missing context, and determine whether a recommendation is appropriate.</p>
        <p>That is where I believe people with finance backgrounds can contribute.</p>
        <p>The goal is not for every finance student to become a full-time engineer. The goal is to become capable of participating in conversations about how financial tools are designed, used, and evaluated.</p>

        <h2>A Wider Definition of Finance</h2>
        <p>Building my website has made me question the boundaries I once placed around finance.</p>
        <p>I started the project because I wanted somewhere to publish my essays, showcase my work, and document what I was learning. I did not expect it to change the way I thought about the industry.</p>
        <p>Now, every part of the process feels connected.</p>
        <p>Writing articles teaches me how to communicate complex ideas. Studying finance gives me the domain knowledge to understand business problems. Learning about data and AI helps me see how those problems might be approached differently. Building the website gives me a practical environment where I can test ideas, make mistakes, and learn how technical systems behave.</p>
        <p>The result is not a perfectly defined career path. In many ways, I am moving further away from the linear path I once expected.</p>
        <p>That no longer feels like a problem.</p>
        <p>Finance is still grounded in established principles, but the systems surrounding it are changing. Financial professionals are increasingly working alongside engineers, data scientists, cybersecurity specialists, product teams, and quantitative researchers.</p>
        <p>Understanding those connections can create opportunities that do not fit neatly within one traditional category.</p>

        <h2>Still Building</h2>
        <p>My website is still evolving, and so is my understanding of where I belong within finance and technology.</p>
        <p>There are still deployment errors I do not immediately understand. There are still technical concepts I have to research several times before they make sense. There are still moments when one small change creates a completely different problem somewhere else.</p>
        <p>But every challenge teaches me something.</p>
        <p>Tumblr taught me that I could change a digital space and make it feel like mine. Building this portfolio is teaching me how much work happens beneath the surface of that space.</p>
        <p>More importantly, it is teaching me that finance may not be as linear as I once believed.</p>
        <p>There is an entire world where finance, data, engineering, artificial intelligence, and industry expertise meet. I am still learning what role I may eventually play within it, but I no longer feel that I have to choose between being interested in finance and being interested in technology.</p>
        <p>They are already connected.</p>
        <p>Still learning. Still debugging. Still building.</p>
        <p>Every commit makes the site feel more like mine.</p>
      </>
    )
  },
  "competing-without-the-pipeline-public-school": {
    slug: "competing-without-the-pipeline-public-school",
    tag: "Life & Growth",
    title: "Competing Without the Pipeline: What Public School Taught Me About Building My Own Way In",
    date: "August 4, 2026",
    description: "Prestige opens doors, but it is not the same thing as potential. What attending public school taught me about hidden recruiting systems, building proof through projects, and competing without becoming someone else.",
    seoTitle: "Competing Without the Pipeline",
    seoKeywords: ["public school career pipeline", "entry-level hiring", "finance recruiting", "first-generation career building", "college career access", "AI entry-level jobs", "underemployment recent graduates", "professional social capital", "finance student projects", "DeCodes Life"],
    seoDescription: "A finance student's reflection on public school, hidden recruiting pipelines, entry-level hiring, projects, outreach, and building proof without inherited access.",
    content: (
      <>
        <p>For a long time, I thought competing meant working harder or transferring to an Ivy League school for my final year.</p>
        <p>Apply to more jobs. Add another certification. Rewrite the resume again. If someone else had an advantage, I assumed the answer was to close the gap through effort.</p>
        <p>Effort matters. But the longer I spent trying to enter competitive finance, technology, and analytics roles, the more I realized that students are not only competing on effort. We are entering the market through different pipelines.</p>
        <p>Some students attend schools where major employers recruit directly. Alumni explain which internships matter before applications open. Friends know the language used in interviews. Professors have relationships with firms. A referral might be one conversation away.</p>
        <p>Other students learn those rules while already being judged by them.</p>
        <p>That was one of the most important things public school taught me: talent may be widely distributed, but access to professional information, institutional credibility, and social capital is not.</p>

        <h2>The Entry-Level Ladder Is Getting Harder to Reach</h2>
        <p>A recent TikTok from Aaron Parnas captured an anxiety many college graduates already feel: entry-level opportunities appear to be disappearing just as students are trying to enter the workforce.</p>
        <p>The exact numbers depend on what is being measured. A SignalFire analysis cited by <em>Forbes</em> found that new-graduate hiring in 2024 was 50% below pre-pandemic levels. Another 2026 <em>Forbes</em> report discussed research finding that, among firms adopting generative AI, entry-level hiring had fallen by roughly 80% per quarter since 2023. The Federal Reserve Bank of New York has also reported that 42% of recent college graduates were underemployed.</p>
        <p>Those figures measure different populations and should not be collapsed into one dramatic statistic. Together, however, they describe a real problem: the first rung of the professional ladder is becoming less stable while employers expect new graduates to arrive with more experience, technical fluency, and a clearer professional identity.</p>
        <p>That shift hurts students unevenly.</p>
        <p>For students with strong recruiting pipelines, the market may be difficult but navigable. For students still learning that the pipeline exists, every missed deadline and unavailable connection compounds the disadvantage.</p>

        <h2>The Hidden Curriculum of Professional Life</h2>
        <p>In college, your major department teaches the official curriculum. The labor market often rewards a second curriculum that is rarely written down.</p>
        <p>You are expected to know when recruiting begins, even when applications open months before the semester you associate with the internship. You should understand the difference between networking and asking a stranger for a job. You should know how to translate class assignments into business impact, speak about yourself without sounding rehearsed, and recognize which experiences signal potential to a recruiter.</p>
        <p>One student may absorb it through family, alumni, private-school counseling, or an established campus pipeline. Another may discover it through rejection.</p>
        <p>By the time I understood some of these rules, I had already transferred schools, changed directions, and spent years trying to work out where I belonged in finance. I was interested in markets, insurance, data, artificial intelligence, business strategy, and global systems. That range made sense to me, but it did not always fit the labels used by employers or even by some interns I met along the way.</p>
        <p>I kept trying to make the story cleaner. The market seemed to want one answer: finance student, analyst, technologist, researcher, or business builder. I was still figuring out how those identities connected.</p>
        <p>Students from prestigious institutions can struggle with the same uncertainty. An Ivy League name does not eliminate rejection, anxiety, debt, family pressure, or difficult career choices. The institutional advantage is a familiar signal for employers and more structured opportunities to convert uncertainty into experience.</p>
        <p>Prestige reduces the amount of explaining some candidates have to do.</p>

        <h2>When the School Name Cannot Tell the Story</h2>
        <p>As a public college student, I often felt like I could not rely on a school name to communicate everything I wanted employers to see. I needed other forms of evidence.</p>
        <p>Projects became one of them.</p>
        <p>I analyzed companies such as Iomega, Nokia, and American Greetings. I built finance and AI projects involving retrieval, model evaluation, risk monitoring, workflow observability, and financial anomalies. I learned R and began working more seriously with Python, databases, and the code behind my portfolio.</p>
        <p>Not every project was polished. Some began as coursework. Some were built with significant help from AI tools. Some forced me to confront the difference between producing an output and understanding how it worked.</p>
        <p>But projects gave me something a line about being passionate could not: proof of curiosity, initiative, and judgment.</p>
        <p>They showed how I approached messy problems, organized information, corrected misunderstandings, and explained complicated systems. They also helped me discover what kind of work genuinely held my attention.</p>
        <p>Projects are not the same as professional experience, strong mentorship, or consequential work inside an organization. Students should not have to build an entire private curriculum to be considered for a role that is supposed to train beginners.</p>
        <p>Still, when the traditional pipeline is weak, building visible evidence can create an alternative route.</p>

        <h2>Outreach Became Part of the Education</h2>
        <p>I also had to rethink networking.</p>
        <p>At first, networking felt performative, and it still can. It felt like entering a room and pretending to be more confident or connected than I was. Eventually, I treated it less like collecting contacts and more like gathering useful context.</p>
        <p>One thoughtful conversation could explain what a job description could not. Someone could tell me which skills mattered in practice, why a role was structured a certain way, or how their career changed after graduation. Those conversations did not guarantee opportunities, but they helped make the professional world more legible.</p>
        <p>Students without inherited networks are often told to just network, as if social capital can be manufactured overnight. It cannot. Trust takes time, curiosity, reciprocity, and follow-through.</p>
        <p>Outreach can still reduce the information gap. Specific questions, thoughtful follow-ups, and sustained contact can gradually build some of the context that formal pipelines provide automatically.</p>

        <h2>Resourcefulness Is Real, but Inequality Is Not a Character-Building Exercise</h2>
        <p>There is a temptation to turn every disadvantage into an inspirational story.</p>
        <p>Public-school students are resourceful. We learn to search for information, navigate bureaucracy, combine opportunities, and make something useful from limited resources. Those skills matter. They have shaped how I work.</p>
        <p>But resourcefulness should not become an excuse for unequal systems.</p>
        <p>A student should not need extraordinary persistence to discover an ordinary internship timeline. A lack of alumni access should not be treated as a lack of ambition. Employers should not celebrate outreach while recruiting from the same narrow institutions and using the same definitions of readiness.</p>
        <p>Colleges can do more than host occasional career fairs. Students need early exposure to recruiting calendars, role families, technical expectations, interview practice, alumni relationships, and paid experiential learning. This support should begin before senior year.</p>
        <p>Employers also need to examine what they mean by entry level. If a job requires several internships, advanced technical skills, industry vocabulary, and the judgment of an experienced employee, the company is not hiring for potential. It is asking someone else to absorb the cost of training.</p>
        <p>That model becomes especially damaging as AI automates routine tasks through which junior workers traditionally learned. If companies remove the beginner work and stop hiring beginners, they may also weaken their future pipeline of experienced talent.</p>

        <h2>Competing Without Becoming Someone Else</h2>
        <p>The hardest part of prestige comparison is not believing that another student has advantages. Sometimes they do. The harder part is beginning to believe that their path is the only legitimate one.</p>
        <p>But my path has given me a different kind of range. Fashion taught me about branding and consumer behavior. Finance taught me to think about risk and incentives. Insurance showed me how institutions manage uncertainty. Data and AI taught me to examine systems, outputs, and assumptions. My family's business projects showed me that strategy becomes real when someone has to execute it.</p>
        <p>The goal is not to imitate the resume of someone who entered through a different door. The goal is to understand what I bring through mine and make that value visible without pretending the structural differences do not exist.</p>
        <p>Public school did not teach me that prestige is meaningless. Institutional access has real economic value. It taught me something more useful: prestige is not the same thing as potential.</p>
        <p>When you do not inherit the pipeline, you may have to study it and build around it. Projects can demonstrate what a recruiter cannot infer from your school. Outreach can uncover rules other students learned earlier. A career assembled from seemingly unrelated experiences can become coherent once you learn to explain the system underneath it.</p>
        <p>That is not an argument that everyone should have to struggle their way in.</p>
        <p>It is an argument for recognizing what people build when the door was never designed to open automatically. It is also an argument for creating a labor market where the next student does not have to prove this much before being allowed to begin.</p>

        <h2>Sources and Reporting Notes</h2>
        <ul>
          <li>Aaron Parnas, TikTok reference on the contraction of entry-level opportunities, August 4, 2026: <a href="https://www.tiktok.com/t/ZP8n6HL4T/" target="_blank" rel="noopener noreferrer">TikTok reference</a></li>
          <li>Larry English, "AI and the Vanishing Entry-Level Job: The Changing Future of Work," <em>Forbes</em>, August 12, 2025: <a href="https://www.forbes.com/sites/larryenglish/2025/08/12/ai-and-the-vanishing-entry-level-job-the-changing-future-of-work/" target="_blank" rel="noopener noreferrer">Forbes</a></li>
          <li>Caroline Castrillon, "Why Entry-Level Hiring Is Down 80% at Companies Adopting AI," <em>Forbes</em>, May 29, 2026, updated June 15, 2026: <a href="https://www.forbes.com/sites/carolinecastrillon/2026/05/29/why-entry-level-hiring-is-down-80-at-companies-adopting-ai/" target="_blank" rel="noopener noreferrer">Forbes</a></li>
          <li>Michael T. Nietzel, "Unemployment and Underemployment Rates Among Recent College Graduates," <em>Forbes</em>, February 23, 2026: <a href="https://www.forbes.com/sites/michaeltnietzel/2026/02/23/unemployment-and-underemployment-rates-among-recent-college-graduates/" target="_blank" rel="noopener noreferrer">Forbes</a></li>
        </ul>
      </>
    )
  },
  "under-the-hood-dad-taught-me-systems": {
    slug: "under-the-hood-dad-taught-me-systems",
    tag: "Life & Growth",
    title: "How My Dad Made Me Curious About Machines, Maps, and Money",
    seoTitle: "What My Dad Taught Me About Machines, Maps, and Money",
    date: "July 15, 2026",
    description: "The first engineer I knew was my dad. His love of machines, maps, and explanation shaped how I now approach finance, technology, and systems.",
    seoKeywords: ["finance student technology journey", "mechanical engineering inspiration", "learning systems thinking", "Python for finance", "finance and technology", "father daughter engineering inspiration", "understanding finance systems", "GitHub learning journey", "financial intermediaries explained", "DeCodes Life"],
    seoDescription: "The first engineer I knew was my dad. A personal reflection on how his love of machines, maps, and explanation shaped the way I approach technology, finance, and learning what is happening underneath the hood.",
    content: (
      <>
        <p><em>The First Engineer I Knew Was My Dad</em></p>
        <p>Before I was trying to understand GitHub, Vercel, Python, databases, or financial systems, I was sitting somewhere near my dad while he explained how a car worked.</p>
        <p>My dad's world was mechanical. Automobiles. Trucks. Engines. Gears. Machines that made noise, carried weight, broke down, got fixed, and moved people from one place to another.</p>
        <p>He liked machinery, but more than that, he liked understanding machinery. He was never satisfied with just knowing that something worked. He wanted to know <em>why</em> it worked. What part moved first. What connected to what. What happened when one piece failed. Why the gear shifted the way it did. Why the engine responded the way it responded.</p>
        <p>And when I was little, he would explain those things to me.</p>

        <h2>Learning to Ask What Was Happening Underneath</h2>
        <p>I do not think I realized at the time that those explanations were shaping how I approached school.</p>
        <p>But they were.</p>
        <p>I was never really the type of student who only wanted to memorize the answer. I wanted to understand what was underneath it. If I was learning a topic, I wanted to know the mechanism. The reason. The moving parts. The hidden structure behind the thing everyone else was just calling a fact.</p>
        <p>That instinct came from him.</p>
        <p>My dad made curiosity feel normal. He made it feel like the world was something you were supposed to inspect, not just accept.</p>

        <h2>The Encyclopedia, the Globe, and the World Feeling Big</h2>
        <p>When I was little, my dad always made me read the encyclopedia.</p>
        <p>That sounds dramatic now, but it was real. He wanted me to know things. Not just school things. World things. History things. Geography things. The kind of information that made the world feel bigger than the block I lived on.</p>
        <p>Even my toys were enrichment toys.</p>
        <p>I had a globe that felt magical to me. You could click it, and it would stop over a country or a continent. It would make a little travel sound, like a plane landing somewhere new, and then it would tell me where I was. The country. The language people spoke. Additional facts about the place.</p>
        <p>That toy did something to my brain.</p>
        <p>It made the world feel connected. It made distance feel interesting instead of intimidating. It made me want to know what was happening in places I had never been. It made me want to understand how people, countries, economies, languages, histories, and systems related to each other.</p>

        <h2>How That Became Finance</h2>
        <p>When I got into finance, that same curiosity followed me.</p>
        <p>I did not just want to know that markets moved. I wanted to know why they moved. I wanted to understand how finance impacts the global economy, how institutions make decisions, how money moves through intermediaries, and how risk travels from one part of the system to another.</p>
        <p>My background exposed me to wealth management, insurance, consulting, tax, and analytics. At first, those areas can look separate. Different industries. Different job titles. Different vocabulary.</p>
        <p>But the more I learned, the more I started to see them as connected parts of a larger machine.</p>
        <p>Financial intermediaries move capital and risk. Consulting firms help organizations interpret problems and design responses. Insurance markets price uncertainty. Banks structure access to money. Data tools help people see patterns inside the noise.</p>
        <p>Underneath the surface, it is all machinery.</p>

        <h2>Following My Dad's Footsteps in My Own Way</h2>
        <p>My dad's focus was mechanical engineering, automobiles, and trucks. Mine is finance, technology, data, and systems.</p>
        <p>But I feel like I am in his footsteps more now than I realized before.</p>
        <p>Learning Python, working with GitHub, deploying my website through Vercel, and trying to understand what happens behind the scenes of a financial system does not feel separate from what he taught me. It feels like a continuation of it.</p>
        <p>He taught me to look underneath the hood.</p>
        <p>Now I am doing that with finance.</p>
        <p>I am trying to understand not just what firms do, but how they work. Not just what software produces, but how the code runs. Not just what data says, but how it was collected, structured, cleaned, interpreted, and used.</p>

        <h2>The Machine Is Bigger Now</h2>
        <p>The machine I am studying now is bigger than a car.</p>
        <p>It is the global economy. It is financial infrastructure. It is technology. It is the relationship between institutions, markets, data, and people.</p>
        <p>But the lesson is the same.</p>
        <p>If you want to understand something, you have to be willing to open it up. You have to be willing to ask what each piece does, why it matters, and how it connects to everything else.</p>
        <p>That is the way my dad taught me to learn.</p>
        <p>And I think that is the way I am going to keep building.</p>
      </>
    )
  },
  "taking-reins-cloned-website-harvard-python": {
    slug: "taking-reins-cloned-website-harvard-python",
    tag: "De's Financial Takes",
    title: "Taking the Reins: Why I Cloned My Website Locally and Enrolled in Harvard Python",
    seoTitle: "Why I Cloned My Website and Started Harvard Python",
    date: "July 14, 2026",
    description: "I started with AI-built portfolio sites. Now I am learning Git, databases, and Python so I can understand the code behind my finance projects.",
    seoKeywords: ["finance portfolio website", "GitHub Desktop beginner", "Harvard Python course", "finance student coding", "AI website builder", "Manus AI portfolio", "Iomega Corporation analysis", "Wayback Machine financial data", "low code to developer", "Python for finance"],
    seoDescription: "After using Manus AI to build a finance portfolio site, I cloned the repo locally, started learning Git and databases, and enrolled in Harvard's introductory Python course to move from AI prompting to hands-on development.",
    content: (
      <>
        <p>If you have been following my journey, you know I have been building out a digital portfolio to showcase my finance projects. For my recent analysis of the now-defunct <strong>Iomega Corporation</strong>, I had to travel back in time using the Wayback Machine, scrape historical 1999 financial data, and run it through a custom scanner.</p>
        <p>To host these insights, I used <strong>Manus AI</strong> to quickly spin up a series of project sites, tying them all together with a central blog portfolio. It was incredibly fast, and the UI was intuitive. Even my software engineering mentor complimented the design.</p>
        <p>But as my mentor rightly pointed out during our last sync: <strong>Using AI to build a site is one thing; truly understanding <em>why</em> the code works is another.</strong></p>
        <p>That piece of advice changed my entire approach. This week, I decided to take the training wheels off. Here is how I am transitioning from a no-code prompt engineer to a hands-on developer.</p>

        <h2>Step 1: Taking Control of the Infrastructure</h2>
        <p>When you rely entirely on an AI platform's interface to deploy your site, you are locked into its sandbox. I wanted to be able to write, edit, and push updates directly from my computer.</p>
        <p>To do that, I needed to connect my website to <strong>GitHub</strong> and clone the repository locally.</p>
        <p>I will admit, I tried tackling this through the command-line terminal first. As a finance major, staring at a blank terminal while trying to authenticate and clone directories was a steep learning curve, and I hit a few roadblocks. Instead of throwing in the towel, I adapted.</p>
        <ul>
          <li>I downloaded <strong>GitHub Desktop</strong>.</li>
          <li>I used it to visually manage authentication and sync my online repository.</li>
          <li>I successfully cloned the codebase directly to my local machine.</li>
        </ul>
        <p>Now, instead of waiting on the Manus web editor, I can manage and push my code updates more seamlessly.</p>

        <h2>Step 2: Demystifying the Database</h2>
        <p>As I began planning new features for this blog, including the ability to upload custom images alongside my posts, the AI kept prompting me with the same message: <em>To do this, you need to set up a database.</em></p>
        <p>In finance, we look at completed datasets all the time. But building a database to house and structure data in real time is a completely different beast.</p>
        <p>Mapping out how my blog posts, image file paths, and metadata will talk to each other is my next big technical milestone, and I am genuinely excited to sketch out my first schema.</p>

        <h2>Step 3: Going Back to School, Virtually</h2>
        <p>You cannot fully understand the why behind your code if you do not know the language.</p>
        <p>To bridge the gap between prompting an AI and actually speaking the language of logic, I have officially enrolled in <strong>Harvard University's introductory Python course</strong>.</p>
        <p>My goal is not just to make things that work. It is to write clean, intentional code, understand object-oriented programming, and bring a rigorous engineering mindset to the financial data analysis I love doing.</p>

        <h2>The Road Ahead</h2>
        <p>Bridging finance and software engineering is not about discarding one for the other. It is about combining them.</p>
        <p>Understanding how a business operates financially, paired with the ability to build the actual tools that analyze its data, is a powerful combination.</p>
        <p>There will be more bugs to squash, more command-line battles to fight, and plenty of Python syntax to memorize. But for the first time, I am the one writing the map.</p>
        <p><em>Have you ever made the transition from low-code tools to manual development? Let's connect in the comments or on LinkedIn.</em></p>
      </>
    )
  },
  "maritime-insurance": {
    slug: "maritime-insurance",
    tag: "De's Financial Takes",
    title: "Could the U.S. Replace Lloyd's of London in Maritime Insurance?",
    seoTitle: "Could the U.S. Replace Lloyd’s in Maritime Insurance?",
    date: "March 6, 2026",
    description: "War, trade tensions, and geopolitical risk are reshaping global insurance markets. Could governments step in to replace private insurers like Lloyd's of London?",
    seoKeywords: ["maritime insurance explained", "Lloyd's of London war risk", "US government shipping insurance", "geopolitical risk insurance", "war risk insurance 2026", "global trade disruption", "shipping insurance crisis", "Red Sea insurance", "marine insurance finance", "insurance markets geopolitics"],
    seoDescription: "War, sanctions, and trade tensions are forcing a reckoning in global maritime insurance. Could the U.S. government step in to replace Lloyd's of London as the insurer of last resort? A finance perspective on shipping risk, war exclusions, and what it means for global trade.",
    thumbnail: "https://d2xsxph8kpxj0f.cloudfront.net/310519663195299521/m9pkVfcN4EvvpQY2WF9XoU/thumbnail-maritime-insurance-kz6wrU4K548a7uLXEzphyC.webp",
    content: (
      <>
        <p>The global economy runs on ships.</p>
        <p>About 80-90% of world trade moves by sea. Oil, grain, electronics, cars: if it crosses oceans, it usually travels on a vessel insured by a complex network of underwriters.</p>
        <p>For centuries, the center of that network has been Lloyd's of London, the world's most famous insurance marketplace.</p>
        <p>But recent geopolitical tensions have raised an unusual question:</p>
        <p>What happens when war makes shipping too risky for private insurers?</p>
        <p>And more interestingly, could governments step in and replace them?</p>
        <h2>Why Marine Insurance Exists in the First Place</h2>
        <p>Shipping has always been dangerous.</p>
        <p>Storms sink vessels. Pirates hijack cargo. Accidents happen in crowded ports. And sometimes, geopolitical conflicts turn shipping lanes into military flashpoints.</p>
        <p>Marine insurance exists to protect against those risks.</p>
        <p>Here's how the system usually works:</p>
        <ul>
          <li>Shipping companies buy insurance through brokers like Aon or Marsh.</li>
          <li>Those brokers place the risk with underwriters, often within the Lloyd's marketplace.</li>
          <li>Multiple insurers share the risk across syndicates.</li>
        </ul>
        <p>This structure spreads catastrophic risk across many participants.</p>
        <p>Most of the time, it works beautifully.</p>
        <p>Until war enters the picture.</p>
        <h2>When War Breaks the Insurance Market</h2>
        <p>War introduces a problem insurers hate: uncertainty that can't be priced properly.</p>
        <p>If missiles are flying near shipping routes or if governments might seize cargo, insurers struggle to calculate potential losses.</p>
        <p>So one of two things happens:</p>
        <ul>
          <li>Insurance premiums skyrocket.</li>
          <li>Or insurers withdraw coverage entirely.</li>
        </ul>
        <p>When that happens, global trade faces a serious problem.</p>
        <p>Ships cannot legally enter many ports without insurance.</p>
        <p>No insurance means no shipping. No shipping means supply chain shock.</p>
        <p>That's where governments sometimes step in.</p>
        <h2>Governments as the Insurer of Last Resort</h2>
        <p>History shows that when private markets pull back, states occasionally fill the gap.</p>
        <p>During World War II, governments provided war-risk insurance to keep trade moving.</p>
        <p>After the September 11 attacks, governments supported aviation insurance markets when private insurers withdrew coverage.</p>
        <p>The idea is simple: Trade must continue, even when risk becomes extreme.</p>
        <p>In those moments, governments act as a temporary insurer of last resort.</p>
        <h2>Could the United States Do the Same for Shipping?</h2>
        <p>In theory, yes.</p>
        <p>If geopolitical tensions disrupted major shipping lanes, such as the Persian Gulf or key Asian trade routes, the U.S. government could create a program offering war-risk insurance or guarantees for cargo shipments.</p>
        <p>Such a system might involve:</p>
        <ul>
          <li>Government-backed insurance facilities</li>
          <li>Risk-sharing with private insurers</li>
          <li>Guarantees to shipping companies</li>
          <li>Coordination with financial institutions</li>
        </ul>
        <p>The goal would not be to permanently replace Lloyd's.</p>
        <p>It would be to stabilize trade during periods when private markets become too risk-averse.</p>
        <h2>What Happens to Companies Like Aon?</h2>
        <p>Interestingly, brokers like Aon probably wouldn't disappear.</p>
        <p>In fact, they might become even more important.</p>
        <p>Insurance brokers don't usually carry the risk themselves; they structure deals between clients and capital providers.</p>
        <p>If governments became part of the system, brokers would likely:</p>
        <ul>
          <li>Structure policies</li>
          <li>Coordinate coverage layers</li>
          <li>Place risk between governments and private insurers</li>
          <li>Advise shipping clients</li>
        </ul>
        <p>In other words, brokers remain the architects of the system.</p>
        <p>The capital backing the risk just changes.</p>
        <h2>A Shift Toward Geopolitical Finance</h2>
        <p>The deeper story here may not be insurance.</p>
        <p>It may be the gradual return of geopolitics into global economic systems.</p>
        <p>For decades, globalization assumed that private markets would handle most commercial risks.</p>
        <p>But strategic industries—shipping, energy, semiconductors—are increasingly entangled with national security.</p>
        <p>That means governments may play larger roles in financial systems tied to global trade.</p>
        <p>Insurance could be one of the first places where this shift becomes visible.</p>
        <h2>A Strange New Economic Era</h2>
        <p>The modern global economy is entering a complicated phase.</p>
        <p>Geopolitical tensions are rising. Supply chains are strategic assets. And technology—from satellite tracking to AI analysis—is making markets react faster than ever.</p>
        <p>Meanwhile, institutions built centuries ago—like Lloyd's of London—are still central to how risk is priced.</p>
        <p>Watching how these forces interact is fascinating.</p>
        <p>Because the future of global trade may depend not only on ships and cargo...</p>
        <p>...but on who is willing to insure the risks of moving them.</p>
      </>
    )
  },
  "geopolitics-ai": {
    slug: "geopolitics-ai",
    tag: "De's Financial Takes",
    title: "The World Economy During War: While Agentic AI Watches Everything",
    seoTitle: "The World Economy During War and the Role of AI",
    date: "March 5, 2026",
    description: "Something strange is happening in the global economy right now. On one side, geopolitics feels increasingly unstable. On the other, agentic AI is quietly watching the entire system move in real time.",
    seoKeywords: ["agentic AI global economy", "AI and geopolitical risk", "AI financial markets 2026", "autonomous AI trading", "supply chain AI disruption", "war and financial markets", "AI economics explained", "AI watching global trade", "agentic AI finance student", "geopolitics and investing"],
    seoDescription: "Geopolitical instability and agentic AI are colliding in real time. A finance student's perspective on how autonomous AI systems are monitoring wars, supply chains, and markets faster than any human analyst — and what that means for the future of investing.",
    thumbnail: "https://d2xsxph8kpxj0f.cloudfront.net/310519663195299521/m9pkVfcN4EvvpQY2WF9XoU/thumbnail-geopolitics-ai-LdMUHczNcGqfcsaxWQ8oNt.webp",
    content: (
      <>
        <p>Something strange is happening in the global economy right now.</p>
        <p>On one side, geopolitics feels increasingly unstable. Wars, trade tensions, sanctions, supply chain disruptions. Energy markets jump when missiles fly. Shipping routes change overnight. Governments talk about security more than globalization.</p>
        <p>On the other side, artificial intelligence, especially the new generation of agentic AI systems, is processing every signal, every trade, every supply chain disruption in real time, faster than any human analyst ever could.</p>
        <ul>
          <li>Markets reacting to missiles.</li>
          <li>Shipping containers rerouting across oceans.</li>
          <li>Currency markets responding to central bank signals.</li>
          <li>Commodity prices adjusting to geopolitical risk.</li>
        </ul>
        <p>And somewhere in data centers around the world, algorithms are processing it all faster than any human ever could.</p>
        <h2>War and Markets Have Always Been Connected</h2>
        <p>This isn't new. Historically, war has always reshaped economies.</p>
        <ul>
          <li>World War II created modern industrial production.</li>
          <li>The Cold War accelerated technological innovation.</li>
          <li>The Gulf War reshaped oil markets.</li>
        </ul>
        <p>But the difference today is speed.</p>
        <p>Financial markets react instantly. Satellite data, shipping trackers, and commodity futures all move within minutes of geopolitical news.</p>
        <p>The modern economy is a web of interdependencies. Every node is connected to every other node. Disruption anywhere ripples everywhere.</p>
        <h2>The Supply Chain Chessboard</h2>
        <p>Modern wars aren't just fought with weapons. They're fought with logistics.</p>
        <ul>
          <li>Energy pipelines.</li>
          <li>Semiconductor supply chains.</li>
          <li>Rare earth minerals.</li>
          <li>Shipping corridors.</li>
        </ul>
        <p>When conflict disrupts one piece of the system, markets reprice risk everywhere else.</p>
        <p>That's why oil futures spike when tensions rise in the Middle East, or why semiconductor stocks react to tensions in East Asia.</p>
        <p>The modern economy is basically a giant interconnected network. Pull one thread and the whole web vibrates.</p>
        <h2>Enter Agentic AI</h2>
        <p>Now add something new to the picture: agentic AI.</p>
        <p>Unlike older software tools, agentic AI can act autonomously toward goals. It can monitor data streams, detect patterns, and sometimes make decisions without constant human direction.</p>
        <p>Financial institutions are already experimenting with systems that monitor geopolitical news feeds, shipping activity, satellite imagery, macroeconomic indicators, and social media sentiment all simultaneously.</p>
        <p>Imagine an AI system noticing unusual tanker movements in a shipping lane, cross-referencing that with political news, and predicting an energy market shift before traders even finish reading the headline.</p>
        <p>That's not science fiction anymore.</p>
        <h2>Humans Still Run the Show (For Now)</h2>
        <p>Despite the hype, the global economy is still fundamentally human.</p>
        <ul>
          <li>Politicians decide sanctions.</li>
          <li>Central banks set interest rates.</li>
          <li>Investors panic and chase trends.</li>
        </ul>
        <p>AI can analyze patterns, but it can't fully understand human emotion, political strategy, or cultural nuance.</p>
        <p>And finance is still deeply tied to human psychology. Markets move not just because of data, but because of fear, expectations, and narrative.</p>
        <h2>What the BIS Is Documenting in Real Time</h2>
        <p>While agentic AI is watching the global economy, the Bank for International Settlements is watching the financial system that underlies it. And what the BIS documented in its March 2026 Quarterly Review adds a layer to this picture that I think gets overlooked in most conversations about AI and geopolitics.</p>
        <p><a href="https://www.bis.org/publ/qtrpdf/r_qt2603u.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">The BIS found that hyperscalers issued more than $100 billion in corporate bonds in 2025 to finance AI infrastructure.</a> But alongside those public bonds, they also created what the BIS calls "shadow borrowing": off-balance sheet structures, special purpose entities and joint ventures, that hold data center assets and raise debt through private placements. The hyperscaler commits to long-term operating leases while keeping most of the associated debt invisible to standard financial reporting.</p>
        <p>This matters for geopolitics in a specific way. The same financial architecture that is funding the AI systems watching global instability is itself opaque. The debt is held by private credit funds and insurers. Banks support the vehicles with funding lines. The BIS described these as creating "new shock transmission channels." In other words, if geopolitical stress disrupts the AI infrastructure buildout, the financial consequences do not stay contained. They travel through a network of non-bank investors and private credit vehicles that are harder for regulators to monitor than traditional bank lending.</p>
        <blockquote className="pull-quote">
          The AI watching the global economy is financed by shadow debt structures that the BIS says create new risks for the financial system itself.
        </blockquote>
        <p>The BIS January 2026 speech by Tao Zhang, the BIS Chief Representative for Asia and the Pacific, added another dimension. <a href="https://www.bis.org/speeches/sp260126.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">He warned that the widespread use of similar AI models and decision rules across financial institutions can lead them to respond to shocks in similar ways</a>, increasing correlations in behavior and amplifying stress through contagion and procyclicality. The BIS calls this the risk of algorithmic monoculture: when everyone's AI is trained on similar data and optimized for similar objectives, a single geopolitical shock can trigger similar responses across the entire financial system simultaneously.</p>
        <p>That is the feedback loop that concerns me most. Geopolitical instability creates market stress. AI systems trained on similar data respond similarly. Their correlated responses amplify the initial shock. The financial system becomes more volatile precisely because it is more automated.</p>
        <p>And then there is the currency dimension. <a href="https://www.bis.org/publ/bppdf/bispap159.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">The BIS's 2024 survey of 93 central banks found that 91% are now engaged in central bank digital currency work.</a> China's e-CNY had already processed approximately $2.3 trillion in transactions by the end of 2025. This is the financial infrastructure being built during peak geopolitical instability. Digital currencies that can be programmed, monitored, and potentially restricted represent a new kind of financial power that is being developed precisely as the old geopolitical order is being contested.</p>
        <p>Agentic AI is watching the global economy. But the global economy is also being quietly restructured by the financial architecture that funds AI, the algorithmic monoculture that could amplify the next shock, and the digital currency systems that could reshape how money moves across borders during conflict.</p>

        <h2>Watching the World Through a New Lens</h2>
        <p>Studying finance right now feels like watching history unfold in real time.</p>
        <p>You begin to see the invisible threads: how a single geopolitical decision ripples across markets within seconds, how technology doesn't just analyze the economy but fundamentally changes how we understand it, how the global economy isn't governed by laws but by networks of interdependence and fear.</p>
        <p>The combination of war, global markets, and AI analysis creates a fascinating moment.</p>
        <p>Human decisions are shaping the world's direction. But increasingly, machines are the ones observing, measuring, and interpreting those changes.</p>
        <p>Which raises a darker question: In a world where AI sees everything faster than we do, who really controls the narrative? Humans write the headlines. But algorithms write the future.</p>

        <hr className="my-8 opacity-20" />
        <p className="text-sm opacity-75"><strong>Sources and Further Reading:</strong></p>
        <ul className="text-sm opacity-75 space-y-1">
          <li><a href="https://www.bis.org/publ/qtrpdf/r_qt2603u.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Bank for International Settlements, "Financing the AI Infrastructure Boom: On- and Off-Balance Sheet Borrowing," BIS Quarterly Review, March 2026</a></li>
          <li><a href="https://www.bis.org/speeches/sp260126.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Tao Zhang, "The Financial Stability Implications of Artificial Intelligence and Digital Finance," BIS Speech, January 26, 2026</a></li>
          <li><a href="https://www.bis.org/publ/bppdf/bispap159.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Bank for International Settlements, "Results of the 2024 BIS Survey on Central Bank Digital Currencies and Crypto," BIS Papers No. 159, August 2025</a></li>
        </ul>
      </>
    )
  },
  "aon-internship": {
    slug: "aon-internship",
    tag: "De's Financial Takes",
    title: "Inside My Aon FSG Internship: What I Actually Did",
    date: "March 4, 2026",
    seoKeywords: ["Aon FSG internship experience", "D&O insurance explained", "directors and officers liability", "insurance broking internship", "finance internship Wall Street", "corporate insurance career", "underwriting internship", "Aon financial services group", "finance student internship", "insurance career advice"],
    seoDescription: "What does a finance internship at Aon's Financial Services Group actually look like? A first-person breakdown of broking D&O policies, working with underwriters, navigating corporate insurance, and the real lessons from inside one of the world's largest insurance firms.",
    description: "Not just making coffee. I walk through what broking D&O policies looks like, working with underwriters, and what I learned about risk, power, and corporate drama.",
    thumbnail: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663195299521/aWgfXVlrlxYEEBXU.png",
    content: (
      <>
        <p>When people hear "insurance," they usually think about car policies or health plans. Before my internship at Aon's Financial Services Group (FSG), that's honestly where my understanding ended too.</p>
        <p>But stepping into the world of corporate insurance broking opened an entirely different side of finance, one focused not on chasing returns, but on protecting companies from catastrophic risk.</p>
        <p>And once you see how that system works, you start realizing how essential it is to the global economy.</p>
        
        <h2>The Role of a Broker in Corporate Insurance</h2>
        <p>At a high level, Aon acts as an insurance broker and advisor.</p>
        <p>Companies don't usually go directly to insurers when they need complex coverage. Instead, they work with brokers who understand both the client's risk profile and the insurance market.</p>
        <p>The broker's job is to:</p>
        <ul>
          <li>Understand the client's financial and operational risks</li>
          <li>Design an insurance program to protect against those risks</li>
          <li>Negotiate with insurers to place coverage</li>
        </ul>
        <p>Think of brokers as architects of risk protection.</p>
        
        <h2>My Exposure to Directors & Officers (D&O) Insurance</h2>
        <p>One of the most interesting areas I worked with was Directors & Officers (D&O) insurance.</p>
        <p>D&O insurance protects corporate executives and board members if they're sued over decisions made while managing a company.</p>
        <p>For example, lawsuits might involve:</p>
        <ul>
          <li>Shareholder disputes</li>
          <li>Regulatory investigations</li>
          <li>Corporate governance claims</li>
        </ul>
        <p>Without this type of insurance, executives could face enormous personal financial liability. That's why D&O is considered one of the most important forms of coverage for public companies.</p>

        <h2>What I Actually Did During the Internship</h2>
        <p>A big part of my role involved supporting the broking team as they prepared insurance programs for clients.</p>

        <h3>Financial Analysis of Clients</h3>
        <p>Before placing insurance, brokers analyze the financial condition of a company. This might involve reviewing revenue trends, debt levels, industry risk exposure, and corporate governance structures. Understanding the financial health of a company helps insurers determine how risky it is to provide coverage.</p>

        <h3>Building Insurance Program Structures</h3>
        <p>Large companies rarely rely on a single insurance policy. Instead, they build layered insurance programs:</p>
        <ul>
          <li>Primary coverage layer</li>
          <li>Excess coverage layers</li>
          <li>Additional specialty coverage</li>
        </ul>
        <p>Each layer may come from a different insurer. Part of the broking process involves coordinating those layers so the client receives complete protection.</p>

        <h3>Working with Underwriters</h3>
        <p>Insurance underwriters are the professionals who decide whether a risk is acceptable and what premium should be charged. During my internship I saw how brokers and underwriters collaborate: brokers advocate for their clients, underwriters evaluate the risk, and the negotiation between those two sides ultimately determines the final insurance program.</p>

        <h2>What Surprised Me About the Insurance Industry</h2>
        <p>Before this experience, I didn't fully appreciate how deeply insurance is connected to the broader financial system.</p>
        <p>Insurance makes many economic activities possible. Companies can raise capital more easily when risks are insured. Executives are more willing to make decisions when liability protection exists. Large projects move forward because catastrophic risks are covered. In many ways, insurance acts as a hidden stabilizer of modern economies.</p>

        <h2>The Human Side of Risk</h2>
        <p>Another thing I noticed quickly: the insurance business is extremely relationship-driven.</p>
        <p>Despite all the financial analysis and policy structures, deals often come down to trust between clients, brokers, and underwriters. That human element reminded me that finance is never purely mathematical. It's about people making decisions under uncertainty.</p>

        <h2>What I Took Away from the Experience</h2>
        <p>My time at Aon helped me understand that finance isn't only about investments or markets. It's also about risk management. Every company faces uncertainty. Insurance is one of the key tools used to manage that uncertainty. Seeing how those systems work behind the scenes was an experience I'll carry forward in my finance career.</p>
      </>
    )
  },
  "grief-and-grind": {
    slug: "grief-and-grind",
    tag: "Life & Growth",
    title: "What Grief Looks Like When You Can't Pause Life",
    date: "December 2025",
    description: "Trying to pass classes, show up for family, and still process losing my mom.",
    seoKeywords: ["grieving while in college", "losing a parent in college", "grief and academic pressure", "coping with loss as a student", "study abroad after loss", "mental health finance student", "grief and ambition", "processing grief while working", "Guyanese American grief", "personal growth through loss"],
    seoDescription: "What does grief look like when life refuses to pause? A personal essay on losing my mom, studying abroad in Ghana, and trying to keep moving when everything inside says stop. For anyone trying to carry loss and ambition at the same time.",
    thumbnail: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663195299521/gbPCcanLrCwSoRTK.png",
    content: (
      <>
        <p>I left for Ghana the same day my mom passed.</p>
        <p>I didn't plan it that way. The timing was cruel and coincidental. But there I was, on a plane to West Africa, processing the biggest loss of my life while simultaneously trying to show up for a semester abroad that was supposed to be transformative.</p>
        <p>It was disorienting in a way I still don't have words for.</p>
        <p>Grief doesn't pause for logistics. It doesn't wait for you to finish your semester or complete your internship or get your life organized. It just arrives, uninvited, and forces you to figure out how to keep moving.</p>
        
        <h2>The Pressure to Stay Strong</h2>
        <p>One of the hardest parts of losing a parent young is the expectation that you'll hold it together.</p>
        <p>I'm the oldest. I'm supposed to be the responsible one. The one who helps my family navigate this, not the one falling apart.</p>
        <p>So I did what I thought I was supposed to do: I kept going.</p>
        <p>I attended classes. I participated in group projects. I showed up for my family. I didn't cry in public. I made it look like I was fine.</p>
        <p>But internally, I was fractured.</p>
        <p>There's a particular kind of exhaustion that comes from grieving while pretending you're not. It's not just sadness. It's the energy it takes to hold yourself together when everything inside feels like it's falling apart.</p>
        
        <h2>Grief Doesn't Look Like the Movies</h2>
        <p>I expected grief to be this all-consuming thing. Like I'd cry for a week and then slowly get better.</p>
        <p>That's not how it works.</p>
        <p>Grief is random. It hits you in the middle of a conversation about something completely unrelated. You're fine one moment and then a song comes on or you see something that reminds you of them, and suddenly you can't breathe.</p>
        <p>I'd be in class, taking notes, and then I'd remember that my mom would never see me graduate. That she'd never meet my future kids. That there are entire chapters of my life she won't be part of.</p>
        <p>And I'd have to sit there and pretend everything was fine.</p>
        
        <h2>The Guilt of Moving Forward</h2>
        <p>One of the things nobody tells you about grief is the guilt.</p>
        <p>There were moments when I'd laugh at something, and then I'd feel guilty for laughing. Like I wasn't supposed to be happy. Like moving forward meant I was betraying the person I lost.</p>
        <p>I had to learn that healing isn't betrayal.</p>
        <p>Moving forward doesn't mean forgetting. It means learning to carry the loss while still building a life.</p>
        <p>It means that yes, I can be sad about missing my mom AND excited about my future. Both things can be true at the same time.</p>
        
        <h2>What I Learned in Ghana</h2>
        <p>Being in Ghana during that time taught me something unexpected about resilience.</p>
        <p>I was surrounded by people who had experienced loss in ways I couldn't even imagine. People who had lost parents, siblings, children. People who had learned to carry grief as part of their everyday lives.</p>
        <p>And they kept moving. They kept laughing. They kept building.</p>
        <p>They showed me that grief and joy aren't opposites. They're part of the same human experience.</p>
        <p>You can miss someone deeply and still be present for your own life. You can honor their memory by living fully, not by staying frozen in sadness.</p>
        
        <h2>The Long Game</h2>
        <p>It's been a few months now, and I'm still learning how to do this.</p>
        <p>Some days are harder than others. Some days I'm fine, and some days I'm not. Some days I think about her constantly, and some days I go hours without thinking about the loss.</p>
        <p>But I'm learning that that's okay.</p>
        <p>Grief isn't something you "get over." It's something you integrate into who you are.</p>
        <p>You can mourn someone deeply and still keep moving forward. You can carry memories, love, and loss with you while continuing to build a life.</p>
        <p>In many ways, that's what I'm still learning to do—taking each step forward not because the pain disappears, but because the people we love deserve to be remembered in the lives we continue to build.</p>
        <p><em>As a Chinese idiom says:</em></p>
        <p><strong>山重水复疑无路，柳暗花明又一村</strong></p>
        <p><em>Shān chóng shuǐ fù yí wú lù, liǔ àn huā míng yòu yī cūn</em></p>
        <p><em>Just when the road seems to disappear among mountains and rivers, suddenly another village appears ahead.</em></p>
      </>
    )
  },
  "ai-tax-diagram-tool": {
    slug: "ai-tax-diagram-tool",
    tag: "De's Financial Takes",
    title: "What Jason Yen's Tax Tool Reveals About the Future of Finance Work",
    seoTitle: "What Jason Yen’s Tax Tool Reveals About Finance Work",
    date: "March 10, 2026",
    description: "Jason Yen built a tax structure diagram tool in 2 hours using ChatGPT Codex with zero coding experience. His story reveals something bigger about how AI is reshaping professional hierarchies and what it means for firms like EY.",
    seoKeywords: ["AI replacing finance jobs", "ChatGPT Codex tax tool", "AI and accounting automation", "future of finance work", "EY AI tools", "junior analyst AI threat", "AI productivity finance", "Jason Yen tax diagram", "AI disrupting professional services", "finance career AI 2026"],
    seoDescription: "Jason Yen built a tax structure diagram tool in 2 hours using ChatGPT Codex with zero coding experience. What does that mean for junior analysts, finance careers, and firms like EY? A breakdown of AI's real impact on professional hierarchies — from someone building a career in the middle of it.",
    thumbnail: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663195299521/gbPCcanLrCwSoRTK.png",
    content: (
      <>
        <p>I saw a post from Jason Yen at OpenAI that stopped me in my tracks.</p>
        <p>He described building a tax structure diagram tool in 2 hours using ChatGPT Codex. Zero coding experience. Just a clear description of what he needed, and the AI generated a working application.</p>
        <p>What struck me wasn't the speed or the lack of coding knowledge.</p>
        <p>It was what his story reveals about how professional work is fundamentally changing.</p>
        
        <h2>The Old Model: Delegate and Wait</h2>
        <p>At EY, I saw this dynamic play out constantly.</p>
        <p>When a senior person needed a tax structure diagram, they'd hand it off to a junior analyst. The junior would spend an hour or two building it in PowerPoint or Visio. The senior would review, request changes, and wait for the next iteration.</p>
        <p>It was efficient at scale. You hire smart people, teach them the process, and have them execute at volume.</p>
        <p>But there's a hidden cost: iteration speed.</p>
        <p>If you wanted to change how the diagram worked, you couldn't just tweak it yourself. You had to explain the change to someone else, wait for them to implement it, and review the result. That cycle could take hours or days.</p>
        <p>Jason's story is different.</p>
        
        <h2>The New Model: Build and Iterate Immediately</h2>
        <p>Jason didn't delegate. He built.</p>
        <p>Two hours later, he had a working tool. And here's the key part: if he doesn't like something, he can change it himself immediately, with no waiting and no communication overhead.</p>
        <p>That's not just faster. That's a fundamentally different way of working.</p>
        <p>At EY, I worked on complex tax strategies that required multiple rounds of refinement. Each round meant explaining changes, waiting for updates, reviewing results. The work got done, but the cycle was slow.</p>
        <p>With AI tools, the bottleneck shifts.</p>
        <p>It's no longer execution. It's thinking.</p>
        
        <h2>What This Means for the Hierarchy</h2>
        <p>The traditional model of professional services assumes a clear division: senior people think, junior people execute.</p>
        <p>Knowledge flows down. Work flows up.</p>
        <p>But when senior people can execute their own ideas in real time, that hierarchy flattens.</p>
        <p>Jason's post includes a disclaimer: his tool won't replace PowerPoint or Visio. It's not as polished. It doesn't have all the features of enterprise software. But that's exactly the point.</p>
        <p>It does exactly what he needs, exactly when he needs it, and he can change it whenever he wants. That's a different value proposition than professional tools offer.</p>
        <p>And it changes what junior analysts are for.</p>
        
        <h2>The Uncomfortable Question for Firms Like EY</h2>
        <p>If senior professionals can build their own tools using AI, what happens to the junior analyst role?</p>
        <p>The answer isn't that junior staff disappear. It's that their work shifts.</p>
        <p>They might spend less time on diagram-building and more time on higher-level analysis, client interaction, or strategic thinking. Or they might focus on different types of work altogether.</p>
        <p>But here's what's uncomfortable: the firms that don't adapt will find themselves slower and more expensive than the ones that do.</p>
        <p>The firms that empower their senior people with AI tools and reorganize workflows around that capability will see productivity gains.</p>
        <p>The firms that try to protect the old model, where junior staff do routine work, might find themselves at a disadvantage.</p>
        
        <h2>The Deeper Shift</h2>
        <p>Jason's story is small, but it signals something much larger.</p>
        <p>For decades, professional services operated on a model of leverage: senior people manage relationships and strategy, junior people execute. It's scalable. It's profitable. It works.</p>
        <p>But AI tools are changing the economics of execution.</p>
        <p>When execution becomes cheap and fast, the value of professional work shifts toward thinking, judgment, and client relationships.</p>
        <p>That's not bad for junior staff. In fact, it might be better. Junior analysts who spend their time thinking critically about tax strategy, not building diagrams, are more engaged and more valuable.</p>
        <p>But it requires firms to reorganize how they work.</p>
        
        <h2>What I Learned at EY</h2>
        <p>My time at EY taught me how large financial services firms operate. The systems are sophisticated. The processes are refined. The talent is exceptional.</p>
        <p>But they're also built on assumptions about how work gets done.</p>
        <p>Jason's post challenges one of those assumptions: that building tools requires coding expertise, or that building tools is junior work.</p>
        <p>It's neither.</p>
        <p>It's just work that needed to get done, and now it can be done faster and better by the person who understands the problem.</p>
        
        <h2>The Real Question</h2>
        <p>The question isn't whether AI will replace professional tools or junior staff.</p>
        <p>The question is: how fast will firms like EY adapt their workflows to take advantage of what AI can do?</p>
        <p>The firms that move quickly will see their senior people become more productive, more autonomous, and more creative.</p>
        <p>The firms that move slowly will watch their competitors pull ahead.</p>
        <p>Jason's tax diagram tool is small. But it's a signal of a much bigger shift happening in how professional work gets organized.</p>
        <p>And for anyone in finance—especially those who spent time at firms like EY—that shift is worth paying very close attention to.</p>
      </>
    )
  },
  "training-models-waiting-for-job": {
    slug: "training-models-waiting-for-job",
    tag: "De's Financial Takes",
    title: "Training the Models, Still Waiting for the Job: The Strange Reality of Entry-Level AI Work",
    seoTitle: "Training AI Models and Waiting for an Entry-Level Job",
    date: "June 11, 2026",
    description: "I have been doing the work companies say they want: LLM evaluation, prompt engineering, workflow testing. So why is it still so hard to land a full-time role in AI?",
    seoKeywords: ["entry-level AI jobs 2026", "prompt engineering career", "LLM evaluation work", "AI job market for graduates", "AI hiring discrimination", "human-in-the-loop jobs", "AI workforce gap", "finance AI career path", "AI screened out of jobs", "training AI models no job offer", "AI labor market inequality", "new grad AI job search"],
    seoDescription: "I have been doing the work companies say they want: LLM evaluation, prompt engineering, AI workflow testing. So why is it still so hard to land a full-time role? A candid look at the gap between doing AI work and getting hired for it — with data from Stanford, the ILO, and the OECD to back it up.",
    content: (
      <>
        <p>For the past several months, I have been helping evaluate and improve AI systems. Reviewing outputs. Testing prompts. Judging accuracy. Working through workflows where a few words can change the entire result.</p>
        <p>Yet I am still trying to convince employers that this experience counts.</p>
        <p>That contradiction has become one of the stranger parts of trying to build an early career in artificial intelligence. Companies say they want AI-literate workers. Job descriptions ask for prompt engineering, automation, workflow improvement, data quality, model evaluation, and AI fluency. But many people already doing pieces of that work are still treated as if their experience does not fit neatly enough into a recognizable box.</p>
        <p>I am not a machine learning engineer. I am not pretending that prompt evaluation replaces years of technical depth, research, or product development. Machine learning researchers, engineers, developers, and technical teams have spent years building the systems everyone is now rushing to adopt. Their work is foundational.</p>
        <p>But there is another layer of AI work that receives far less attention: the human labor that helps these systems become usable. Prompt testers. Model evaluators. Data reviewers. Workflow contributors. Annotators. Quality assurance workers. The people identifying when a model sounds convincing but is wrong. When it misses intent. When a prompt creates confusion. When an output looks polished but fails the task. That work matters.</p>
        <blockquote className="pull-quote">
          I am helping improve the systems that companies are racing to adopt, yet I am still trying to convince employers that this experience counts.
          <cite>Dekena Wade</cite>
        </blockquote>

        <h2>Prompt Engineering Is More Than Clever Wording</h2>
        <p>A lot of people hear "prompt engineering" and assume it means simply typing clever instructions into ChatGPT. That is not what the work actually requires. Good prompt engineering is about structure, accuracy, task design, constraints, expected outputs, edge cases, and knowing when a model is giving a fluent answer that is still wrong. It requires judgment. It requires patience. It requires understanding how people ask questions, how systems interpret instructions, and how mistakes appear before they become obvious.</p>
        <p>In LLM evaluation work, accuracy is not just about whether an answer sounds polished. A response can be confident, well-written, and completely incorrect. That is where human evaluators matter. We check whether the model followed the instruction, whether the reasoning is consistent, whether the answer matches the user's intent, and whether the output is useful in a real-world context.</p>
        <p>This kind of work sits between technology, communication, research, and operations. It is not always glamorous, but it is important. Without human reviewers, prompt testers, and workflow evaluators, AI systems would be far less reliable.</p>

        <h2>AI Quality Is Not Just a Technical Problem</h2>
        <p>My recent experience has taught me that AI quality is not only a technical problem. It is also a language problem. A design problem. A business problem. A prompt that works in one context can fail in another. A workflow that makes sense to a technical team can confuse an everyday user. A model that performs well during testing can still struggle with messy, real-world instructions.</p>
        <p>That is why I do not see prompt accuracy and AI evaluation as temporary trends. They are becoming part of how organizations manage productivity, documentation, training, customer support, compliance, and internal operations.</p>
        <blockquote className="pull-quote">
          Many of the people doing this early AI labor are still treated as temporary, invisible, or replaceable.
        </blockquote>

        <h2>The Uneven Value of Human AI Labor</h2>
        <p>The uncomfortable truth is that much of this early AI labor remains unstable and unevenly valued. The AI industry depends on layers of work. At the top are model developers, researchers, product leaders, designers, strategists, and executives building and selling AI systems. They capture much of the visibility, compensation, and long-term opportunity.</p>
        <p>Below that is a large group of people helping those systems function in practice: evaluators, prompt testers, workflow contributors, and quality reviewers. People catching mistakes, improving usability, and identifying failure points. The products depend on human judgment, but the market does not always reward that judgment equally.</p>
        <p>These are often the remote contract roles advertised as data annotation, AI training, content evaluation, or model-testing jobs. Applicants complete assessments measuring reasoning, attention to detail, and common-sense judgment — the same skills needed to determine whether an AI output is useful or simply hallucinating. That creates tension. Companies want AI systems that are accurate, safe, and enterprise-ready. Much of the feedback required to improve those systems comes from workers who are outsourced, temporary, or lightly compensated.</p>
        <p>I am still proud to contribute, even as a small drop in a much larger pond. My evaluations and feedback may help improve tools that millions of people eventually use. But contribution does not equal stability.</p>

        <h2>Building AI While the Job Market Tightens</h2>
        <p>Many of the firms I once hoped to work for are investing heavily in AI while downsizing, restructuring, or becoming more selective with hiring. That changes the reality for entry-level candidates and even professionals like me with several years of broader work experience. The same technology that makes my background feel relevant also seems to be tightening the market around it.</p>
        <p>Companies want AI-enabled workers. They train fewer workers. They want innovation. They expect junior candidates to arrive already operating like mid-level professionals. They want adaptability. They still evaluate people through narrow labels.</p>
        <p>That contradiction naturally makes me want to move higher up the AI value chain. If I have developed a skill for evaluating model behavior, identifying workflow failures, improving prompt accuracy, and understanding how people interact with AI systems, I do not want to remain only at the edge of the process. I want to understand how these systems are designed, implemented, governed, and measured.</p>
        <p>But moving upward introduces another question: what qualifications will employers require before they consider this experience legitimate? Will practical work be enough? Will I need a technical master's degree? Will I need to become a data scientist, machine learning engineer, product manager, or AI-governance specialist to receive greater stability and recognition? Those questions become even more difficult when hiring decisions themselves are increasingly shaped by algorithms.</p>
        <blockquote className="pull-quote">
          The quality of the product depends on human judgment, but the market does not always reward that judgment equally.
        </blockquote>
        <p>The work is necessary, but it is often treated as low-cost labor.</p>
        <p>That creates a strange tension. Companies want AI systems to be accurate, safe, useful, and enterprise-ready, but much of the human feedback needed to improve those systems is outsourced, temporary, or lightly compensated. In other words, the quality of the product depends on human judgment, but the market does not always reward that judgment equally.</p>

        <h2>What the Data Actually Shows</h2>
        <p>The uneven impact is beginning to appear in labor-market data. <a href="https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Researchers at the Stanford Digital Economy Lab</a> found that employment among workers ages 22 to 25 declined significantly in occupations most exposed to generative AI, while more experienced workers in those same fields remained comparatively stable. The <a href="https://www.bls.gov/opub/ted/2025/ai-impacts-in-bls-employment-projections.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics</a> reports that industries with greater AI exposure are experiencing stronger labor-productivity growth and becoming more capital-intensive. That may be good for firms and output, but it raises a harder question: who benefits when productivity rises faster than access to stable work? AI may be making institutions more productive without making career mobility more accessible.</p>
        <p>The <a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">International Labour Organization</a> estimates that one in four jobs worldwide has some exposure to generative AI, with clerical work facing the highest exposure and professional occupations increasingly affected. Official U.S. projections show the contradiction clearly: AI may weaken demand in several administrative and support occupations while increasing demand for the technical workers who build and implement the systems.</p>
        <p>An <a href="https://www.oecd.org/en/publications/algorithmic-management-in-the-workplace_287c13c4-en.html" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">OECD survey of more than 6,000 managers</a> found that algorithmic-management tools are already widely used, while managers themselves reported concerns about accountability and their ability to understand how the systems reach decisions. That is not a fringe problem. It is a structural feature of how hiring and performance evaluation are increasingly organized.</p>
        <p>None of this proves that AI is eliminating every job or that every entry-level candidate is shut out. The more accurate framing is this: AI investment is creating high-skill opportunities while simultaneously weakening some entry-level pathways, automating exposed tasks, and increasing employers' use of opaque algorithmic decision systems. That is the tension I am navigating.</p>

        <h2>When Different Employers Use the Same Hiring Logic</h2>
        <p>Candidates are not only competing against other applicants anymore. They are also navigating résumé parsers, ranking systems, keyword filters, automated assessments, scoring tools, and algorithmic assumptions about who appears to be a good fit.</p>
        <p>A recent Stanford-led study gives this concern a much stronger empirical foundation. In <em>Algorithmic Monocultures in Hiring</em>, researchers examined approximately 4.2 million real job applications from more than 3 million applicants across 156 employers and 11 industries. The applications were evaluated using algorithms created by the same hiring vendor.</p>
        <p>The researchers describe the resulting problem as an algorithmic monoculture. When multiple employers rely on the same vendor, candidates may appear to be receiving independent decisions from different companies while repeatedly encountering the same underlying assessment logic. A person rejected by several employers may not be receiving several truly independent evaluations. The same technological bottleneck may be influencing each outcome.</p>
        <p>The study found that 4% of applicants who applied to 10 positions were recommended for rejection from all 10, a higher rate than would be expected if the decisions were independent. It also identified significant racial disparities. Approximately 25.87% of applications submitted by Black applicants went to positions where the algorithm produced adverse impact against Black candidates under U.S. employment-discrimination standards. The corresponding figure for Asian applicants was 14.74%.</p>
        <p>The study also clarifies a claim that has recently gone viral online. Applicants using the vendor's system completed assessment games that generated behavioral features. Twelve of those games were shared across positions, and the resulting features could be stored and reused if an applicant applied to another position mediated by the same vendor within the following 330 days. That does not mean every applicant-tracking system stores one permanent résumé score. It also does not mean a rejection automatically follows someone across the entire labor market. The finding was specific to the vendor and assessment system studied.</p>
        <p>Still, the broader implication is difficult to dismiss. If several employers use the same platform, information from one assessment may influence multiple applications. Candidates may update their résumés, gain new experience, or apply to a completely different position while some of the underlying assessment data remains unchanged.</p>
        <p>The racial findings are especially concerning because automation is often presented as a way to make hiring more consistent and objective. But consistency is not automatically fairness. A system can apply the same process repeatedly and still reproduce unequal outcomes at scale. This is what makes algorithmic monoculture so consequential. A biased decision by one employer affects one hiring process. A biased or overly rigid system shared across many employers can influence access to an entire portion of the labor market.</p>
        <blockquote className="pull-quote">
          Candidates using the same LLM as the evaluator were <strong>23% to 60% more likely to be shortlisted</strong> in simulated hiring pipelines than equally qualified applicants submitting human-written résumés.
          <cite>— Xu, Li &amp; Jiang, <em>AI Self-preferencing in Algorithmic Hiring</em> (SSRN)</cite>
        </blockquote>
        <p>Trust in automated hiring has withered on the candidate side, even as these systems may make reviewing large applicant pools more efficient for employers. Candidates are therefore no longer only asking whether they have the right experience. They are also asking whether their experience is being interpreted correctly, whether they are being independently evaluated, and if an algorithm misunderstands them once, how many other opportunities that same judgment could affect.</p>

        <h2>AI Self-Preference Creates Another Layer</h2>
        <p>Algorithmic monoculture is not the only concern. Another study, <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5255068" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80"><em>AI Self-Preferencing in Algorithmic Hiring: Empirical Evidence and Insights</em></a>, examined whether LLM-based résumé evaluators favor résumés generated by the same model. The researchers found that simulated hiring pipelines could favor candidates whose application materials were produced by the same LLM used to evaluate them.</p>
        <p>This introduces another strange possibility into automated hiring. Applicants may not only be rewarded for having the right experience or using the right keywords. They may also be rewarded for writing in the style an evaluator model already recognizes as similar to its own output. That creates a deeper concern about what "fit" means in an algorithmic hiring process. Is the system identifying the strongest candidate, or is it identifying the candidate whose résumé most closely resembles the language patterns the model already prefers?</p>
        <p>Together, these studies suggest that automated hiring may introduce forms of bias that are difficult for applicants to see, understand, or challenge. The issue is not that every employer uses the same system or that every algorithm produces unfair outcomes. The issue is opacity. Applicants often do not know what system evaluated them, what information was considered, how long it may be retained, whether it is reused, or how much influence it had over the final decision.</p>

        <h2>Redefining My Lane</h2>
        <p>I started as a finance student interested in fintech, financial operations, and the emerging AI products being introduced into older financial institutions. At first, that felt like a strong lane: finance plus technology, traditional institutions plus new tools, business judgment plus AI literacy.</p>
        <p>Now, I am less certain.</p>
        <p>Instead of only chasing roles with "finance" or "AI" in the title, I have started looking more broadly at operations, risk, data quality, AI governance, product workflows, compliance, and business transformation. These may not have been the roles I originally imagined, but they may be closer to where my actual experience fits.</p>
        <p>I still believe financial institutions need people who understand both legacy systems and emerging AI tools. But I also understand now that interest alone is not enough. I have to show where I can reduce friction, improve accuracy, support responsible adoption, and translate between business teams and technical systems.</p>
        <p>That shift has been uncomfortable, but maybe necessary.</p>

        <h2>Finance Thinking Applied to AI</h2>
        <p>My background in finance also shapes how I see this. In finance, accuracy is not optional. A small error in a model, assumption, or output can affect decisions. The same applies to AI systems. If companies want to use LLMs in finance, operations, compliance, customer support, or internal productivity, then prompt accuracy and evaluation standards cannot be treated like casual side tasks.</p>
        <p>They need people who understand both the tool and the consequences of using it poorly.</p>
        <p>That is where I am building my lane: at the intersection of AI evaluation, prompt engineering, workflow design, and business decision-making. I am learning how models respond, where they fail, and how better instructions can improve outcomes. I am also learning that the future of work is not just about building AI systems. It is about knowing how to manage them responsibly.</p>

        <h2>Still Building</h2>
        <p>Still, the job-market reality is humbling. It feels ironic to help train LLMs while struggling to get hired into full-time roles shaped by those same technologies. It makes me wonder whether AI is creating opportunity, concentrating opportunity, or simply changing the language of exclusion.</p>
        <p>Maybe the answer is all three.</p>
        <p>For now, I am continuing to build. I am documenting the work, sharpening my technical vocabulary, strengthening my portfolio, and translating this experience into clearer proof of value. Because the work is real, even when the job market does not know how to categorize it yet.</p>
        <blockquote className="pull-quote">
          Sometimes you are already doing the work before the title catches up.
        </blockquote>


        <hr className="my-8 opacity-20" />
        <p className="text-sm opacity-75"><strong>Related reading:</strong> For the primary research on algorithmic monoculture and racial disparities in automated hiring, see: Karan Gulati, Manish Raghavan, and Jon Kleinberg, <a href="https://arxiv.org/abs/2506.04997" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80"><em>Algorithmic Monocultures in Hiring</em></a> (Stanford / Cornell, 2025). For research on AI self-preferencing in résumé evaluation, see: Jiannan Xu, Gujie Li, and Jane Yi Jiang, <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5255068" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80"><em>AI Self-preferencing in Algorithmic Hiring: Empirical Evidence and Insights</em></a> (SSRN). For data on AI's impact on labor productivity and capital investment, see the U.S. Bureau of Labor Statistics, <a href="https://www.bls.gov/opub/ted/2025/ai-impacts-in-bls-employment-projections.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">"AI Impacts in BLS Employment Projections"</a> (BLS, 2025).</p>
      </>
    )
  },
  "graduating-into-inflation": {
    slug: "graduating-into-inflation",
    tag: "De's Financial Takes",
    title: "Graduating Into 4.2% Inflation: What 20 Years of Data Tell Us About Opportunity",
    seoTitle: "Graduating Into 4.2% Inflation",
    date: "June 11, 2026",
    description: "The U.S. inflation rate in May 2026 matches exactly what it was in May 2006. The economy surrounding that number is not the same. Here is what the comparison actually tells us.",
    seoKeywords: ["inflation 2026 graduates", "graduating into recession", "CPI May 2026", "underemployment rate new grads", "cost of living 2026", "entry-level jobs inflation", "Brooklyn College commencement 2026", "class of 2026 job market", "inflation vs wages 2026", "labor market graduates 2026", "2008 financial crisis comparison", "NY Fed graduate unemployment"],
    seoDescription: "U.S. headline inflation hit 4.2% in May 2026 — up from 2.4% just one year earlier. What does that mean for the class of 2026 entering the job market? A 20-year data comparison connecting CPI, underemployment, and the 2008 financial crisis to what recent graduates are actually facing right now.",
    content: (
      <>
        <p>Twenty years ago, in May 2006, the United States annual inflation rate was 4.2%.</p>
        <p>Ten years later, in May 2016, it was only 1.0%.</p>
        <p>Now, in May 2026, it has returned to 4.2%.</p>
        <p>The number is the same as it was two decades ago. The economy surrounding it is not.</p>
        <p>That difference matters, especially for recent graduates entering a labor market where the price of almost everything involved in beginning a career has increased.</p>
        <p>Transportation costs money. Professional clothing costs money. Certifications, relocation, food, rent, and simply staying financially stable while waiting for an offer all cost money. Even applying for jobs carries expenses that do not appear in employment statistics.</p>
        <p>For students from working-class families, the job search may happen alongside household bills, caregiving, paperwork, and pressure to begin earning immediately.</p>
        <p>That is why I do not see inflation as only a price problem.</p>
        <p>I increasingly see it as an opportunity problem.</p>

        <h2>The Number That Brought Me Back to Class</h2>
        <p>Earlier this semester, one of my usual finance assignments required me to follow reporting from The Wall Street Journal and connect current economic developments to what we were studying.</p>
        <p>One of the stories that stayed with me concerned inflation rising to 3.8% in April 2026. At the time, I was already thinking about the effect of higher prices on hiring, household decisions, financial institutions, and people trying to position themselves for better careers.</p>
        <p>Then the May report arrived.</p>
        <p><a href="https://www.bls.gov/news.release/cpi.nr0.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Annual inflation had accelerated to 4.2%. Core inflation, which excludes food and energy, was lower at 2.9%. Energy prices were a major contributor to the headline increase</a>, rising 23.5% year over year, with gasoline up 40.5% and energy accounting for more than 60% of the monthly CPI increase.</p>
        <p>On paper, that distinction matters. Economists separate headline and core inflation because food and energy prices can be volatile. Policymakers need to understand whether price pressures are broad and persistent or heavily concentrated in a few categories.</p>
        <p>But consumers do not get to remove energy from their monthly budgets.</p>
        <p>People still have to commute. They still have to pay for utilities, groceries, deliveries, and transportation-dependent goods. Recent graduates still have to reach interviews, attend networking events, relocate, or travel to jobs that may require several days in an office.</p>
        <p>A lower core rate does not erase the pressure created by a higher headline rate.</p>
        <p>And this acceleration is not a continuation of a stable trend. In May 2025, U.S. headline inflation was 2.4% year over year, with core inflation also at 2.9%. By May 2026, headline inflation had jumped to 4.2%, a rise of 1.8 percentage points in a single year. That means 2026 is not merely "still expensive." Inflation has reaccelerated significantly compared with the same month last year.</p>

        <h2>2006: The Same Number, a Different Economy</h2>
        <p><a href="https://www.bls.gov/news.release/archives/cpi_07142006.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">In May 2006, annual inflation was also 4.2%</a>, with motor fuel rising 5.0% that month and gasoline up 6.6% before seasonal adjustment.</p>
        <p>Energy pressures were important then too. Gasoline prices had jumped sharply during the spring, following the energy-market disruptions and volatility of the previous year. The economy was still expanding, and unemployment remained relatively low.</p>
        <p>From the perspective of many households, the country did not yet appear to be approaching a historic financial crisis.</p>
        <p>That is part of what makes hindsight uncomfortable.</p>
        <p>By 2006, <a href="https://fcic-static.law.stanford.edu/cdn_media/fcic-reports/fcic_final_report_full.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">vulnerabilities were already developing in the housing and financial systems</a>. Mortgage lending and financial risk were expanding in ways that the Financial Crisis Inquiry Commission later identified as major contributors to the crisis. Housing prices had climbed rapidly. Financial institutions had increased their exposure to mortgage-related securities, while many borrowers were carrying loans that would become difficult to repay.</p>
        <p>Still, the broader public did not experience May 2006 as the obvious beginning of a collapse.</p>
        <p>The inflation rate alone did not announce what was coming.</p>
        <p>That is an important lesson: one economic statistic cannot tell us the entire direction of the economy.</p>
        <p>A 4.2% inflation rate can exist during continued expansion, before a downturn, during an energy shock, or alongside a changing labor market. The meaning depends on what is driving prices, what is happening to wages and employment, and how exposed households and institutions are to other forms of risk.</p>

        <h2>2008: When Falling Inflation Did Not Mean Recovery</h2>
        <p>The financial crisis provides the most important warning in this comparison.</p>
        <p><a href="https://www.bls.gov/news.release/archives/cpi_08152008.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">During the summer of 2008, annual inflation reached 5.6%. Gasoline prices were almost 38% higher than they had been one year earlier.</a></p>
        <p><a href="https://www.bls.gov/news.release/archives/cpi_01162009.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">By December, annual inflation had collapsed to just 0.1%</a>, with energy falling 21.3% over the year and petroleum-based energy prices down 40.5%.</p>
        <p>Viewed without context, that dramatic decline might sound like good news. Inflation had nearly disappeared.</p>
        <p>But the economy had not improved.</p>
        <p><a href="https://www.bls.gov/news.release/archives/empsit_01092009.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">The financial system was in crisis. Demand was weakening. Businesses were pulling back. Energy prices were collapsing. Unemployment was rising. Households were losing wealth, jobs, and financial security.</a></p>
        <p>Inflation fell partly because the economy had become much weaker.</p>
        <p>That is why lower inflation cannot automatically be treated as proof of better economic conditions.</p>
        <p>Inflation can decline because supply chains improve, production becomes more efficient, or energy prices normalize.</p>
        <p>It can also decline because consumers cannot spend, companies stop hiring, and economic activity contracts.</p>
        <p>Those outcomes look similar in the inflation rate. They feel completely different to workers.</p>
        <p>This distinction is especially important when discussing what the end of 2026 might look like. Even if inflation is lower by December, the real question will be why it fell and what happened to employment while it was falling.</p>
        <p>A lower number accompanied by stable hiring, stronger real wages, and easing energy costs would be encouraging. A lower number caused by weaker demand, hiring freezes, and layoffs would tell a much darker story.</p>

        <h2>2016: A Calmer Price Environment</h2>
        <p>The 2016 comparison offers a different picture.</p>
        <p><a href="https://www.bls.gov/charts/consumer-price-index/consumer-price-index-by-category-line-chart.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">In May 2016, annual inflation was only 1.0%. Energy prices were more than 10% lower than they had been a year earlier</a>, with gasoline down 16.9%.</p>
        <p>The United States was several years into its recovery from the Great Recession. The labor market was not perfect, and many graduates still faced underemployment, low starting salaries, and uneven access to professional careers.</p>
        <p>But those graduates were not entering the same inflationary environment as the classes of 2006 or 2026.</p>
        <p>That matters because low inflation creates more breathing room, even when wages and employment remain imperfect.</p>
        <p>A graduate searching for work still has to pay rent, transportation, and food. But those expenses are not rising as quickly. Employers may still be selective, but candidates are not facing the same combination of elevated living costs and uncertainty about whether inflation will cause interest rates, corporate expenses, or hiring plans to change.</p>
        <p>The contrast demonstrates that employment and inflation interact. A difficult job market becomes even more difficult when the cost of waiting rises.</p>

        <h2>The Class of 2026 Enters the Picture</h2>
        <p><a href="https://www.brooklyn.cuny.edu/web/news/bcnews/bcnews_250527_commencement.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">This spring, Brooklyn College celebrated more than 4,100 graduates at its 101st commencement.</a></p>
        <p>That is an achievement worth celebrating. Students completed degrees while navigating academic demands, family responsibilities, financial pressure, commuting, work, and years of disruption across the economy and education system.</p>
        <p>But I would be lying if I said I have not wondered how many of those graduates will find meaningful placements.</p>
        <p>How many will receive full-time offers connected to their degrees? How many will accept unrelated work because they need immediate income? How many will continue applying for months? How many will take additional courses, certifications, internships, or graduate degrees because the bachelor's degree they just completed is being treated as insufficient? How many will technically be employed but remain underemployed?</p>
        <p><a href="https://www.newyorkfed.org/research/college-labor-market/college-labor-market_compare-majors.html" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">The Federal Reserve Bank of New York reported that the underemployment rate for recent college graduates remained around 41.5% in early 2026</a>. The same report placed recent-graduate unemployment at approximately 5.7% in the first quarter of 2026. That means a substantial portion of graduates were working in jobs that typically do not require a college degree.</p>
        <p>That number complicates the usual celebration of graduate employment. Finding any job and finding a career-building job are not the same thing.</p>
        <p>A graduate may be working, contributing to household expenses, and avoiding unemployment while still being unable to enter the field they studied. That person may appear economically stable in one statistic while feeling stalled in real life.</p>

        <h2>Inflation Raises the Cost of Waiting</h2>
        <p>For recent graduates, inflation does more than reduce purchasing power. It reduces time.</p>
        <p>A graduate with savings can remain selective longer. They can wait for a role connected to their field, complete an unpaid or lightly paid internship, study for a certification, or relocate for an opportunity.</p>
        <p>A graduate without that cushion may have to accept the first available job. That is not a failure of ambition. It is a financial constraint.</p>
        <p>Higher prices shorten the amount of time someone can spend searching. They make career experimentation more expensive. They turn professional development into a luxury. They increase the pressure to prioritize immediate income over long-term mobility.</p>
        <p>This is where inflation becomes deeply unequal. Some graduates return to households that can support them. Others return to households that need their support. Some can concentrate on applications. Others are balancing applications with elder care, childcare, paperwork, rent, debt, and household emergencies.</p>
        <p>The inflation rate applies nationally. Its consequences are experienced personally.</p>

        <h2>Public-College Graduates and the Competition for Opportunity</h2>
        <p>The pressure is especially relevant for public-college students in New York City.</p>
        <p>Brooklyn College students are physically close to major financial institutions, technology companies, law firms, consulting firms, nonprofits, media companies, and government agencies. But geographic proximity does not automatically create professional access.</p>
        <p>Many competitive employers recruit through established university pipelines. Candidates from highly ranked and well-funded institutions may have access to alumni networks, dedicated recruiting teams, prestigious internships, career coaching, and employers that already recognize their school names.</p>
        <p>Public-college students may have just as much talent while carrying more responsibilities and receiving less institutional support. They are often expected to close that gap individually: network more, earn more certifications, complete more internships, build more projects, attend more events, pursue another degree.</p>
        <p>Each instruction sounds reasonable by itself. Together, they require significant time and money.</p>
        <p>This is why the rising cost of living cannot be separated from discussions about merit and mobility. The qualifications employers demand are increasingly expensive to acquire.</p>

        <h2>What Could the End of 2026 Look Like?</h2>
        <p>History does not provide a single answer.</p>
        <p>The 2006 comparison shows that 4.2% inflation can appear during an economy that still looks stable on the surface. The 2008 comparison shows that inflation can fall rapidly while employment and financial stability deteriorate. The 2016 comparison shows what a calmer inflation environment looks like, although low inflation alone did not eliminate underemployment or unequal access to opportunity.</p>
        <p>For 2026, several broad outcomes remain possible. Energy prices could ease, allowing headline inflation to fall while the labor market remains stable. Inflation could stay elevated, maintaining pressure on household budgets and influencing interest-rate decisions. The economy could weaken, bringing inflation down while employers reduce hiring. Or the United States could experience some combination of slowing growth, uneven hiring, and persistent costs in essential categories.</p>
        <p>No one inflation report can tell us which path will occur. That is why I am more interested in the relationship between the numbers than in one dramatic prediction.</p>
        <p>What happens to entry-level hiring? What happens to real wages? What happens to rent, transportation, and energy? What happens to graduates who cannot afford to wait? What happens to students who are encouraged to pursue even more education because their current qualifications no longer feel sufficient?</p>
        <p>Those questions will tell us more about mobility than the December inflation rate by itself.</p>

        <h2>What the BIS Is Watching</h2>
        <p>While the inflation data I have been tracking comes from the Bureau of Labor Statistics, there is another institution whose March 2026 analysis added a dimension I had not fully considered: the Bank for International Settlements.</p>
        <p>The BIS is the central bank for central banks. When it identifies a risk, it is not speculating. It is documenting something that monetary policymakers across the world are already watching.</p>
        <p><a href="https://www.bis.org/publ/qtrpdf/r_qt2603u.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">In its March 2026 Quarterly Review, the BIS documented what it called "shadow borrowing" in the AI infrastructure sector.</a> Hyperscalers, the major technology companies building out data center capacity, issued more than $100 billion in corporate bonds in 2025 alone, mostly with maturities over five years. But alongside those public bond issuances, they also created off-balance sheet structures: joint ventures and special purpose entities that hold data center assets and raise debt through private placements, with the hyperscaler committing to long-term operating leases while keeping most of the associated debt off its books.</p>
        <p>The BIS noted that credit default swap spreads rose for lower-rated hyperscalers, reflecting both the volume of supply and, in the BIS's own words, "uncertainties around the projects' payoffs." That phrase matters. The world's most important financial institution is saying, in formal language, that the economic return on this infrastructure buildout is not guaranteed.</p>
        <blockquote className="pull-quote">
          The BIS is warning that the same infrastructure boom driving energy prices higher may not generate the productivity gains needed to offset what it costs.
        </blockquote>
        <p>For recent graduates, this connects directly to the inflation they are experiencing. The energy price surge that accounts for more than 60% of the May 2026 CPI increase is not unrelated to the construction, power demand, and land acquisition required for data center expansion. The BIS's shadow borrowing structures channel enormous capital into AI infrastructure, competing with other investment and driving up costs in energy, construction, and real estate markets. Those costs filter through to the prices that graduates pay for housing, utilities, and transportation.</p>
        <p>The BIS also noted that these off-balance sheet structures create new links between hyperscalers and non-bank investors, with banks supporting the vehicles through funding lines and creating what the BIS described as "new shock transmission channels." That is the language of systemic risk. It means that if the AI infrastructure buildout runs into trouble, the financial stress does not stay contained within the technology sector. It can propagate.</p>
        <p>None of this means a financial crisis is coming. But it does mean that the economic environment graduates are entering is more interconnected and more opaque than the headline inflation number suggests. The same forces driving the price of energy and housing are also creating financial architecture that central banks are actively monitoring for stability risks.</p>

        <h2>Experiencing the Numbers as an Adult</h2>
        <p>The 2008 financial crisis was technically the first major economic collapse I lived through. But I was eight years old. I was not reading CPI reports, studying labor markets, or thinking about whether inflation was driven by energy prices. I understood the economy through whatever adults around me were experiencing.</p>
        <p>Now I am experiencing this period as an adult, a finance graduate, an AI contributor, and someone trying to build a stable career. The data feels different when it describes the environment in which you are expected to make life decisions.</p>
        <p>Should I accept the first available job? Should I pursue graduate school? Should I move into a more technical field? Should I continue applying to finance roles? Should I focus on policy, technology, risk, or operations? How long can I afford to search?</p>
        <p>Those are personal questions, but they are shaped by economic conditions. That is what finance has increasingly come to mean to me. It is not only about markets, securities, or corporate decisions. It is about how economic systems narrow or expand the choices available to ordinary people.</p>

        <h2>The Real Question Behind 4.2%</h2>
        <p>The most interesting part of the 20-year comparison is not that inflation was 4.2% in both May 2006 and May 2026. It is that the same statistic can exist inside two different economic stories.</p>
        <p>The number does not tell us who has savings. It does not tell us who is caring for relatives. It does not tell us who is underemployed. It does not tell us who can afford to move for a job. It does not tell us which graduates have professional networks or which ones are trying to create those networks from scratch. It does not tell us how many of Brooklyn College's newest graduates will convert their degrees into stable career opportunities.</p>
        <blockquote className="pull-quote">
          Inflation tells us how quickly prices are changing. It does not tell us how much room people have left to adapt.
        </blockquote>
        <p>That is the issue I will continue watching through the remainder of 2026. Not only whether inflation rises or falls. But whether recent graduates are given enough genuine entry points to build a future while the cost of waiting continues to increase.</p>

        <hr className="my-8 opacity-20" />
        <h2>Update: What This Looks Like on the Ground in Brooklyn</h2>
        <p><em>Added June 18, 2026</em></p>
        <p>While the CPI tracks aggregate rent trends at the national level, a story out of Brooklyn this week illustrates how individual households can be paying above even those elevated market rates — not because of inflation, but because of deliberate enforcement failures.</p>
        <p>New York Attorney General Letitia James filed suit against two Brooklyn landlords: John Anderson, owner of 1075 Dean St. in Crown Heights, and Claudette Henry, owner of 134 Sackman St. in Brownsville. Both allegedly continued charging market-rate rents for units that were legally required to be registered as rent-stabilized — and never registered them with the state’s Department of Homes and Community Renewal. Tenants in those buildings were paying more than the law permitted, on top of everything else already rising.</p>
        <p>The suit also alleges that both landlords attempted to illegally evict tenants and harassed residents who sought the rent-stabilized leases they were entitled to. James is asking the court to force registration, offer new stabilized leases, and refund the overcharged tenants.</p>
        <p>This is worth noting alongside the inflation data because it adds a layer the CPI cannot capture. The Bureau of Labor Statistics measures what people are paying. It does not measure what they should have been paying, or how many households are absorbing costs they were never legally required to bear. When I wrote that inflation’s consequences are experienced personally, this is part of what that means. Two buildings in Brooklyn. Tenants who were already navigating a high-cost environment, paying even more than the market required because the system that was supposed to protect them was not enforced.</p>
        <p>The broader rent stabilization system in New York covers roughly one million units. How many of those units are similarly unregistered or misclassified is not publicly tracked in real time. The AG’s lawsuit is a signal, not a complete accounting.</p>
        <p><a href="https://www.instagram.com/p/DZtAcC1mcb6/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Source: Brooklyn Paper via Instagram, June 17, 2026</a></p>

        <hr className="my-8 opacity-20" />
        <p className="text-sm opacity-75"><strong>Sources and Further Reading:</strong></p>
        <ul className="text-sm opacity-75 space-y-1">
          <li><a href="https://www.bls.gov/news.release/cpi.nr0.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics, "Consumer Price Index — May 2026"</a></li>
          <li><a href="https://www.bls.gov/news.release/archives/cpi_07142006.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics, "Consumer Price Index — May 2006"</a></li>
          <li><a href="https://www.bls.gov/news.release/archives/cpi_08152008.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics, "Consumer Price Index — July 2008"</a></li>
          <li><a href="https://www.bls.gov/news.release/archives/cpi_01162009.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics, "Consumer Price Index — December 2008"</a></li>
          <li><a href="https://www.bls.gov/charts/consumer-price-index/consumer-price-index-by-category-line-chart.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics, "Consumer Price Index by Category"</a></li>
          <li><a href="https://www.bls.gov/news.release/archives/empsit_01092009.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">U.S. Bureau of Labor Statistics, "The Employment Situation — December 2008"</a></li>
          <li><a href="https://www.newyorkfed.org/research/college-labor-market/college-labor-market_compare-majors.html" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Federal Reserve Bank of New York, "The Labor Market for Recent College Graduates"</a></li>
          <li><a href="https://fcic-static.law.stanford.edu/cdn_media/fcic-reports/fcic_final_report_full.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Financial Crisis Inquiry Commission, "The Financial Crisis Inquiry Report"</a></li>
          <li><a href="https://www.federalreserve.gov/pubs/feds/2009/200956/200956pap.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Federal Reserve Board, "Federal Reserve Policies in the Financial Crisis"</a></li>
          <li><a href="https://www.brooklyn.cuny.edu/web/news/bcnews/bcnews_250527_commencement.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Brooklyn College, "Brooklyn College Celebrates Class of 2026 at 101st Commencement"</a></li>
          <li><a href="https://www.bis.org/publ/qtrpdf/r_qt2603u.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Bank for International Settlements, "Financing the AI Infrastructure Boom: On- and Off-Balance Sheet Borrowing," BIS Quarterly Review, March 2026</a></li>
          <li><a href="https://www.tiktok.com/@wallstreetjournal/video/7642397676524309773" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">The Wall Street Journal, "Job opportunities for college graduates have sputtered in recent years. But there are early signs entry-level hiring is picking up" — street interviews with Columbia University and NYU graduates, May 22, 2026</a></li>
        </ul>
      </>
    )
  },
  "ai-environmental-discrimination": {
    slug: "ai-environmental-discrimination",
    tag: "De's Financial Takes",
    title: "Has AI Made Environmental Degradation and Job Discrimination Worse?",
    seoTitle: "AI’s Environmental Impact and Hiring Bias",
    date: "June 14, 2026",
    description: "Two viral videos — a sound meter held up to a data center in Michigan, and a Black IT professional with 13 years of experience saying racism cost her a better job — raise the same uncomfortable question: is AI making old problems worse?",
    seoKeywords: ["AI data center environmental impact", "data center noise pollution Michigan", "Hyperscale Data Inc Dowagiac", "AI hiring racial bias", "Black women tech jobs discrimination", "AI infrastructure community harm", "Meta Microsoft Google data center CapEx", "NVIDIA data center energy", "AI amplifying inequality", "AI environmental degradation 2026", "10-Q data center investment", "AI and environmental justice"],
    seoDescription: "A data center in Dowagiac, Michigan runs 24/7 at a volume measurable from a homeowner's porch. A Black IT professional with 13 years of experience says racism is keeping her out of higher-paying jobs. Both stories point to the same question: is AI making existing problems worse? Backed by SEC 10-Q filings from Meta, Microsoft, Alphabet, Amazon, and NVIDIA.",
    content: (
      <>
        <p>Two videos crossed my feed this week and I could not stop thinking about them together.</p>
        <p>The first was a 17-second clip from Dowagiac, Michigan. A person stood on their porch and held up a sound meter. Behind them, a 30 megawatt data center operated by Hyperscale Data Inc. hummed at a constant, measurable frequency. The caption read: "This is the sound emitted 24/7 from a 30 megawatt data center in Dowagiac, MI measured from a homeowner's porch." The description added that the company plans a substantial expansion and that multiple residents have already sued over the noise.</p>
        <p>The second was nearly three minutes long. A Black woman with over 13 years of IT experience and a military background looked directly into the camera and said racism was keeping her out of higher-paying jobs she was qualified for. She said she lost a position after posting a video. The title card on screen read: "RACISM IS KEEPING ME OUT OF HIGHER PAYING JOBS."</p>
        <p>Two different videos. Two different problems. But the same underlying question: is AI making things that were already bad even worse?</p>
        <h2>The Infrastructure Nobody Talks About</h2>
        <p>When people talk about AI, they tend to talk about outputs. Chatbots. Generated images. Automated reports. What they talk about less is what it takes to run those systems at scale.</p>
        <p>Data centers are the physical backbone of the AI economy. They require enormous amounts of electricity, water for cooling, and land. And they generate noise, heat, and emissions as byproducts of operation.</p>
        <p>The Dowagiac video is not an isolated incident. It is a window into a pattern that is playing out in communities across the country, often in places that do not have the political or economic power to push back effectively. A 30 megawatt facility running 24 hours a day, seven days a week, produces a constant acoustic footprint. For the people who live nearby, that is not an abstraction. It is the sound outside their window every night.</p>
        <p>Hyperscale Data Inc. plans to expand. That means the sound gets louder. The energy draw increases. The residents who have already filed lawsuits will have to keep fighting.</p>
        <p>This is what the environmental cost of AI looks like at the local level. Not a statistic in a sustainability report. A sound meter on a porch in Michigan.</p>
        <blockquote>The environmental cost of AI is not just carbon. It is noise, water, land, and the quality of life of people who live next to the infrastructure that powers it.</blockquote>
        <h2>What the SEC Filings Actually Say</h2>
        <p>The Dowagiac video shows one data center in one Michigan town. But the scale of what is being built across the country is visible in a different kind of document: the quarterly reports that major technology companies file with the Securities and Exchange Commission.</p>
        <p>In its most recent 10-Q, Meta disclosed that it anticipates making capital expenditures of approximately $125 billion to $145 billion in 2026, explicitly to support its AI efforts. In the first quarter alone, it spent $19 billion on purchases of property and equipment, primarily servers, data centers, and network infrastructure. It also holds a 20 percent membership interest in a data center campus in Louisiana, with committed funding of approximately $27 billion and a maximum exposure to loss of $45.99 billion. The filing lists energy availability as a direct business risk, noting that access to energy requirements is something the company cannot control.</p>
        <p>Microsoft's most recent 10-Q reported $84.7 billion in property and equipment additions over the nine months ending March 2026, with the company explicitly flagging power availability and land availability as constraints on its ability to expand data center capacity. Alphabet spent $35.7 billion on capital expenditures in the first quarter of 2026 alone, describing its data centers as critical infrastructure dependent on energy and water. Amazon's AWS segment grew infrastructure capital expenditures to a pace of more than $54 billion annualized, with the company noting it is building or planning to build data centers in every major geography.</p>
        <p>NVIDIA, which manufactures the chips that power all of these data centers, reported $75.2 billion in Data Center revenue in its most recent quarter, up 92 percent from the same period a year earlier. Its 10-Q risk factors state directly: "The availability of data centers, energy, and capital to support the buildout of NVIDIA AI infrastructure by our customers and partners is crucial, and any shortage of these and other necessary resources could impact our future revenue and financial performance." It also acknowledges that "expanding energy capacity to meet demand is a complex, multi-year process involving significant regulatory, technical, and construction challenges."</p>
        <p>None of these filings mention the residents of Dowagiac. None of them disclose the acoustic footprint of their facilities, the water drawn from local aquifers for cooling, or the noise complaints filed by people who live next to the infrastructure. What they do disclose is that the expansion is accelerating, that energy is a binding constraint, and that the companies are aware the buildout is complex and contested at the regulatory level. The community-level cost is real enough to generate lawsuits. It is not real enough to appear in a risk factor.</p>
        <blockquote>These companies disclose billions in data center investment to their shareholders. They do not disclose the sound meter on the porch in Michigan.</blockquote>

        <h2>Lowell, Massachusetts: When a City Pushes Back</h2>
        <p>Dowagiac is not alone. In Lowell, Massachusetts, a data center was built in a residential neighborhood and residents have been fighting it ever since. In May 2026, a group of Lowell residents filed what legal observers described as a first-of-its-kind lawsuit against state environmental regulators and the data center's owner. Their argument: the Massachusetts Department of Environmental Protection approved the facility's air quality permit without conducting a cumulative impacts analysis or a review under the Massachusetts Environmental Policy Act. In other words, regulators approved the facility without fully accounting for what it would add to an area that was already dealing with existing pollution burdens.</p>
        <p>The city responded. In June 2026, Lowell's city council passed a one-year moratorium on the construction or expansion of data centers within city limits — one of the first municipalities in the country to take that step. The moratorium was not a permanent ban. It was a pause, designed to give the city time to update its zoning laws before more facilities could be approved under rules that were written before anyone anticipated this level of demand.</p>
        <p>The Yale Environmental Justice Law and Advocacy Clinic is involved in the appeal. That a law school clinic focused on environmental justice is now litigating data center permits is a signal of how these disputes are being categorized: not as routine land use disagreements, but as questions about who bears the environmental cost of infrastructure that benefits people elsewhere.</p>

        <h2>The Federal Policy Behind the Speed</h2>
        <p>Understanding why communities like Lowell and Dowagiac are being overwhelmed requires understanding what is driving the pace of construction. The answer is not simply corporate ambition, though that is part of it. It is also federal policy.</p>
        <p>In January 2025, the Trump administration announced Stargate — a $500 billion AI infrastructure initiative involving OpenAI, SoftBank, Oracle, and others. The headline number circulated widely. What circulated less was the distinction between what the federal government is actually providing and what the private sector is committing. The majority of the Stargate figure represents private investment pledges, not direct government grants. What the federal government is contributing is something arguably more powerful: regulatory acceleration. Permitting fast-tracks, energy access prioritization, and the removal of environmental review requirements that would otherwise slow construction.</p>
        <p>The major hyperscalers — Microsoft, Meta, Google, Amazon — are funding their own buildouts from their own capital. Microsoft committed $80 billion to data center construction in 2025. Meta committed $65 billion. These are corporate capital expenditure decisions driven by competition for AI market position. But federal policy is making it faster and easier to execute them, which means the gap between when a facility is approved and when a community can respond has narrowed significantly.</p>
        <p>That is the tension Lowell's moratorium is trying to address. Federal policy is accelerating the buildout. Local zoning law was written for a different era. The moratorium is a city trying to insert a pause between those two speeds — to create enough time to write rules that reflect what is actually being built in its neighborhoods.</p>
        <p>The financial structure compounds this. As the BIS documented, hyperscalers are not just spending their own cash. They are issuing bonds, creating off-balance sheet joint ventures, and using special purpose entities to hold data center assets and raise private debt. The capital flowing into this infrastructure is enormous, it is moving fast, and the communities where it lands are not parties to any of the financial arrangements that govern it.</p>

        <h2>The Hiring Problem That Predates the Algorithm</h2>
        <p>The second video is about something different but equally structural.</p>
        <p>Racial discrimination in hiring is not new. What is new is the scale and speed at which it can now operate. AI screening tools, resume parsers, and algorithmic ranking systems are increasingly the first filter between a candidate and a human reviewer. And those systems are trained on historical data, which means they can encode and replicate the biases of the past at a much faster rate than any individual hiring manager.</p>
        <p>A 2025 study from the University of Melbourne found serious risks of discrimination against minority groups as AI screening tools become more widely adopted in hiring. A separate paper published on SSRN found that candidates using the same large language model as the evaluator were 23 to 60 percent more likely to be shortlisted in simulated hiring pipelines than equally qualified applicants submitting human-written resumes. The system was, in effect, rewarding familiarity with itself.</p>
        <p>For a Black woman with 13 years of IT experience and a military background, the barriers are not just algorithmic. They are cultural, institutional, and deeply personal. But the algorithm does not help. It adds another layer of filtering that she has to get through before anyone even reads her name.</p>
        <p>The National Employment Law Project documented in 2024 that Black women workers are systematically concentrated in lower-paying occupations and locked out of higher-paying ones. That is not a pipeline problem. That is a structural one. And AI hiring tools, without careful design and auditing, risk automating that structure rather than disrupting it.</p>
        <blockquote>AI does not create discrimination from scratch. It inherits it, scales it, and makes it harder to see because it looks like a neutral process.</blockquote>
        <h2>The Same Expansion, Two Different Costs</h2>
        <p>What connects these two videos is not just AI. It is the question of who bears the cost of rapid technological expansion and who gets to benefit from it.</p>
        <p>The residents of Dowagiac did not ask for a data center next door. They are absorbing the noise, the energy demand, and the disruption so that somewhere else, a company can run its models faster. The expansion benefits the company and its clients. The cost lands on the neighborhood.</p>
        <p>The Black IT professional with 13 years of experience did not ask to be screened out by a system that was not built with her in mind. She built her qualifications over more than a decade, including military service. The AI economy is growing. The demand for IT talent is real. But the systems standing between her and the roles she is qualified for were not designed to see her clearly.</p>
        <p>These are not edge cases. They are patterns. And the pattern is that AI infrastructure tends to externalize its costs onto communities and individuals who already have less power to absorb them.</p>
        <DataCenterMap />
        <h2>The Jobs That Were Promised and the Jobs That Showed Up</h2>
        <p>One of the most consistent arguments made to communities like Dowagiac is that data centers bring jobs. Local officials are told to expect economic development. Tax incentives are approved. Expansion permits are granted. And then the community waits for the jobs that were promised.</p>
        <p>The reality, documented by Brookings, Good Jobs First, and independent economists, is that those jobs rarely materialize in the way communities expect — and when they do, they often do not go to local residents.</p>
        <p>Hyperscale Data Inc. operates its Dowagiac facility as a colocation center — it rents out computing space to remote clients who run their own workloads from wherever they happen to be. That business model matters enormously for local employment. The Brookings Institution's May 2026 study on data center employment drew a sharp distinction between hyperscale campuses (built by Amazon, Google, and Microsoft to run their own operations) and colocation facilities (built by landlords who lease space to outside tenants). Hyperscale campuses tend to generate meaningful local IT sector growth because they bring operational presence with them. Colocation facilities do not, because the tenants are remote. The company whose servers sit in a rack in Dowagiac has no reason to hire anyone in Dowagiac.</p>
        <p>The permanent jobs that do exist at these facilities require specialized skills, and those workers rarely come from the surrounding community. Good Jobs First documented that data center construction crews are largely itinerant — skilled tradespeople who follow the projects, not the geography. A Stream US Data Centers project in Genesee County, New York projected that roughly six in ten of its construction workers would be brought in from outside the 14-county region. In Columbus, Ohio, a Cologix facility tracked its construction employment and found the average worker stayed on site for about six weeks before moving on. The build ends. The workers leave. The community is left with the facility but not the workforce.</p>
        <p>The job quality picture is equally difficult to defend. Good Jobs First reviewed a developer application for a North Carolina data center and found that out of 69 total permanent positions, 25 were security and janitorial roles — not the tech jobs the industry tends to advertise. A former data center technician who spoke publicly about the work described making $15 an hour. In Wyoming, state data showed that more than a third of data center employees were classified as unskilled workers, earning roughly half what the skilled workers at the same facilities made. And the subsidy structure that enables all of this is remarkably permissive: nearly half of all state data center tax incentive programs — 16 out of 36 — do not require companies to create any jobs at all in exchange for the public money they receive.</p>
        <p>The subsidy math is particularly hard to defend once you look at the numbers. Virginia's data center tax exemption cost the state an estimated $1.6 billion in a single fiscal year. In New York, one facility negotiated $1.4 billion in public subsidies against a commitment of 125 jobs — a ratio that works out to roughly $11 million for every position promised. Economist Michael Hicks studied data center development across Texas and concluded that the headline job numbers are largely illusory: workers shift from one sector to another rather than new employment being created, leaving no meaningful net gain for the regional economy.</p>
        <p>Dr. Khalil Shahyd of the Natural Resources Defense Council put it plainly at the NWF's 2026 roundtable: data centers typically create 20 to 25 middle-class positions, which then support low-wage service workers. "The jobs that data center companies are creating are not quality jobs. They are not living wage jobs. And that is not economic development."</p>
        <blockquote>The community absorbs the noise, the energy strain, the infrastructure pressure, and the land loss. The jobs that do exist go to specialists who were already working in the industry elsewhere.</blockquote>
        <h2>What This Means for How We Think About AI</h2>
        <p>I am not arguing that AI is inherently destructive. I use it. I write about it. I think about it constantly as someone trying to build a career at the intersection of finance and technology.</p>
        <p>But I do think we have a habit of evaluating AI by its best outputs and ignoring its worst externalities. We celebrate the productivity gains and look away from the porch in Michigan. We talk about AI democratizing opportunity and do not reckon with the woman on camera who has 13 years of experience and cannot get through the door.</p>
        <p>The Bloomberg analysis from December 2024 found that corporate America hired more Black workers in 2020 and 2021 and then largely stopped. The momentum did not hold. If AI hiring tools are now doing the screening, and those tools were trained on data from before the brief window of increased diversity hiring, then the technology may be locking in a regression rather than sustaining progress.</p>
        <p>That is worth taking seriously. Not because AI is the villain of the story, but because the story is more complicated than the press releases suggest.</p>
        <p>Environmental degradation and job discrimination did not start with AI. But AI is scaling them. And scale changes the nature of a problem.</p>
        <blockquote>Sometimes the most important question is not what a technology can do. It is what it is doing to the people who did not choose to be part of the experiment.</blockquote>
        <h2>Sources and Further Reading</h2>
        <ul>
          <li><a href="https://www.tiktok.com/@ayathetigress/video/7650601803972627726" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">@ayathetigress, TikTok — Dowagiac data center noise video (Hyperscale Data Inc.)</a></li>
          <li><a href="https://www.tiktok.com/@iiamkee21/video/7650474787621326094" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">@iiamkee21, TikTok — "Racism is keeping me out of higher paying jobs"</a></li>
          <li><a href="https://pursuit.unimelb.edu.au/articles/discrimination-by-recruitment-algorithms-is-a-real-problem" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">University of Melbourne, "Discrimination by recruitment algorithms is a real problem" (2025)</a></li>
          <li><a href="https://www.nelp.org/insights-research/occupational-segregation-of-black-women-workers-in-the-u-s/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">National Employment Law Project, "Occupational Segregation of Black Women Workers in the U.S." (2024)</a></li>
          <li><a href="https://www.bloomberg.com/graphics/2024-anti-dei-corporate-america-stalls-black-workers-gains/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Bloomberg, "Corporate America Hired More Black Workers. Then It Stopped." (December 2024)</a></li>
          <li><a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4682602" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Xu, Li & Jiang, "AI Self-preferencing in Algorithmic Hiring" (SSRN)</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/1326801/000162828026028526/meta-20260331.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Meta Platforms, Inc. — Form 10-Q, Q1 2026 (SEC EDGAR)</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/789019/000119312526191507/msft-20260331.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Microsoft Corporation — Form 10-Q, Q3 FY2026 (SEC EDGAR)</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/1652044/000165204426000048/goog-20260331.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Alphabet Inc. — Form 10-Q, Q1 2026 (SEC EDGAR)</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/1018724/000101872426000014/amzn-20260331.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Amazon.com, Inc. — Form 10-Q, Q1 2026 (SEC EDGAR)</a></li>
          <li><a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000052/nvda-20260426.htm" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">NVIDIA Corporation — Form 10-Q, Q1 FY2027 (SEC EDGAR)</a></li>
          <li><a href="https://goodjobsfirst.org/will-data-center-job-creation-live-up-to-hype-i-have-some-concerns/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Good Jobs First, "Will data center job creation live up to hype?" (March 2026)</a></li>
          <li><a href="https://www.brookings.edu/articles/new-evidence-on-data-center-employment-effects/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Brookings Institution, "New evidence on data center employment effects" (May 2026)</a></li>
          <li><a href="https://www.brookings.edu/articles/local-implications-data-centers-rural-communities-us/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Brookings Institution, "The local implications of data centers for rural communities in the US" (March 2026)</a></li>
        </ul>
      </>
    )
  },

  'warsh-fed-chair': {
    slug: 'warsh-fed-chair',
    title: 'The New Fed Chair Wants Rates Low. His Own Standard Says Otherwise.',
    seoTitle: "The New Fed Chair’s Case for Low Rates",
    tag: "De's Financial Takes",
    date: 'June 16, 2026',
    description: 'Kevin Warsh replaced Jerome Powell as Fed Chair on May 22, 2026. He wants lower rates. But his own definition of price stability might keep them high longer than anyone expects.',
    seoKeywords: ['Kevin Warsh Fed Chair', 'Jerome Powell replacement', 'Federal Reserve 2026', 'interest rates 2026', 'Fed inflation policy', 'Kevin Warsh price stability', 'Fed independence Trump', 'mortgage rates 2026', 'Fed balance sheet', 'rate cuts 2026'],
    seoDescription: 'Kevin Warsh replaced Jerome Powell as Federal Reserve Chair on May 22, 2026. His 18-word definition of price stability may keep interest rates elevated longer than expected — and what that means for mortgages, loans, and the economy.',
    content: (
      <>
        <p>On May 22, 2026, Kevin Warsh was sworn in as the 17th Chair of the Federal Reserve at the White House, with Supreme Court Justice Clarence Thomas administering the oath. Jerome Powell, who had held the position since 2018, was out. The era of the Fed that navigated a pandemic, a 40-year inflation high, and the fastest rate-hiking cycle in modern history was officially over.</p>
        <p>The official story is simple: Donald Trump wanted lower interest rates, Powell would not deliver them fast enough, and so Trump replaced him with someone he trusted to move in that direction. Kevin Warsh — former Fed governor, financier, attorney, and son-in-law to the Estée Lauder family — was confirmed by the Senate 54 to 45 in April 2026 and took the chair six weeks later.</p>
        <p>But the actual story is more complicated. And if you are someone trying to buy a home, carry a credit card balance, or plan a career in finance, the complication matters.</p>
        <h2>Who Is Kevin Warsh?</h2>
        <p>Warsh is not a stranger to the Fed. He served as a Fed governor from 2006 to 2011, appointed by George W. Bush. He was in the room during the 2008 financial crisis, and during that period he was known as a rate hawk — someone who prioritized fighting inflation over stimulating growth. He was skeptical of the Fed's quantitative easing programs and was an early critic of the balance sheet expansion that followed the crisis.</p>
        <p>After leaving the Fed, he spent years at the Hoover Institution and in private finance. He became a vocal critic of what he called the Fed's overreach — its communication style, its balance sheet size, and what he saw as its drift into areas beyond its core mandate. When Trump nominated him in January 2026, the financial press described him as someone who would reshape the institution from the inside.</p>
        <p>Trump's stated reason for wanting Warsh was straightforward: he believed Powell was too slow to cut rates. The economy was slowing, tariffs were adding inflationary pressure, and Trump wanted cheaper borrowing costs. Warsh, he believed, would deliver.</p>
        <h2>The 18 Words That Change Everything</h2>
        <p>Here is where the story gets interesting. During his Senate Banking Committee confirmation testimony in April 2026, Warsh was asked to define price stability. His answer was 18 words long: <em>"I believe that price stability should be a change in prices such that no one's talking about it."</em></p>
        <p>Read that again. Not 2% inflation. Not a specific target. Price stability, in Warsh's framework, is achieved when the public has stopped paying attention to prices altogether. That is a perception-based standard, not a numerical one.</p>
        <p>As of June 2026, inflation is running at 3.8% — a three-year high, up from 3.3% in March. People are very much still talking about prices. Under Warsh's own definition, the Fed's work is not done. And if the work is not done, rates do not come down.</p>
        <blockquote>The man Trump picked to lower rates has defined price stability in a way that could justify keeping them high longer than Powell ever did.</blockquote>
        <h2>The Balance Sheet Problem</h2>
        <p>Warsh also wants to shrink the Fed's balance sheet, which currently sits at $6.7 trillion. The Fed has been running quantitative tightening — selling off assets it accumulated during the pandemic — but Warsh wants to accelerate that process. A smaller balance sheet means less money in the financial system, which is another form of tightening, even if the policy rate itself stays flat or falls slightly.</p>
        <p>His argument is that deregulation and federal spending cuts will bring inflation down on their own, creating space for rate reductions. That is a theory. It depends on Congress, on trade policy, and on an economy that is currently absorbing tariff shocks and a slowing labor market simultaneously.</p>
        <h2>What the Political Pressure Actually Does</h2>
        <p>The Equitable Growth Institute published an analysis in May 2026 that is worth reading carefully. Their research found that political pressure on the Federal Reserve from the president has been shown empirically to increase inflation with no positive impact on economic growth. The mechanism is straightforward: when markets believe the Fed is operating under political influence rather than independent judgment, they price in higher inflation expectations. Those expectations become self-fulfilling.</p>
        <p>Elizabeth Warren called Warsh Trump's "sock puppet" during the confirmation hearings. That framing is partisan, but the underlying concern is not. The Fed's credibility as an independent institution is itself an inflation-fighting tool. If markets stop believing the Fed will act against inflation when it needs to, inflation becomes harder to control regardless of what the policy rate actually is.</p>
        <h2>What This Means If You Are Not a Hedge Fund Manager</h2>
        <p>If Warsh holds rates high to restore what he calls price stability — meaning inflation so low that no one is discussing it — then mortgages stay expensive, car loans stay expensive, and credit card rates stay elevated. The 30-year fixed mortgage rate has been above 6.5% for most of the past two years. That is not a number that changes quickly even when the Fed does cut, because long-term rates respond to inflation expectations, not just the overnight rate.</p>
        <p>If Warsh cuts prematurely because of political pressure, and inflation reaccelerates, the Fed will have to raise rates again — harder and faster than if it had waited. That is the scenario that historically does the most damage to working-class and middle-class households, who carry the most variable-rate debt and have the least cushion to absorb a second shock.</p>
        <p>For anyone entering the workforce or the housing market in 2026, the Warsh era is not a clean story of lower rates ahead. It is a story about a man whose stated philosophy and his political patron's demands are in direct tension — and the resolution of that tension will play out in the cost of every loan, every lease, and every credit card statement for the next several years.</p>
        <blockquote>The Fed chair who was supposed to bring rates down may have just set a standard that keeps them elevated longer than the chair he replaced.</blockquote>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://247wallst.com/investing/2026/05/31/18-words-from-fed-chair-kevin-warsh-that-could-keep-interest-rates-higher-for-years/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">247 Wall St., "18 Words From Fed Chair Kevin Warsh That Could Keep Interest Rates Higher for Years" (May 31, 2026)</a></li>
          <li><a href="https://equitablegrowth.org/what-is-the-relationship-between-inflation-interest-rates-and-economic-growth-and-what-does-it-mean-for-the-new-federal-reserve-chair/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Washington Center for Equitable Growth, "What is the relationship between inflation, interest rates, and economic growth, and what does it mean for the new Federal Reserve chair?" (May 18, 2026)</a></li>
          <li><a href="https://www.cbsnews.com/news/kevin-warsh-sworn-in-federal-reserve-chair/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">CBS News, "Kevin Warsh sworn in as new Fed chair at White House" (May 22, 2026)</a></li>
          <li><a href="https://thehill.com/business/5310069-5-big-obstacles-kevin-warsh-faces-as-federal-reserve-chair/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">The Hill, "5 big obstacles Kevin Warsh faces as Federal Reserve chair" (May 21, 2026)</a></li>
        </ul>
      </>
    )
  },

  'safety-nets-middle-class': {
    slug: 'safety-nets-middle-class',
    title: 'I Argued With My Professor About Safety Nets Two Years Ago. The Data Proved Me Right.',
    seoTitle: "What Data Says About Safety Nets and the Middle Class",
    tag: "De's Financial Takes",
    date: 'June 16, 2026',
    description: 'Two years ago I argued in my microeconomics class that safety nets for working-class families are an extreme necessity. My professor pushed back. Here is what the data says now.',
    seoKeywords: ['shrinking middle class 2024', 'safety nets working class', 'NYC cost of living 2026', 'commercial rent NYC small business', 'cost of living domino effect', 'housing cost burden renters', 'middle class income share', 'Pew Research middle class', 'affordable housing shortage', 'Brooklyn cost of living'],
    seoDescription: 'The American middle class has shrunk from 61% to 51% of the population since 1971. Commercial rents, housing costs, and the cost-of-living domino effect explain why safety nets are an economic necessity — not a political preference.',
    content: (
      <>
        <p>Two years ago I was sitting in my microeconomics class making an argument that did not go over well. I said that safety nets for low-income and working-class families are not a luxury or a political preference — they are a structural necessity, because the middle class is shrinking and the cost pressures driving that shrinkage are not random. They are the predictable result of how costs cascade through a congested, high-rent economy.</p>
        <p>My professor pushed back. The standard economic response: markets correct, wages adjust, the system is more resilient than you think. I was not convinced then. I am less convinced now.</p>
        <h2>The Numbers on the Middle Class</h2>
        <p>In 1971, 61% of Americans lived in middle-class households. By 2023, that share had fallen to 51%, according to Pew Research Center's analysis of government data. That is a ten-percentage-point decline over five decades, and the direction has not reversed.</p>
        <p>The income picture is more revealing than the headcount. The middle class's share of total U.S. household income fell from 62% in 1970 to 43% in 2022. Upper-income households, meanwhile, went from holding 29% of aggregate income to 48% over the same period. The middle class did not just shrink in population — it lost its proportional claim on the economy's output.</p>
        <p>What is often left out of this conversation is the lower-income share. The percentage of Americans in lower-income households grew from 27% in 1971 to 30% in 2023. The people who were supposed to move up into the middle class are instead staying put or moving down. And the people already in the middle class are increasingly vulnerable to falling into the lower tier.</p>
        <blockquote>The middle class is not just smaller. It is holding a smaller share of a larger economy, and the gap between what it earns and what it costs to live is widening.</blockquote>
        <h2>The Domino Effect I Was Describing</h2>
        <p>Here is the argument I was making in that classroom, and it was not abstract. It starts with commercial rent.</p>
        <p>New York State has no law limiting how much a landlord can raise commercial rent. None. Landlords and tenants negotiate freely, which means that in a market like New York City — where demand for retail and office space is intense and supply is constrained — commercial rents can and do increase dramatically at lease renewal. In mid-2023, 55% of commercial tenants reported facing rent increases. The NYC Small Business Rent Stabilization Act, which would cap those increases, was introduced in the State Senate in 2025 and is still pending.</p>
        <p>When a small business owner's rent goes up by 30% at renewal, that cost does not disappear. It gets passed to the customer. The coffee shop charges more for a latte. The dry cleaner raises its prices. The bodega adjusts its margins. The restaurant adds a service fee. Every business in the supply chain that is absorbing higher costs — sourcing, shipping, labor, insurance, utilities — does the same calculation and arrives at the same answer: raise prices or close.</p>
        <p>In a city where the cost of living is already 79% higher than the national average, and where housing alone is 230% more expensive than the national average, those price increases land on households that have almost no margin left. A family of four in New York City faces estimated monthly costs of over $6,200 before rent is even counted, according to Numbeo's June 2026 data. The United Way of New York City's True Cost of Living measure — which accounts for housing, food, healthcare, childcare, transportation, taxes, clothing, and other basics — documents what it actually costs to meet a family's needs in this city. The number is not comfortable.</p>
        <h2>The Rent Burden Reality</h2>
        <p>The housing data makes the domino effect concrete. In 2019, nearly half of all renter households in the United States were cost-burdened, meaning they were spending more than 30% of their income on housing. That was before the pandemic-era rent surge. By 2023, the number of cost-burdened renter households had hit a record high, according to Harvard's Joint Center for Housing Studies.</p>
        <p>The National Low Income Housing Coalition's 2026 Gap Report found a shortage of more than 7.2 million rental homes that are affordable and available to extremely low-income renters. That shortage does not resolve itself through market forces when the economics of building affordable housing in high-cost cities do not pencil out for developers. The gap persists and widens.</p>
        <p>What is striking is that the cost burden is no longer limited to the lowest earners. Renters making between $45,000 and $74,999 per year — a range that covers a significant portion of working-class and lower-middle-class households — saw their cost burden rate grow by four percentage points between 2022 and 2024. Forty-one percent of households in that income range were cost-burdened. That is not a poverty story. That is a structural story about what happens when housing costs outpace income growth across the income distribution.</p>
        <h2>Why Safety Nets Are Not a Charity Argument</h2>
        <p>The argument I was making in that microeconomics class was not that safety nets are a moral good, though I believe they are. It was that they are economically rational given the structure of the cost cascade I just described.</p>
        <p>When a working-class family in Brooklyn is spending 45% of its income on rent, 15% on transportation, and the rest on food, utilities, and childcare, there is no margin for a medical bill, a car repair, or a job loss. Without a safety net, a single shock — one that a middle-class family with savings could absorb — becomes a spiral. The family falls behind on rent. The kids miss school. The parent takes a second job that conflicts with the first. The household's economic stability collapses not because of bad decisions but because the system left no room for error.</p>
        <p>The counterargument — that markets will correct, that wages will rise to meet costs — assumes a labor market that responds faster than the cost increases accumulate. In New York City, the minimum wage reached $16 per hour in 2024. The United Way's True Cost of Living for a single adult in NYC requires significantly more than that to cover basic needs. The wage adjustment has not kept pace with the cost structure.</p>
        <p>Immigrants, who make up about 14% of the U.S. population, face this pressure disproportionately. Pew's data shows that 36% of immigrants live in lower-income households, compared to 29% of the U.S. born. In a city like New York, where immigrant labor powers entire industries — food service, construction, healthcare, domestic work — the absence of adequate safety nets does not just harm those families. It destabilizes the labor supply that the rest of the economy depends on.</p>
        <blockquote>A safety net is not a subsidy for failure. It is the infrastructure that keeps a cost-pressured economy from cannibalizing its own workforce.</blockquote>
        <h2>What I Would Tell That Professor Now</h2>
        <p>The markets-correct argument assumes that the people absorbing the cost increases have the time and resources to wait for the correction. Most of them do not. The correction, when it comes, often arrives after the household has already been displaced, the business has already closed, or the child has already fallen behind in school.</p>
        <p>The middle class is shrinking not because people are making worse decisions than they did in 1971. It is shrinking because the cost structure of living in a productive, congested economy has outrun the income growth available to the people who do the work that makes that economy function. Safety nets are what you build when you acknowledge that gap honestly and decide to do something about it instead of waiting for a correction that arrives too late for the people who needed it most.</p>
        <p>I still think I was right in that classroom. The data has not given me a reason to change my mind.</p>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://www.pewresearch.org/race-and-ethnicity/2024/05/31/the-state-of-the-american-middle-class/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Pew Research Center, "The State of the American Middle Class" (May 2024)</a></li>
          <li><a href="https://nlihc.org/gap" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">National Low Income Housing Coalition, "The Gap: A Shortage of Affordable Homes" (2026)</a></li>
          <li><a href="https://www.jchs.harvard.edu/blog/renters-affordability-challenges-worsened-last-year" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Harvard Joint Center for Housing Studies, "Renters' Affordability Challenges Worsened Last Year" (December 2024)</a></li>
          <li><a href="https://unitedwaynyc.org/true-cost-of-living/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">United Way of New York City, "True Cost of Living" (2024)</a></li>
          <li><a href="https://www.numbeo.com/cost-of-living/in/New-York" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">Numbeo, "Cost of Living in New York, New York" (June 2026)</a></li>
          <li><a href="https://www.rentcafe.com/cost-of-living-calculator/us/ny/new-york-city/" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">RentCafe, "Cost of Living in New York City, NY" (2026)</a></li>
          <li><a href="https://www.nysenate.gov/legislation/bills/2025/S8319" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80">New York State Senate Bill S8319, "Small Business Rent Stabilization Act" (2025)</a></li>
        </ul>
      </>
    )
  },
  "from-fashion-to-finance": {
    slug: "from-fashion-to-finance",
    tag: "De's Financial Takes",
    title: "What Learning Finance Has Actually Taught Me So Far",
    seoTitle: "From a New York Fashion Event to a Career in Finance",
    date: "December 2025",
    description: "My path into finance didn't start with stock charts or investment textbooks. It started at a fashion event in New York City — and a realization that changed everything.",
    seoKeywords: ["finance career path", "fashion to finance", "JPMorgan internship", "EY international transaction services", "Brooklyn College finance", "finance major journey", "global markets career", "finance and fashion", "Prabal Gurung", "investment banking path"],
    seoDescription: "How a fashion event in New York City led to a finance career — from a Prabal Gurung store opening to JPMorgan Private Bank, EY International Transaction Services, and Brooklyn College. A personal story about finding your place in global markets.",
    content: (
      <>
        <p>My path into finance didn't start with stock charts or investment textbooks.</p>
        <p>It started at a fashion event in New York City.</p>
        <p>I had originally planned to study fashion design. I loved the creativity, the storytelling, and the culture around fashion. At the time, I imagined my future somewhere inside that industry — designing, producing, or contributing to the world of fashion.</p>
        <p>But everything shifted the night I attended the grand opening of Prabal Gurung's flagship store in New York.</p>
        <p>It was my first real exposure to the professional fashion world. The room was full of designers, stylists, brand executives, investors, and industry insiders. I remember listening to conversations about collections, brand growth, and the business side of fashion.</p>
        <p>And that's when something clicked.</p>
        <h2>The Realization: Fashion Is Also Finance</h2>
        <p>Before that event, I had misunderstood what it meant to study fashion.</p>
        <p>I thought the industry revolved mostly around creativity and design. But after speaking with seasoned professionals that night, I realized something important: fashion is one of the largest global industries in the world, and it runs on capital.</p>
        <ul>
          <li>Launching collections requires funding.</li>
          <li>Producing garments requires supply chains.</li>
          <li>Retail expansion requires investment.</li>
          <li>Global brands rely on complex financial planning.</li>
        </ul>
        <p>Behind every runway show is an enormous financial system.</p>
        <p>And something else stood out to me. Many of the professionals who loved fashion the most — the ones attending events, supporting brands, and engaging deeply with the industry — were actually finance professionals. They were investors, analysts, and executives whose work helped fund and sustain the industry.</p>
        <p>That realization changed how I saw my own future.</p>
        <h2>COVID-19 and a Turning Point</h2>
        <p>Not long after that event, the world changed.</p>
        <p>The COVID-19 pandemic disrupted nearly every industry, including fashion. Global supply chains froze, retail stores closed, and businesses everywhere were forced to rethink how they operated.</p>
        <p>For me, that moment became an opportunity to rethink my own direction.</p>
        <p>Instead of pursuing fashion design directly, I began exploring the financial systems that power industries like fashion — how companies raise capital, how markets allocate resources, how businesses expand globally. Finance suddenly felt like the framework connecting everything I was curious about.</p>
        <h2>My First Step Into Finance</h2>
        <p>By 2021, I secured my first internship at JPMorgan Private Bank in Dallas as an Investment, Wealth, and Asset Management intern.</p>
        <p>It was my first real experience inside the financial world. Private banking introduced me to how wealth is managed, how portfolios are constructed, and how financial institutions advise clients on long-term strategies. I began to see finance not just as theory, but as a system that shapes real decisions and real outcomes.</p>
        <h2>Expanding My Perspective</h2>
        <p>A couple of years later, I transferred to Brooklyn College to formally study finance.</p>
        <p>By the summer of 2023, I landed another major opportunity — an internship with EY in International Transaction Services. That experience broadened my understanding even further. Instead of focusing on individual portfolios, I began learning about global markets, multinational corporations, cross-border transactions, and the strategic financial decisions made by large organizations. It showed me how interconnected the global economy really is.</p>
        <h2>Finding My Place in Finance</h2>
        <p>Since that first fashion event, my journey through finance has been about discovering where my curiosity fits inside this enormous field.</p>
        <p>Finance touches everything: global trade, technology, insurance markets, capital allocation, economic development. And the more I learn, the more I realize that finance is not just about money.</p>
        <p>It's about understanding the systems that move the world forward.</p>
      </>
    )
  },
  "r-for-finance": {
    slug: "r-for-finance",
    tag: "De's Financial Takes",
    title: "Learning R for Finance Without Crying",
    date: "December 2025",
    description: "Bootstrapping, yield curves, Nelson\u2013Siegel models \u2014 and a career crisis I didn't see coming. What an R class taught me about data, finance, and where I actually want to go.",
    seoKeywords: ["learning R for finance", "R programming finance student", "quantitative finance career", "data analysis finance major", "R studio finance", "finance and data science", "AI fellowship finance", "Beats by Dre data analyst", "PwC data analysis", "finance vs data science career"],
    seoDescription: "I signed up for an R class expecting to hate it. Instead it changed how I thought about data, finance, and my own career. A finance student's honest account of learning R \u2014 the confusion, the breakthroughs, and the unexpected identity crisis that followed.",
    content: (
      <>
        <p>I signed up for my financial econometrics class expecting to survive it.</p>
        <p>Not enjoy it. Not find it interesting. Just get through it.</p>
        <p>R had a reputation. People in my program talked about it the way you talk about a difficult professor \u2014 with a mix of respect and dread. The syntax was unfamiliar. The error messages were cryptic. And the learning curve felt steep, especially for someone who had spent most of their finance education thinking in spreadsheets.</p>
        <p>But I needed the credit. So I sat down, opened RStudio, and started.</p>

        <h2>The First Few Weeks</h2>
        <p>The early weeks were humbling.</p>
        <p>R doesn't work the way Excel does. There's no clicking around to find what you need. You have to tell the program exactly what you want, in the right syntax, in the right order. One misplaced bracket or misspelled variable name and nothing runs.</p>
        <p>I spent a lot of time staring at error messages I didn't understand. I spent even more time on Stack Overflow trying to figure out what those messages meant.</p>
        <p>But slowly, things started to make sense.</p>
        <p>The logic of the language began to feel less foreign. I started recognizing patterns in how functions worked. I got faster at reading error messages and diagnosing what went wrong.</p>

        <h2>What We Actually Built</h2>
        <p>The class covered a lot of ground. We worked with real financial data \u2014 pulling interest rate series, running regressions, and building models that connected theory to actual market behavior.</p>
        <p>Some of the most interesting work involved yield curve modeling. We used bootstrapping techniques to extract zero-coupon rates from bond prices, then applied the Nelson\u2013Siegel model to fit and interpret the shape of the yield curve. These aren't abstract exercises \u2014 central banks, fixed income desks, and risk managers use these exact frameworks to understand where interest rates are and where they might be going.</p>
        <p>Working through those models in R made them feel real in a way that reading about them in a textbook never did.</p>

        <h2>What Finally Made R Click For Me</h2>
        <p>The turning point wasn't a single assignment. It was the moment I stopped thinking of R as a tool I was being forced to use and started thinking of it as a language I was learning to speak.</p>
        <p>Once that shift happened, everything felt different. I started experimenting beyond what was required. I'd finish an assignment and then try to extend it \u2014 visualizing the output differently, testing what happened when I changed the parameters, asking questions the assignment hadn't asked.</p>
        <p>That curiosity was new for me in a technical context. And it mattered.</p>

        <h2>The Unexpected Career Crisis</h2>
        <p>What surprised me most wasn't learning R itself \u2014 it was discovering how much I enjoyed working with data.</p>
        <p>Before this class, I viewed data as something necessary. After this class, I started viewing it as something interesting.</p>
        <p>I genuinely enjoyed digging through datasets, identifying patterns, testing assumptions, and trying to understand what the numbers were actually saying. For the first time, I wasn't just looking for the right answer \u2014 I was interested in the process of finding it.</p>
        <p>That realization followed me beyond the classroom.</p>
        <p>As I moved into experiences with PwC and later worked on consumer insights and qualitative data analysis projects with Beats by Dre, I found myself gravitating toward the analytical side of the work. I enjoyed taking large amounts of information and turning them into stories, recommendations, and decisions.</p>
        <p>Looking back, this class played a major role in why I became interested in AI fellowships, data analyst roles, and opportunities that sat at the intersection of technology, business, and decision-making.</p>
        <p>But there was a catch.</p>
        <p>The more I enjoyed data, the more I started feeling like I was drifting away from finance. And honestly, that was uncomfortable.</p>
        <p>I had worked hard to get into finance. I transferred schools, landed internships, and spent years trying to find my place in the industry. Suddenly, I was becoming more excited about datasets, coding, and AI than I was about some of the traditional finance roles I saw around me.</p>
        <p>For a while, I started looking into quantitative finance roles. From the outside, they seemed like the perfect combination of finance, mathematics, and technology. I thought maybe quant could be the answer.</p>
        <p>But the deeper I researched the field, the more I realized how specialized it was. Many quant roles are designed for students coming from mathematics, computer science, physics, statistics, or engineering backgrounds. As a finance student at a public university, it often felt like I was standing outside a room that everyone else had been preparing to enter for years.</p>
        <p>People would tell me that I should pursue a master's degree if I wanted to be competitive.</p>
        <p>At the same time, I was beginning to realize something important: the portfolio management and investment roles that many of my professors loved weren't necessarily the roles that excited me most.</p>
        <p>What interested me was understanding systems. How markets work. How businesses make decisions. How technology changes industries. How data influences outcomes. How people interact with the systems around them.</p>
        <p>Eventually, I realized that learning R hadn't pushed me away from finance at all. It had expanded my understanding of what a finance career could be.</p>
        <p>Instead of choosing between finance and technology, I started looking for ways to combine them.</p>

        <h2>Why You Should Stick With It</h2>
        <p>If you're a finance student who just started learning R and you're currently in the "this is impossible" phase \u2014 I understand. That phase is real.</p>
        <p>But here's what I'd tell you: the discomfort is part of the process. R is hard at first because it requires a different kind of thinking. You're not just entering data \u2014 you're writing instructions for a machine to follow. That's a skill, and like any skill, it gets easier with repetition.</p>
        <p>More importantly, the ability to work with data is becoming one of the most valuable things a finance professional can bring to any role. Whether you end up in investment banking, corporate finance, risk management, or somewhere at the intersection of finance and technology \u2014 knowing how to analyze data programmatically will set you apart.</p>
        <p>Stick with it. The payoff is real.</p>

        <h2>Where I Am Now</h2>
        <p>I'm not a computer science student. I'm not a mathematician. I'm a finance student who became fascinated by data, AI, and the systems that drive decisions.</p>
        <p>And surprisingly, it all started with an R class that I originally thought I was going to hate.</p>
        <p>That's still the journey I'm on today \u2014 figuring out how to combine the financial thinking I've spent years building with the analytical tools that keep pulling my attention forward.</p>
      </>
    )
  },
  "war-risk-insurance-lloyds": {
    slug: "war-risk-insurance-lloyds",
    tag: "De's Financial Takes",
    title: "How War-Risk Insurance Actually Works (Inside the Lloyd's Market)",
    seoTitle: "How War-Risk Insurance Works at Lloyd’s",
    date: "March 2026",
    description: "Why ships need war-risk insurance, why premiums spike during conflict, and how Lloyd's of London became the center of global maritime risk.",
    seoKeywords: ["war risk insurance explained", "Lloyd's of London how it works", "marine insurance war exclusion", "shipping insurance geopolitics", "Aon marine insurance", "war risk premium spike", "maritime insurance syndicates", "government shipping insurance", "global trade insurance", "insurance broking explained"],
    seoDescription: "None of the ships that carry global trade move without insurance. War-risk insurance is the layer that covers what standard policies won't — and when it disappears, trade stops. A breakdown of how Lloyd's of London, brokers like Aon, and governments hold the system together.",
    content: (
      <>
        <p>If you zoom out and look at global trade, the ocean looks like a massive highway system. Oil tankers moving through the Persian Gulf. Container ships crossing the Pacific. Bulk carriers hauling grain across the Atlantic.</p>
        <p>But none of those ships move without insurance.</p>
        <p>Ports require it. Lenders require it. Shipping companies require it.</p>
        <p>And one of the most important forms of coverage is war-risk insurance.</p>

        <h2>The Basic Idea Behind Marine Insurance</h2>
        <p>Marine insurance protects ships and cargo from the many things that can go wrong at sea.</p>
        <ul>
          <li>Storms can sink vessels.</li>
          <li>Accidents can destroy cargo.</li>
          <li>Piracy can hijack ships.</li>
        </ul>
        <p>Most of these risks fall under standard marine insurance policies. But war is different.</p>
        <p>War introduces risks that are harder to model and potentially catastrophic: missile strikes, naval blockades, state seizure of cargo, mines in shipping lanes. Because these risks are so unpredictable, they're usually carved out of standard policies and handled separately through war-risk insurance.</p>

        <h2>Where Lloyd's of London Fits In</h2>
        <p>Lloyd's isn't actually a single insurance company. It's more like a marketplace where specialized insurance syndicates pool capital to insure unusual risks.</p>
        <p>Historically, marine insurance has been one of Lloyd's core businesses. The system works like this:</p>
        <ul>
          <li>A shipping company goes to a broker (firms like Aon or Marsh).</li>
          <li>The broker structures a policy.</li>
          <li>The risk is then spread across multiple underwriters in the Lloyd's market.</li>
        </ul>
        <p>Each syndicate takes a portion of the risk. This is how extremely large exposures — like insuring a massive oil tanker — can be covered without a single insurer bearing the entire loss.</p>

        <h2>Why War-Risk Premiums Suddenly Spike</h2>
        <p>War-risk insurance prices are not stable. They change quickly when geopolitical tensions rise.</p>
        <p>If a region becomes dangerous for shipping, insurers may charge dramatically higher premiums for ships entering that zone. Sometimes premiums increase ten-fold within weeks. In extreme cases, insurers may even refuse coverage altogether.</p>
        <p>And here's the catch: ships cannot legally operate without insurance. That means the moment coverage disappears, global trade can grind to a halt.</p>

        <h2>Why Governments Sometimes Step In</h2>
        <p>When private insurers withdraw coverage, governments occasionally step in to stabilize the system. Historically this has happened during major wars, large terrorist attacks, and extreme geopolitical crises.</p>
        <p>Governments might provide guarantees, subsidies, or temporary insurance programs to keep ships moving through critical trade routes. The logic is simple: if shipping stops, supply chains break. If supply chains break, economies suffer. In those moments, maintaining trade becomes a national priority.</p>

        <h2>The Role of Brokers Like Aon</h2>
        <p>Many people assume insurers control everything in this system. But brokers are actually the architects of the entire structure.</p>
        <p>Companies like Aon help shipping firms design coverage that might include traditional marine insurance, war-risk insurance, reinsurance layers, and government-backed guarantees. In other words, brokers coordinate the flow of risk between multiple financial actors. Even if governments enter the market, brokers would likely remain central to structuring these deals.</p>

        <h2>A Market Built on Uncertainty</h2>
        <p>Marine insurance sits at a fascinating intersection of finance, geopolitics, and global trade. The ships move physical goods. The insurance market moves financial risk. And when geopolitical tensions rise, the entire system becomes a delicate balancing act between private capital and government intervention.</p>
        <p>For centuries, Lloyd's of London has been the center of that balancing act. But as the world becomes more politically complex, the structure of risk markets may evolve. And watching that evolution tells us a lot about how the global economy really works.</p>
      </>
    )
  },
  "what-finance-taught-me": {
    slug: "what-finance-taught-me",
    tag: "De's Financial Takes",
    title: "What Learning Finance Has Actually Taught Me So Far",
    date: "December 2025",
    description: "I thought finance was mostly about money. The deeper I go, the more I realize it's really about understanding how people make decisions under uncertainty.",
    seoKeywords: ["what finance teaches you", "finance major lessons", "risk management fundamentals", "markets and human behavior", "data driven finance", "finance way of thinking", "studying finance insights", "finance student perspective", "probabilistic thinking", "finance beyond money"],
    seoDescription: "Finance isn't just about stock prices and investment strategies. A finance student's honest reflection on what the field actually teaches — risk, human behavior, data, uncertainty, and a way of thinking that applies far beyond markets.",
    content: (
      <>
        <p>When I first chose to study finance, I thought it would mostly be about money.</p>
        <p>Stock prices. Investment strategies. Corporate earnings.</p>
        <p>And yes, those things are part of it.</p>
        <p>But the deeper I go into finance, the more I realize that the field is really about something much broader: understanding how people make decisions under uncertainty.</p>

        <h2>Finance Is Really About Risk</h2>
        <p>One of the first big lessons in finance is that everything revolves around risk.</p>
        <p>Every investment decision asks the same fundamental question: what could go wrong?</p>
        <ul>
          <li>Investors analyze risk.</li>
          <li>Companies manage risk.</li>
          <li>Insurers price risk.</li>
        </ul>
        <p>Even concepts like diversification or portfolio allocation are essentially ways of answering one problem: how do you protect yourself when the future is uncertain?</p>

        <h2>Markets Reflect Human Behavior</h2>
        <p>Financial markets often appear mathematical. There are equations, models, and quantitative frameworks. But beneath all of that, markets are deeply human systems.</p>
        <p>People react to fear, excitement, news headlines, and political events. Two investors can look at the same information and make completely opposite decisions. That's why markets sometimes behave unpredictably — even when the data seems clear.</p>

        <h2>Data Is Transforming Finance</h2>
        <p>Another major realization for me has been how rapidly finance is becoming data-driven.</p>
        <p>Tools like R, Python, and statistical models allow analysts to work with massive datasets. Instead of analyzing a handful of companies, researchers can now examine thousands of securities simultaneously. This shift is changing how financial insights are discovered. Data analysis is becoming just as important as traditional financial theory.</p>

        <h2>The More You Learn, the Less Certain Things Feel</h2>
        <p>Early in my studies, finance seemed like a system you could master. But the deeper you go, the more complex it becomes.</p>
        <p>Markets respond to countless variables: interest rates, geopolitical events, technological change, investor psychology. Even the best financial professionals in the world make mistakes. That uncertainty can feel intimidating, but it's also what makes the field fascinating.</p>

        <h2>Finance Teaches You How to Think</h2>
        <p>Perhaps the most valuable thing studying finance has taught me is not a specific formula or model. It's a way of thinking.</p>
        <p>Finance trains you to evaluate trade-offs, consider downside risk, analyze incentives, and think probabilistically about the future. Those skills apply far beyond markets. They shape how you evaluate decisions in everyday life.</p>

        <h2>Why I'm Still Excited About Learning</h2>
        <p>Despite the complexity — or maybe because of it — finance remains one of the most intellectually engaging subjects I've studied.</p>
        <p>Every new concept opens another layer of understanding about how the world works. Markets connect economics, politics, technology, and human psychology into one constantly evolving system. And learning how to navigate that system is a journey I'm still very much on.</p>
      </>
    )
  },
  "learning-mandarin-finance-major": {
    slug: "learning-mandarin-finance-major",
    tag: "Global De",
    title: "Learning Mandarin as a Finance Major",
    date: "December 2025",
    description: "Tones, characters, and why my flashcards know all my secrets — and why studying Mandarin and studying finance have more in common than people think.",
    seoKeywords: ["learning Mandarin finance", "Mandarin for business", "Chinese language global economy", "finance and language learning", "Mandarin tones", "studying Mandarin", "global markets language", "China economy finance", "language learning tips", "finance student abroad"],
    seoDescription: "What does Chinese have to do with finance? More than people think. A finance major's honest account of learning Mandarin — the humility it requires, the patterns it builds, and why language fluency matters in a global economy.",
    content: (
      <>
        <p>When people hear that I'm studying finance and learning Mandarin at the same time, the usual reaction is confusion.</p>
        <p>"What does Chinese have to do with finance?"</p>
        <p>At first glance, maybe nothing. One is spreadsheets, markets, and risk analysis. The other is tones, characters, and the constant fear of accidentally saying the wrong word.</p>
        <p>But the deeper I get into both, the more I realize they actually complement each other in surprising ways.</p>
        <h2>The First Humbling Lesson: Mandarin Is Not Easy</h2>
        <p>Learning Mandarin quickly teaches you humility.</p>
        <p>In English, tone doesn't change the meaning of words much. In Mandarin, tone is everything. A syllable can have completely different meanings depending on how your voice moves. One wrong tone and suddenly you're not saying what you thought you were saying.</p>
        <p>Then there are characters. Instead of memorizing an alphabet, you memorize thousands of visual symbols that represent meaning.</p>
        <p>At first it feels impossible.</p>
        <p>But something interesting happens once you stick with it. Your brain starts building patterns.</p>
        <h2>Why Learning a Language Feels Like Learning Finance</h2>
        <p>Studying Mandarin and studying finance both require patience.</p>
        <p>You don't master either one quickly. You start with small building blocks — basic vocabulary, simple financial concepts, short conversations, introductory models — and over time those pieces start connecting into something larger.</p>
        <p>In finance, you slowly begin to understand how markets interact. In language, you slowly begin to understand how ideas are structured. Both processes require the same mindset: curiosity and persistence.</p>
        <h2>My Flashcards Know My Entire Life</h2>
        <p>Language learners know this feeling well.</p>
        <p>You spend hours with flashcards repeating the same words over and over. Restaurants. Directions. Weather. Family members.</p>
        <p>At some point you realize your flashcards contain a strange collection of personal information about your life. The phrases you memorize often reflect the things you talk about most. And sometimes I laugh at how my study deck probably tells a full story about who I am — a finance student, a traveler, someone trying to understand the world a little better.</p>
        <h2>Why Mandarin Matters in a Global Economy</h2>
        <p>From a finance perspective, learning Mandarin also carries practical value.</p>
        <p>China remains one of the most important economic forces in the world. Even as geopolitical relationships evolve, understanding Chinese language and culture provides valuable perspective. Language gives you insight into how people think, how business relationships form, and how cultural expectations shape negotiations.</p>
        <p>Finance is global. Language helps you navigate that global landscape more intelligently.</p>
        <h2>The Real Reward of Learning a Language</h2>
        <p>The most rewarding part of learning Mandarin isn't grammar or vocabulary.</p>
        <p>It's the feeling of gradually unlocking another way of seeing the world.</p>
        <p>Every new language expands how you interpret culture, humor, relationships, and communication. And for someone studying global markets, that perspective matters more than people realize.</p>
        <p>Because finance isn't just about numbers.</p>
        <p>It's about understanding people.</p>
      </>
    )
  },
  "how-search-changed": {
    slug: "how-search-changed",
    tag: "De's Financial Takes",
    title: "How Search Changed — And What It Cost Us",
    date: "June 24, 2026",
    description: "From my dad's Dell laptop in 2009 to AI prompts in 2026 — three eras of finding things on the internet, and what the shift from searching to prompting means for information literacy.",
    seoKeywords: ["search engine evolution", "Google search history", "RAG retrieval augmented generation", "information literacy AI", "how search engines changed", "AI prompting vs searching", "academic research skills", "digital literacy", "AI hallucination problem", "search skills finance"],
    seoDescription: "From a Dell laptop in 2009 to AI prompts in 2026 — three eras of finding things on the internet. A finance student reflects on what changed when search became prompting, and why the old skills still matter.",
    content: (
      <>
        <p>The first computers I remember were the iMac G3s in my elementary school, the translucent ones with the big rounded backs that came in grape and tangerine. We used them for Paint. That was it. We were being introduced to the idea of a computer, not to what a computer could find.</p>
        <p>WiFi wasn't common yet. And even if it had been, my parents were not the type to hand a child a screen and call it education. They pushed books. If I wanted to know something, I was expected to read about it, in a library book, in an encyclopedia, in whatever physical thing was available. That was the foundation.</p>
        <p>By fifth grade, 2009, I was using the school computers a little more. But I still didn't care much about them. I liked reading. The internet felt like something other people used.</p>
        <p>The computer that changed things was my dad's Dell laptop. He had bought it, one of those sleek, black machines that felt expensive and serious, and when he was away at work, I would take it over after school. I was not doing homework. I was learning how to find things.</p>
        <p>I did not know that was what I was doing at the time. I just knew that if I typed the wrong thing into Google, I got the wrong results. And if I typed the right thing, I found exactly what I was looking for.</p>
        <p>That gap, between the wrong thing and the right thing, is where I spent years.</p>
        <h2>Era One: The Keyword Years</h2>
        <p>In 2008, Google was already dominant. But search was still a manual skill in a way that is hard to explain to someone who grew up with smartphones.</p>
        <p>You had to know how to phrase things. Not just what you were looking for, but how to describe it in a way the index could understand. Quotation marks meant exact phrases. A minus sign excluded words. The word "site:" let you search within a specific domain. If you wanted to find something obscure, you had to think like the person who wrote it, what words would they have used? What terms were specific enough to narrow the results but common enough to appear in the text?</p>
        <p>I learned this by trial and error, alone, on a Dell laptop in Brooklyn, after school.</p>
        <p>There was something about it that felt like exploration. The internet in 2008 was enormous and mostly unnavigated, at least by me. Every search was a small expedition. You would follow a result to a page, find a link on that page to somewhere else, follow that link to a forum from 2004, find a username that kept appearing in threads, and eventually end up somewhere you had not expected, with information you had not known you were looking for.</p>
        <p>The skill was not just finding things. It was knowing when you had found something real.</p>
        <h2>Era Two: The Academic Years</h2>
        <p>By the time I was in high school and then college, my searching had changed. I was not just looking for information anymore. I was looking for <em>evidence</em>.</p>
        <p>This is a different skill. Academic searching means knowing the difference between a primary source and a secondary one. It means understanding that a Wikipedia article is a starting point, not a destination, and that the citations at the bottom are where the actual work begins. It means knowing that Google Scholar and JSTOR exist, that government databases are publicly accessible, that archive.org has cached versions of websites that no longer exist.</p>
        <p>I became what I would call a scrubber. If there was a study, I could find it. If there was a primary source, I could trace it back. If someone cited a statistic without a source, I could usually find where the number originally came from, and sometimes discover that it had been misquoted or taken out of context somewhere along the chain.</p>
        <p>I got my hands on obscure websites from the early 2000s. I found PDFs that had been uploaded to university servers and forgotten. I found reports that had been cited in academic papers but never digitized, and then found that someone had scanned them and posted them to a forum in 2007.</p>
        <p>The internet, by this point, felt less like undiscovered land and more like an archive. Enormous, imperfectly organized, full of things that had been put there by someone for some reason and then left. The skill was knowing how to move through it.</p>
        <h2>Era Three: The Prompt Years</h2>
        <p>Now I am a college graduate. I work around AI evaluation and prompt engineering. And the way I find things has changed again.</p>
        <p>I can describe what I am looking for in a full sentence, sometimes a full paragraph, and a system will retrieve, synthesize, and surface relevant information in seconds. I do not need to know the exact keywords. I do not need to know which database to search. I do not need to know whether the information exists in a PDF from 2007 or a government report from 2019. I describe what I need, and the system finds it.</p>
        <p>This is, technically, a form of what researchers call Retrieval-Augmented Generation, or RAG. The model does not just generate an answer from its training data. It retrieves relevant documents, uses them as context, and constructs a response grounded in that retrieved material. The retrieval is happening, it is just happening inside a system I cannot directly see or navigate.</p>
        <p>What strikes me about this is how familiar the underlying logic is.</p>
        <p>What I was doing manually in Era Two, retrieve relevant sources, evaluate them, synthesize them into an answer, is exactly what a RAG system does. The difference is that the model does it in milliseconds, across a corpus I could never manually search, and presents the result as a coherent response rather than a list of links I have to read myself.</p>
        <p>The skill has shifted. It used to be knowing how to search. Now it is knowing how to prompt, how to describe what you need precisely enough that the system retrieves the right things, and how to evaluate whether what it retrieved is actually accurate.</p>
        <p>That second part matters more than people realize. The model can retrieve confidently and still be wrong. The hallucination problem in AI is, in some ways, the same problem as the misquoted statistic problem in Era Two: somewhere in the chain, something got distorted, and if you do not know how to check, you will not catch it.</p>
        <h2>What the Internet Felt Like as Undiscovered Land</h2>
        <p>There is a feeling I remember from the Dell laptop years that I have been trying to describe for a long time.</p>
        <p>The internet felt like a place that was mostly unexplored. Not because it was small, it was already enormous, but because I had only seen a tiny fraction of it. Every search opened a door to a section I had not been to before. There were whole communities, whole archives, whole conversations that existed and that I had no idea about until a search string happened to lead me there.</p>
        <p>That feeling went away for a while. As I got better at searching, the internet started to feel more like a known quantity, not fully mapped, but navigable. I knew where to look for things. I had a mental model of the terrain.</p>
        <p>The AI era has brought some version of that feeling back, but differently.</p>
        <p>When I interact with a large language model, I am navigating something I cannot directly see. The model's training data is a version of the internet, enormous, imperfectly organized, full of things that were put there by someone for some reason. But I cannot browse it. I can only describe what I am looking for and receive what the system decides is relevant.</p>
        <p>In some ways, this is more powerful than anything I had on the Dell laptop. In other ways, it is less. When I was following links from a 2004 forum to a cached PDF to a username that kept appearing in threads, I was building a mental map of a space. I was developing judgment about sources, about credibility, about the difference between someone who knew what they were talking about and someone who was repeating something they had read somewhere else.</p>
        <p>The model does not give me that map. It gives me answers. And answers, without the map, are harder to evaluate.</p>
        <h2>What This Means for Information Literacy</h2>
        <p>I think about this a lot in the context of finance.</p>
        <p>Financial analysis depends on the quality of the information you are working with. A model that retrieves confidently but incorrectly can produce an analysis that looks rigorous and is not. The numbers will be there. The citations will look right. The structure will be coherent. But if the underlying retrieval was wrong, if the model hallucinated a statistic or misattributed a source, the analysis built on top of it is compromised.</p>
        <p>The skill that Era Two built, knowing how to trace a claim back to its origin, knowing how to evaluate whether a source is what it claims to be, knowing when to be skeptical of a number that seems too clean, is not less valuable in the AI era. It is more valuable. Because the volume of plausible-sounding information has increased dramatically, and the tools for generating it have become accessible to everyone.</p>
        <p>The internet started as a land full of data waiting to be discovered. Search engines built roads through it. AI is building a translator that speaks the language of the terrain. But the terrain is still there, and the ability to navigate it directly, to go back to the source, to check the citation, to find the original document, is still the thing that separates analysis from repetition.</p>
        <p>I learned that on a Dell laptop in Brooklyn, after school, when my dad was away at work.</p>
        <p>I have not forgotten it.</p>
        <p><em>Sources: Pew Research Center, Internet &amp; Technology reports; Stanford Human-Centered AI Institute, AI Index 2024; Gleick, James. "The Information: A History, a Theory, a Flood" (2011); archive.org</em></p>
      </>
    )
  },
  "who-is-documenting-this": {
    slug: "who-is-documenting-this",
    tag: "De's Financial Takes",
    title: "Who Is Documenting This?",
    date: "June 24, 2026",
    description: "The early 1900s had Lewis Hine and Jacob Riis to document the human cost of industrialization. The AI data center boom has TikTok, Reddit, and a Fortune reporter in muddy cornfields. The structural pattern is the same.",
    seoKeywords: ["data center community impact", "Michigan data center lawsuit", "Dowagiac data center noise", "Saline Township data center", "Ypsilanti water moratorium", "Lewis Hine photography", "Jacob Riis How the Other Half Lives", "AI infrastructure externalities", "data center externalities", "industrialization parallels AI"],
    seoDescription: "The early 1900s had Lewis Hine and Jacob Riis to document the human cost of industrialization. The AI data center boom has TikTok, Reddit, and a Fortune reporter in muddy cornfields. A finance student looks at three Michigan cases and asks: who is documenting this, and will it matter?",
    content: (
      <>
        <p>There is a book that gets assigned in a lot of American history and sociology courses. It is about the early 1900s. It is about industrialization. It is about a country moving so fast toward economic growth that it forgot to ask who was paying for it.</p>
        <p>The book is not always the same one. Sometimes it is Upton Sinclair's <em>The Jungle</em>, published in 1906, which followed a Lithuanian immigrant family into the meatpacking plants of Chicago. Sometimes it is Jacob Riis's <em>How the Other Half Lives</em>, published in 1890, which used photographs and prose to document the tenement conditions of New York City's immigrant poor. Sometimes it is the work of Lewis Hine, a sociologist turned photographer who spent nearly a decade traveling the country for the National Child Labor Committee, photographing children in textile mills, coal mines, canneries, and glass factories — children as young as five, working twelve-hour shifts, in conditions that no one in a boardroom ever had to see.</p>
        <p>What united all of this work was a simple premise: the people building the wealth of the industrial economy were not the people being asked to absorb its costs. And the only way to change that was to make the costs visible.</p>
        <p>I have been thinking about this a lot lately. Because Michigan is happening.</p>
        <h2>Three Stories From the Same State</h2>
        <p>In Dowagiac, Michigan, a 30-megawatt data center operated by Alliance Cloud Services sits within one mile of more than 1,300 homes. The facility runs 24 hours a day, seven days a week. The noise it produces — a constant, low-frequency hum from its industrial cooling fans — does not stop at night. It does not stop on weekends. It does not stop.</p>
        <p>In May 2026, a Detroit-based law firm called Liddle Sheets P.C. filed what it described as the first federal class-action lawsuit of its kind in the country against Alliance Cloud Services. Residents testified that the sound had made it impossible to spend time in their backyards. One plaintiff said the value of his home had effectively dropped to zero. No one, he said, would buy a house to live with that noise. The city of Dowagiac had already revised its noise ordinance in response to earlier complaints. The lawsuit argues the facility still does not comply.</p>
        <p>In Saline Township, Michigan, a different story. A Dallas-based development firm called Related Digital proposed a 2.2-million-square-foot hyperscale data center on 575 acres of farmland — a $16 billion facility that would serve OpenAI and Oracle as part of the Stargate initiative. The Saline Township Board of Trustees voted 4-1 against rezoning the land. Two days later, Related Digital filed a lawsuit against the township, alleging exclusionary zoning and violation of due process.</p>
        <p>The township settled. Construction began in November 2025. A resident named Kathryn Haushalter — a former Marine who farms the land across the road from the site — tried to insert herself into the lawsuit as a defendant. She argued that the settlement had been approved without a proper public meeting. A county judge rejected her motion. She is appealing. Meanwhile, bulldozers and backhoes have been moving dirt on the site for months.</p>
        <blockquote>"I feel like I'm playing by a different rule book. Like I'm playing baseball and they're playing football." — Kathryn Haushalter, Saline Township resident, to Fortune (May 2026)</blockquote>
        <p>In Ypsilanti, Michigan, a third story. The University of Michigan and Los Alamos National Laboratory are planning a $1.2 billion data center that would also support nuclear weapons research. In April 2026, the Ypsilanti Community Utilities Authority voted unanimously to impose a 12-month moratorium on providing water and sewer services to new data centers. The moratorium was designed to give the community time to assess the cumulative impact of the facilities being proposed in the area.</p>
        <p>The University of Michigan responded by threatening legal action. In a letter, the university argued that withholding water from the facility was "unlawfully discriminatory" to data centers. A public university — backed by federal research dollars and a Los Alamos partnership — threatened to sue a small city utility for wanting to pause and think before committing its water supply to a nuclear-adjacent AI facility.</p>
        <p>Ypsilanti Township leaders have vowed to fight. As of June 2026, the dispute is ongoing.</p>
        <h2>What Lewis Hine Understood</h2>
        <p>Lewis Hine was not a journalist in the traditional sense. He was a sociologist who understood that data alone could not move people. Numbers about child labor existed. Reports existed. Testimony existed. None of it changed the law the way his photographs did.</p>
        <p>Between 1908 and 1918, Hine traveled to textile mills in the Carolinas, glass factories in West Virginia, coal mines in Pennsylvania, and shrimp canneries in Louisiana. He photographed children who were too young to be in those places — children who told him they were older than they were because their families needed the income. He documented their names, their ages, their heights relative to the machinery they operated. He made the invisible visible.</p>
        <p>His photographs were used in pamphlets, in legislative hearings, in public exhibitions. Theodore Roosevelt called Jacob Riis — who had done similar work in New York's tenements two decades earlier — "the most useful citizen in New York." The work of both men contributed directly to the passage of the Fair Labor Standards Act of 1938, which established the first federal minimum wage and restricted child labor in the United States. It took decades. But the documentation was the beginning.</p>
        <p>What made their work powerful was not just that it showed suffering. It was that it showed suffering that was <em>structural</em>. The children in Hine's photographs were not there by accident. They were there because the economic system of the industrial era had decided that their labor was cheaper than adult labor, that their safety was less important than production schedules, and that the communities they came from had no meaningful power to say otherwise. The documentation did not just create sympathy. It created accountability.</p>
        <h2>The New Documentarians</h2>
        <p>I want to be careful here, because I am not saying that data centers are the same as child labor. They are not. The harms are different in kind and in severity.</p>
        <p>But the structural pattern is the same.</p>
        <p>In Dowagiac, the residents living within a mile of the Alliance Cloud Services facility did not choose to live next to an industrial facility. The data center was built there because the land was available and the regulatory environment allowed it. The noise it produces is not a side effect that anyone in the company's boardroom has to live with. It is a cost that has been externalized onto a residential community that had no meaningful power to prevent it.</p>
        <p>In Saline Township, a community voted against a development. The developer sued. The community settled. Construction started. The democratic process produced a result, and capital overrode it within 48 hours.</p>
        <p>In Ypsilanti, a utility tried to pause and assess. A university threatened to sue for discrimination. The argument, essentially, was that the community's right to evaluate the cumulative impact of industrial development on its water supply was an unreasonable burden on the data center's timeline.</p>
        <p>These are not edge cases. They are a pattern. And the pattern is that the infrastructure of the AI economy is being built at a speed that consistently outpaces the ability of communities to respond — and that when communities do respond, the legal and financial resources available to the companies involved are orders of magnitude larger than those available to the people affected.</p>
        <p>What is different from the early 1900s is who is doing the documenting.</p>
        <p>Lewis Hine had a camera and a sociology degree and a mandate from the National Child Labor Committee. Jacob Riis had a flash powder and a notebook and a newspaper column. The documentation they produced took months to reach the public and years to influence policy.</p>
        <p>The documentation happening in Michigan is moving in real time. It is TikTok videos from software engineers explaining what a township water moratorium actually means. It is Reddit threads where residents post sound recordings from their backyards. It is a <em>Fortune</em> reporter walking through muddy cornfields with Kathryn Haushalter while bulldozers tear up the land across the road. It is a class-action lawsuit that gets filed on a Tuesday and is covered by local news by Thursday.</p>
        <p>The speed is different. The reach is different. But the core function is the same: making visible what the financial disclosures do not show.</p>
        <h2>The Finance Angle</h2>
        <p>I study finance. I think about these things through a financial lens. And from that angle, what is striking about the Michigan cases is how cleanly they illustrate a concept that shows up in every environmental economics course: the externality.</p>
        <p>An externality is a cost or benefit that falls on a party who did not choose to be involved in the transaction. The residents of Dowagiac did not enter into any agreement with Alliance Cloud Services. They did not receive any of the economic benefit of the facility's operation. But they are bearing a real cost — the loss of quiet, the loss of usable outdoor space, the potential loss of home value — that does not appear anywhere in the company's financial statements.</p>
        <p>The farmers of Saline Township did not agree to have 575 acres of agricultural land converted to industrial use. The people of Ypsilanti did not agree to subordinate their water supply planning to a university's construction timeline. These are costs that have been imposed without consent, and the legal frameworks that exist to address them — zoning law, environmental review, noise ordinances — are being tested, delayed, and in some cases overridden by the financial and legal resources of the entities driving the buildout.</p>
        <p>This is not new. The industrial revolution produced the same dynamic at scale. Steel mills, textile factories, and meatpacking plants generated enormous wealth for their owners and enormous costs for the communities where they operated. The regulatory frameworks we now take for granted — labor law, environmental law, zoning law — were built in response to that dynamic, over decades, through exactly the kind of documentation and advocacy that Hine and Riis were doing.</p>
        <p>The question the Michigan cases are asking is whether we are going to wait another fifty years to build the equivalent frameworks for the AI infrastructure economy. Or whether the speed of the documentation — the TikToks, the lawsuits, the <em>Fortune</em> reporters in the mud — can compress that timeline.</p>
        <h2>What I Keep Coming Back To</h2>
        <p>I read about Lewis Hine for a class. I remember thinking that the photographs were devastating not because of what they showed, but because of how ordinary it all looked. The children were not in dramatic distress. They were just working. Standing at looms, pulling coal carts, sorting shrimp. The devastation was in the normalcy of it — in the fact that this was just how things were, and no one with the power to change it had ever been made to look at it directly.</p>
        <p>The data center stories in Michigan have that same quality. The noise in Dowagiac is not a crisis. It is just constant. The construction in Saline Township is not a disaster. It is just happening. The water dispute in Ypsilanti is not a catastrophe. It is just a utility board trying to do its job and a university threatening to sue.</p>
        <p>The harm is in the accumulation. It is in the fact that these communities are being asked to absorb costs that they did not choose, for infrastructure that benefits people and institutions far away, and that the legal and financial tools available to them are consistently smaller than the ones being used against them.</p>
        <p>Lewis Hine understood that the way to change that was to make people see it. He traveled the country with a camera and made sure that the people who had the power to act could not claim they did not know.</p>
        <p>The people documenting Michigan right now are doing the same thing. They are making sure the record exists. Whether the record produces change — and how quickly — is the question that the next decade will answer.</p>
        <p><em>Sources: Fortune (May 2026), Michigan Advance (May 2026), Planet Detroit (April 2026), 404 Media (May 2026), WWMT / classaction.org (May–June 2026), AI Weekly (June 2026), Library of Congress — Lewis Hine / National Child Labor Committee Collection, Library of Congress — Jacob Riis Exhibition.</em></p>
      </>
    )
  },
  "when-ai-builds-itself": {
    slug: "when-ai-builds-itself",
    tag: "De's Financial Takes",
    title: "When AI Starts Building Itself: What Three Research Papers Say About the Future of Finance Work",
    seoTitle: "When AI Builds Itself and What It Means for Finance",
    date: "June 30, 2026",
    description: "Three papers from Meta, Anthropic, and Tauric Research describe AI moving up the value chain — from data labeling to trading firm decision-making. What does that mean for finance careers?",
    seoKeywords: ["AI agents finance", "Autodata Meta", "TradingAgents LLM", "Anthropic building effective agents", "full stack data analyst", "AI replacing finance jobs", "LLM trading framework", "synthetic data AI", "future of finance work", "AI value chain"],
    seoDescription: "Three research papers from Meta FAIR, Anthropic, and Tauric Research describe AI moving from data labeling to trading firm decision-making. A finance student's take on what that progression means for careers, the full stack data analyst role, and what human judgment is still worth.",
    content: (
      <>
        <p>Three papers landed on my radar this week. They come from different organizations, address different problems, and were written for different audiences. But when I read them together, they tell the same story.</p>
        <p>That story is about what happens when AI systems stop being tools that people use and start becoming systems that direct themselves.</p>
        <h2>The First Paper: Meta Teaches AI to Be Its Own Data Scientist</h2>
        <p>In June 2026, researchers at Meta's FAIR lab published a paper called <strong>Autodata</strong>. The core idea is this: building capable AI models requires enormous amounts of high-quality training data. That data has historically been created by humans, which is expensive, slow, and difficult to scale.</p>
        <p>Autodata proposes a different approach. Instead of having humans write training data, you train an AI agent to act as a data scientist. The agent generates data, evaluates it, identifies what is working and what is not, and iterates until the output meets quality criteria. Then, in a step the paper calls meta-optimization, the agent is trained to be better at the data scientist role itself, using the same criteria it applies to the data it creates.</p>
        <p>The loop is self-referential in a way that is worth pausing on. The system is not just producing outputs. It is improving the process that produces the outputs, using its own judgment about what good output looks like.</p>
        <p>The researchers tested this on computer science research tasks, legal reasoning, and mathematical problems. They found that the agentic approach outperformed classical synthetic data creation methods, and that meta-optimizing the agent itself delivered an additional performance improvement on top of that.</p>
        <p>From a finance perspective, the relevant question is not whether this works in a lab. It is what it means for the people who currently do this work. Data annotation and curation is a large industry. It employs contractors and annotation companies, often in lower-wage labor markets, doing the work of labeling images, reviewing model outputs, writing training examples, and flagging errors. That work is not glamorous, but it is essential to everything that AI systems do. Autodata is not the end of that market. But it is a signal about where the cost curve is heading.</p>
        <h2>The Second Paper: Anthropic Says the Simplest Thing Usually Wins</h2>
        <p>Around the same time, Anthropic published an engineering guide called <strong>Building Effective Agents</strong>, based on what they observed working with dozens of teams deploying LLM systems across industries.</p>
        <p>The headline finding is counterintuitive: the most successful implementations were not the most complex ones. The teams building the best systems were using simple, composable patterns, not elaborate frameworks. Anthropic's advice is to start with a single optimized LLM call, add complexity only when you can demonstrate it is needed, and understand exactly what is happening under the hood before adding another layer.</p>
        <p>They describe a taxonomy of patterns: prompt chaining, where each model call processes the output of the previous one; routing, where inputs are classified and directed to specialized processes; parallelization, where tasks are divided and run simultaneously; orchestrator-subagent systems, where one model directs others; and evaluator-optimizer loops, where one model critiques and refines the output of another.</p>
        <p>What is notable about this list is that it describes, in technical terms, the same division of labor that exists in a professional services firm. You have generalists who route work, specialists who execute it, reviewers who evaluate it, and a process that iterates until the output meets a standard. The difference is that the agents in these systems are models, not people.</p>
        <p>Anthropic is explicit that agents, meaning systems where the model dynamically directs its own process and tool use, are appropriate only when flexibility and model-driven decision-making are needed at scale. For most applications, they say, a well-optimized single call is enough. The implication is that the industry has a tendency to reach for complexity before it is warranted, and that restraint is itself a skill.</p>
        <h2>The Third Paper: A Trading Firm Made Entirely of AI</h2>
        <p>The third paper, <strong>TradingAgents</strong>, was published in December 2024 and updated through mid-2025 by researchers at Tauric Research. It proposes a multi-agent framework for stock trading, explicitly modeled on the structure of a trading firm.</p>
        <p>The system assigns different LLM agents to different roles: a fundamental analyst, a sentiment analyst, a technical analyst, a bull researcher, a bear researcher, a risk management team, and a trader who synthesizes insights from all of them. The agents debate. The risk team monitors exposure. The trader makes decisions based on the synthesis.</p>
        <p>The researchers tested this against baseline models and found improvements in cumulative returns, Sharpe ratio, and maximum drawdown. The framework is available publicly.</p>
        <p>The finance question here is more pointed than with the other two papers. TradingAgents is not automating data labeling or software development. It is automating the specific analytical and judgment roles that finance students train for and that finance professionals build careers around. Fundamental analysis. Sentiment analysis. Risk management. Synthesis and decision-making.</p>
        <p>The paper is careful to frame this as a research framework, not a production trading system. Backtested performance does not guarantee real-world results, and the history of quantitative finance is full of strategies that worked until they did not. But the direction of the research is clear. The question is not whether AI can perform these roles in a controlled environment. It is how quickly the gap between controlled environment and real-world application closes.</p>
        <h2>What These Three Papers Say Together</h2>
        <p>Read individually, each paper is interesting. Read together, they describe a progression.</p>
        <p>Autodata addresses the input side of AI: the training data that makes models capable. It suggests that AI can increasingly produce and improve that input itself, reducing the human labor required at the foundation of the stack.</p>
        <p>Building Effective Agents addresses the architecture side: how you structure AI systems to do useful work reliably. It suggests that the patterns emerging in production are mirrors of the organizational structures humans have already developed, just implemented in code.</p>
        <p>TradingAgents addresses the output side: what AI systems can do when they are organized effectively. It suggests that the analytical and judgment roles at the core of finance work are within the scope of what these systems can perform.</p>
        <p>The through-line is not that AI is replacing finance professionals. It is that AI is moving up the value chain. It started with data entry and document processing. It moved to research synthesis and pattern recognition. It is now being applied to the judgment calls that sit at the center of what finance professionals are trained to do.</p>
        <p>Anthropic's observation about simplicity is worth holding onto here. The most effective systems are not the most complex ones. They are the ones where the design is clear, the roles are well-defined, and the process is understood by the people running it. That is true for AI systems. It is also true for teams of people.</p>
        <p>The finance professionals who will navigate this transition well are probably not the ones who resist it or the ones who assume it will not affect them. They are the ones who understand what these systems are actually doing, where they fail, and what human judgment is still required to make them useful.</p>
        <p>A new job title has started appearing in postings across finance and technology: the <strong>full stack data analyst</strong>. The idea is someone who can move across the entire data pipeline, from pulling and cleaning raw data, to building models, to interpreting outputs, to communicating findings to decision-makers, without handing off between specialists at each step. It is the analyst version of what a full stack developer is in software: someone who does not need a team to ship something end to end.</p>
        <p>That role did not exist in its current form five years ago. It exists now because AI tools have compressed what used to require multiple specialists into something one person with the right skills can manage. The question is not whether that role will grow. It is whether finance programs are preparing people for it.</p>
        <p>That is a different skill set than the one most finance programs teach. But it is not an entirely new one. It is, at its core, the same thing that good analysts have always done: understand the system, identify where the model breaks down, and apply judgment where the data runs out.</p>
        <p><em>Sources: Kulikov, I. et al. (2026). Autodata: An Agentic Data Scientist to Create High Quality Synthetic Data. FAIR at Meta. arXiv:2606.25996. | Anthropic. (2024). Building Effective Agents. Anthropic Engineering. anthropic.com/engineering/building-effective-agents | Xiao, Y. et al. (2024, updated 2025). TradingAgents: Multi-Agents LLM Financial Trading Framework. Tauric Research. arXiv:2412.20138.</em></p>
      </>
    )
  },
};
