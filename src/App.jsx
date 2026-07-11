import { useState, useEffect, useRef, useCallback } from "react";

// ─── BUSINESS DATA ─────────────────────────────────────────────────────────────
const BUSINESSES = [
  {
    id: "heidigi",
    password: "heidigiagency",
    name: "HeiDigi",
    category: "Digital Marketing Agency",
    location: "Air Bypass Road, Tirupati",
    status: "MODERATE",
    statusColor: "#f59e0b",
    rating: 4.5, reviews: 25, benchmarkReviews: 120,
    mapsPack: "Not Top-3",
    visibilityScore: 48, trustScore: 42, conversionScore: 38, authorityScore: 35,
    website: "heidigi.com", phone: "7799699783", icon: "◈",
    revenueLeakage: "₹4–12L/year",
    tagline: "The agency that sells SEO — with a weak GMB of its own.",
    executiveSummary: "HeiDigi operates in a market where credibility is everything, yet its own Google Business Profile sends mixed signals to potential clients. A review deficit of nearly 100 against category benchmarks, combined with missing service documentation and zero case study presence on GMB, creates a trust gap that costs the agency enterprise-level contracts it would otherwise win on merit.",
    competitors: [
      { name: "Webchutney (Hyd)", reviews: 180, rating: 4.6 },
      { name: "Opt-C Digital", reviews: 92, rating: 4.4 },
      { name: "Chota Digital", reviews: 78, rating: 4.3 },
    ],
    gmbIssues: [
      { issue: "Review Deficit", impact: "High", detail: "25 reviews vs 80–150+ benchmark. Clients researching agencies scan review counts before making calls — low volume signals inexperience regardless of actual capability." },
      { issue: "Missing Service Portfolio", impact: "High", detail: "No service listings, case studies, or specialisation keywords. Searches for 'digital marketing agency Tirupati' go to whoever owns that keyword in Maps profiles." },
      { issue: "No GMB Posts Active", impact: "Medium", detail: "Weekly posts showcasing client results, dashboards, and local SEO wins would position HeiDigi as the market authority — converting profile views into inbound enquiries." },
      { issue: "B2B Citation Gap", impact: "Medium", detail: "No listings on Sulekha, IndiaMART, or B2B directories where business owners actively search for agency services. These are buyer-intent channels." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "active" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Sulekha", tier: 2, status: "missing" },
      { name: "IndiaMART", tier: 2, status: "missing" },
      { name: "Bing Places", tier: 3, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "active" },
    ],
    roadmap: {
      days30: ["Collect 50+ Google reviews via WhatsApp request campaign", "Add 8 service listings with keyword-rich descriptions", "Upload office, team & client presentation photos (20+ minimum)", "Fix all GMB profile gaps: categories, attributes, description"],
      days60: ["List on Justdial, Sulekha, IndiaMART as 'Digital Marketing Agency Tirupati'", "Launch weekly GMB post: client wins, case studies, before/after metrics", "Enable GMB messaging & configure appointment booking URL", "B2B citation build across 10+ directories"],
      days90: ["Target Maps Pack Top-3 for 'digital marketing Tirupati' keyword", "Monthly GMB Insights review to find emerging keyword opportunities", "Build backlinks from Tirupati business directories and local media", "Launch Google Ads for high-intent agency searches"],
      days120: ["Full Maps Pack domination — sustained Top-3 presence", "Case study content machine running — 2 posts/week", "Authority score target: 70+ across all pillars", "Quarterly strategy review + competitive intelligence refresh"],
    },
    heiDigiWillDo: ["GMB service portfolio buildout with keyword-mapped descriptions", "Review velocity campaign (WhatsApp templates + direct link)", "Weekly GMB post calendar — case study format", "B2B citation network: Sulekha, IndiaMART, TradeIndia, Bing Places", "Competitor keyword gap analysis & Maps ranking strategy", "Monthly performance dashboard: impressions, calls, direction clicks"],
  },
  {
    id: "metro-steel",
    password: "heidigimetrosteel",
    name: "Metro Steel Corporation",
    category: "Steel & Building Materials",
    location: "200ft Bypass Road, Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 4.0, reviews: 2, benchmarkReviews: 80,
    mapsPack: "Invisible",
    visibilityScore: 22, trustScore: 18, conversionScore: 15, authorityScore: 12,
    website: "None", phone: "9989029294", icon: "⬡",
    revenueLeakage: "₹15–40L/year",
    tagline: "A Tata Wiron dealer losing bulk orders to reviewed competitors daily.",
    executiveSummary: "Metro Steel operates in a high-ticket B2B category where trust signals determine which dealer gets the call. With 2 reviews, incorrect business hours live on Google, and zero presence on trade directories, Metro Steel is systematically invisible to contractors, builders, and procurement teams who search online before placing ₹2–10 lakh steel orders.",
    competitors: [
      { name: "Sai Steel Tirupati", reviews: 94, rating: 4.3 },
      { name: "JSW Steel Dealer", reviews: 67, rating: 4.1 },
      { name: "Sri Venkateswara Steels", reviews: 45, rating: 4.0 },
    ],
    gmbIssues: [
      { issue: "Incorrect Business Hours LIVE", impact: "Critical", detail: "Tuesday shows 7:30 AM close and Thursday is listed as 'Open 24 Hours' — both are wrong, live on Google. Contractors calling after listed close hours abandon to competitors." },
      { issue: "2 Reviews vs 80+ Benchmark", impact: "Critical", detail: "For a B2B steel dealer, social proof is a procurement decision factor. Zero review velocity means zero Maps Pack ranking. Competitors with 50+ reviews win every comparison search." },
      { issue: "Zero Photo Presence", impact: "High", detail: "No product photos, no warehouse shots, no stock imagery. Buyers comparing dealers shortlist those with visual proof of inventory and facility quality." },
      { issue: "No Trade Directory Listings", impact: "High", detail: "IndiaMART, TradeIndia, and Exportersindia are where bulk buyers search for steel dealers. Complete absence means ₹0 from these high-intent channels." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "Justdial", tier: 1, status: "missing" },
      { name: "IndiaMART", tier: 2, status: "missing" },
      { name: "TradeIndia", tier: 2, status: "missing" },
      { name: "Bing Places", tier: 3, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Fix GMB hours immediately — both Tuesday & Thursday errors", "WhatsApp review request to top 20 contractor clients", "Upload 15 product photos: TMT bars, rods, warehouse, delivery trucks", "Claim and complete GMB profile with full NAP details"],
      days60: ["List on Justdial, IndiaMART, TradeIndia as 'TMT bar dealer Tirupati'", "Write GMB description with keywords: TMT bars, fencing, steel dealer, Tata Wiron", "Add product catalogue: TMT bars, fencing wire, MS rods with specifications", "WhatsApp Business catalogue for B2B product enquiries"],
      days90: ["Target Maps Pack for 'steel dealer Tirupati', 'TMT bars Tirupati'", "Launch WhatsApp Business catalogue for B2B product enquiries", "Monthly GMB posts: stock updates, project showcases, price offers", "Reach 30+ reviews — first Maps Pack visibility"],
      days120: ["Maps Pack Top-3 domination for core steel keywords", "B2B pipeline: 10+ regular contractor clients via digital channel", "Full trade directory network active: 8+ platforms", "Monthly revenue attribution from digital channels"],
    },
    heiDigiWillDo: ["Emergency GMB hours correction + full accuracy audit", "B2B review collection via WhatsApp (contractor client outreach)", "Product catalogue setup on GMB + IndiaMART", "Trade directory campaign: IndiaMART, TradeIndia, Sulekha B2B", "Photo shoot planning: warehouse, products, delivery fleet", "WhatsApp Business integration for bulk order enquiries"],
  },
  {
    id: "inkpot",
    password: "heidigiinkpot",
    name: "Inkpot",
    category: "Printing & Branding Services",
    location: "Annamayya Circle, Tirupati",
    status: "STRONG",
    statusColor: "#10b981",
    rating: 4.8, reviews: 654, benchmarkReviews: 300,
    mapsPack: "Top-3",
    visibilityScore: 82, trustScore: 78, conversionScore: 65, authorityScore: 70,
    website: "None", phone: "9966600050", icon: "◉",
    revenueLeakage: "₹3–8L/year",
    tagline: "Tirupati's strongest GMB — now needs a website to cement dominance.",
    executiveSummary: "Inkpot is the benchmark in this audit — 654 reviews, 4.8 rating, and JustDial presence with 558 reviews. The challenge is not visibility; it's conversion and competitive moat. Without a website, Inkpot loses high-value bulk orders to competitors who present professionally online. The next growth phase is converting its review authority into SEO revenue.",
    competitors: [
      { name: "Sri Venkateswara Print", reviews: 290, rating: 4.6 },
      { name: "Rainbow Printers", reviews: 180, rating: 4.4 },
      { name: "Digital Print House", reviews: 145, rating: 4.2 },
    ],
    gmbIssues: [
      { issue: "No Website — Bulk Orders Escaping", impact: "High", detail: "654 reviews with no website means bulk corporate orders — visiting cards, branding kits, event merchandise — go to competitors with an online presence. Estimated ₹3–8L/year in addressable revenue." },
      { issue: "No Product Pricing on GMB", impact: "Medium", detail: "Services listed without prices create inquiry friction. Customers comparing printers want price signals before calling. Adding price ranges reduces decision time and increases call conversion." },
      { issue: "Empty Q&A Section", impact: "Medium", detail: "Bulk orders, minimum quantity, turnaround time — these are the questions every customer has. Pre-populated Q&A appears in Maps search results and captures comparison shoppers." },
      { issue: "No Review Response Strategy", impact: "Low", detail: "654 reviews with minimal responses signals low engagement. Google factors response rate into ranking. Responding to every review adds 10–15% to Maps ranking signals." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "active" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "IndiaMART", tier: 2, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
      { name: "Bing Places", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Build a 5-page website: Home, Services, Portfolio, Pricing, Contact", "Add products with price ranges: visiting cards, flex, T-shirts, corporate gifts", "Seed Q&A section with 10 most common customer questions", "Begin review response strategy for all 654 existing reviews"],
      days60: ["Weekly GMB posts: new designs, festival offers, client showcases", "Respond to all existing reviews — 24hr response policy going forward", "List on IndiaMART for corporate bulk order discovery", "Build online product catalogue with pricing tiers"],
      days90: ["SEO: rank for 'visiting card printing Tirupati', 'banner printing Tirupati'", "Launch Instagram portfolio showcasing design work", "Corporate client outreach: target event companies, colleges, corporates", "Website SEO content: 10 service landing pages"],
      days120: ["Full digital-to-offline pipeline: website → WhatsApp → order", "Corporate retainer model for bulk printing clients", "Backlink building from business directories and local news", "Sustain Maps Pack #1 while expanding website organic reach"],
    },
    heiDigiWillDo: ["Website design & development: portfolio + pricing + WhatsApp CTA", "GMB product catalogue with price ranges and service descriptions", "Q&A seeding strategy (10 pre-loaded answers)", "Review response management — 24hr SLA", "Weekly GMB post calendar — design showcase format", "Corporate B2B outreach strategy for bulk order pipeline"],
  },
  {
    id: "harini",
    password: "heidigiharini",
    name: "Harini Constructions",
    category: "Construction & Real Estate",
    location: "KT Road, Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 5.0, reviews: 4, benchmarkReviews: 120,
    mapsPack: "Not in Pack",
    visibilityScore: 30, trustScore: 24, conversionScore: 20, authorityScore: 28,
    website: "hariniconstructions.com", phone: "9849046782", icon: "⬛",
    revenueLeakage: "₹20–80L/year",
    tagline: "25 years of construction — but 4 reviews tells the internet otherwise.",
    executiveSummary: "Harini Constructions has a 25-year track record and a functioning website, but its Google presence contradicts its market standing. A 5.0 rating with 4 reviews registers as fabricated to informed buyers — exactly the wrong signal in a high-trust, high-ticket category. Home buyers spending ₹40L–₹1Cr will not proceed without substantial social proof.",
    competitors: [
      { name: "Sri Constructions", reviews: 145, rating: 4.5 },
      { name: "Balaji Developers", reviews: 98, rating: 4.3 },
      { name: "Tirupati Homes", reviews: 76, rating: 4.2 },
    ],
    gmbIssues: [
      { issue: "5.0 Rating / 4 Reviews = Credibility Red Flag", impact: "Critical", detail: "In real estate, a perfect rating with almost no reviews raises immediate suspicion among buyers. The psychology: 'Either they have no clients, or the reviews are fake.' Both perceptions kill inquiries." },
      { issue: "Open 24 Hours on GMB", impact: "High", detail: "A construction company listed as 'Open 24 hours' signals an unclaimed or abandoned profile — precisely the signal that prevents buyers from calling. Fix to 9AM–6PM Mon–Sat immediately." },
      { issue: "No Project Portfolio Photos", impact: "High", detail: "25 years of completed projects, and GMB has no photos. Home buyers want to see completed buildings, apartment interiors, and construction quality — the primary decision driver." },
      { issue: "GMB Not Linked to Website", impact: "Medium", detail: "hariniconstructions.com exists but is not connected to the GMB profile. This breaks the trust chain: search → GMB → website → inquiry. Every broken link loses potential buyers." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Housing.com", tier: 2, status: "missing" },
      { name: "MagicBricks", tier: 2, status: "missing" },
      { name: "NoBroker", tier: 2, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Fix GMB hours to 9AM–6PM Mon–Sat immediately", "Link website to GMB profile", "Upload 30 project photos: exteriors, interiors, before/after construction", "Remove 'Open 24 Hours' signal — it destroys credibility"],
      days60: ["Review collection campaign: past homeowners via WhatsApp", "List on Housing.com, MagicBricks, NoBroker with project details", "Add 8 services: villa construction, apartment, commercial, interior", "GMB description rewrite with 25-year legacy positioning"],
      days90: ["Target Maps Pack for 'builders Tirupati', 'construction company Tirupati'", "Weekly GMB posts: ongoing projects, construction milestones, client testimonials", "Google Ads for high-intent: 'new apartment Tirupati', 'villa builders Tirupati'", "Reach 40+ reviews — Maps Pack entry threshold"],
      days120: ["Maps Pack Top-3 for all construction + real estate keywords", "Housing.com + MagicBricks lead pipeline active", "Video testimonials from past homeowners on GMB", "25-year legacy brand story campaign across all platforms"],
    },
    heiDigiWillDo: ["GMB emergency corrections: hours, website link, category audit", "Project photo shoot strategy + GMB upload (30 images)", "Real estate platform listing: Housing.com, MagicBricks, NoBroker", "Review collection system: past client WhatsApp outreach", "GMB post calendar: project milestones, completed buildings, client stories", "Maps Pack strategy: 'builders Tirupati' keyword domination"],
  },
  {
    id: "mindtronix",
    password: "heidigimindtronix",
    name: "Mindtronix",
    category: "IT Training & Education",
    location: "Tirupati",
    status: "MODERATE",
    statusColor: "#f59e0b",
    rating: 5.0, reviews: 12, benchmarkReviews: 80,
    mapsPack: "Not Top-3",
    visibilityScore: 40, trustScore: 35, conversionScore: 30, authorityScore: 38,
    website: "mindtronix.com", phone: "N/A", icon: "◈",
    revenueLeakage: "₹5–15L/year",
    tagline: "Good product, weak proof — education buyers need social validation.",
    executiveSummary: "Mindtronix offers IT training in a market where placement proof and student testimonials drive enrollment decisions. With 12 reviews despite having a website and IndiaMART presence, the brand is losing course inquiries to competitors who display student success stories, placement stats, and batch review trails on Google.",
    competitors: [
      { name: "NIIT Tirupati", reviews: 198, rating: 4.4 },
      { name: "Aptech Tirupati", reviews: 134, rating: 4.3 },
      { name: "TechSolutions Academy", reviews: 65, rating: 4.5 },
    ],
    gmbIssues: [
      { issue: "12 Reviews in Education Category", impact: "Critical", detail: "Parents and students researching training institutes compare review counts as a proxy for enrollment volume. 12 reviews against NIIT's 198 creates an instant perception of low quality or small scale." },
      { issue: "No Course Listings on GMB", impact: "High", detail: "Searches like 'Python course Tirupati', 'digital marketing course Tirupati' only rank if individual courses are listed as GMB services. Each course is a ranking opportunity missed." },
      { issue: "No Placement Stats Visible", impact: "High", detail: "The #1 purchase trigger for IT training is job placement. If placement stats, hiring companies, and alumni success stories don't appear on GMB, conversion from search to inquiry drops by 60%+." },
      { issue: "Student Review Velocity = Zero", impact: "High", detail: "Every batch that graduates without leaving reviews is a missed authority signal. A post-completion WhatsApp review request to each student would generate 5–10 reviews per batch." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "active" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "IndiaMART", tier: 2, status: "active" },
      { name: "Facebook Business", tier: 3, status: "active" },
      { name: "Bing Places", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Add course-specific GMB services: Python, Web Dev, Digital Marketing", "Launch batch completion review campaign via WhatsApp", "Upload student placement photos, batch group photos, certificates", "Add placement statistics in GMB description"],
      days60: ["Weekly GMB posts: student success stories, placement news, batch photos", "Create Google Site or landing page for each major course", "Collect 30+ reviews: target recent graduates", "Seed Q&A: placement rate, fees, duration, job guarantee"],
      days90: ["Target 'Python course Tirupati', 'IT training Tirupati' Maps Pack", "YouTube channel: free tutorial snippets for organic discovery", "Corporate tie-up: placement partners visible on GMB profile", "Google Ads for high-intent education searches"],
      days120: ["Maps Pack Top-3 — placement-led authority positioning", "Alumni network as review velocity engine (ongoing)", "Course-specific SEO landing pages ranking organically", "B2B placement channel: corporate hiring partnerships"],
    },
    heiDigiWillDo: ["GMB course catalogue with keyword-mapped service descriptions", "Batch completion review campaign: WhatsApp template system", "Placement stats + student success photo strategy", "Weekly GMB post calendar: education/placement format", "Course-specific search ads: Python, digital marketing, web dev", "Maps Pack strategy: IT training keyword domination"],
  },
  {
    id: "kbasavaiah",
    password: "heidigikbasavaiah",
    name: "K. Basavaiah & Co",
    category: "Accounting & Finance",
    location: "Tirupati",
    status: "MODERATE",
    statusColor: "#f59e0b",
    rating: 4.3, reviews: 18, benchmarkReviews: 60,
    mapsPack: "Not Top-3",
    visibilityScore: 42, trustScore: 38, conversionScore: 32, authorityScore: 30,
    website: "None", phone: "N/A", icon: "◈",
    revenueLeakage: "₹3–8L/year",
    tagline: "A trusted CA firm — invisible to the clients searching online right now.",
    executiveSummary: "Accounting and CA services are high-trust, high-urgency searches. Business owners looking for 'CA near me', 'GST filing Tirupati', or 'income tax consultant' choose the firm with the most reviews and clearest service offering. K. Basavaiah & Co has the reputation; it lacks the digital signals to translate that reputation into online discovery.",
    competitors: [
      { name: "Tax Solutions Tirupati", reviews: 72, rating: 4.5 },
      { name: "GST Advisor CA", reviews: 48, rating: 4.3 },
      { name: "Tirupati Accounts", reviews: 35, rating: 4.2 },
    ],
    gmbIssues: [
      { issue: "18 Reviews — Well Below CA Category Benchmark", impact: "High", detail: "CA firms with 50+ reviews dominate 'chartered accountant Tirupati' searches. 18 reviews positions the firm as a secondary option regardless of actual expertise or client base." },
      { issue: "No Service Listings for Tax Keywords", impact: "High", detail: "'GST filing', 'income tax return', 'company registration Tirupati' — these are high-intent, recurring services. Without individual GMB service listings, ranking for these searches is impossible." },
      { issue: "No Website — Trust Signal Missing", impact: "High", detail: "Corporate clients won't engage a CA firm without a professional web presence. A simple site with service listing, team credentials, and contact form is the minimum for B2B trust." },
      { issue: "No LinkedIn or B2B Directory Presence", impact: "Medium", detail: "Business owners researching accountants check LinkedIn, Sulekha, and Justdial B2B. Complete absence from professional directories means missing the B2B decision-maker audience entirely." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "active" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Sulekha", tier: 2, status: "missing" },
      { name: "IndiaMART", tier: 2, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
      { name: "Bing Places", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Add 10 GMB service listings: GST, ITR, company registration, audit, TDS", "Client review campaign: WhatsApp request to existing client base", "Optimize GMB description with high-intent CA keywords", "Fix any NAP inconsistencies across all platforms"],
      days60: ["Build professional website: services, team, contact, testimonials", "List on Sulekha, IndiaMART B2B section", "Reach 40+ reviews: target business owner clients", "Seed Q&A: fees, turnaround time, online availability"],
      days90: ["Target Maps Pack for 'CA Tirupati', 'GST consultant Tirupati'", "LinkedIn company page with credentials and services", "Weekly GMB posts: tax deadlines, compliance tips, GST updates", "Google Ads for high-intent: 'income tax filing Tirupati'"],
      days120: ["Maps Pack Top-3 for core CA + accounting keywords", "Corporate client pipeline through B2B directories", "Authority content: blog posts on GST, tax tips (SEO)", "Referral network: chartered accountant → HeiDigi digital clients"],
    },
    heiDigiWillDo: ["GMB service portfolio: 10 CA-specific keyword-mapped listings", "Client review collection campaign: WhatsApp + QR code system", "Professional website: services + team + contact + WhatsApp CTA", "B2B directory listings: Sulekha, IndiaMART, Justdial", "Weekly GMB post calendar: tax deadline reminders + CA tips", "Maps Pack strategy: CA + GST keyword domination"],
  },
  {
    id: "kpr",
    password: "heidigikpr",
    name: "KPR Construction",
    category: "Builder & Developer",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 3.8, reviews: 6, benchmarkReviews: 100,
    mapsPack: "Invisible",
    visibilityScore: 20, trustScore: 15, conversionScore: 18, authorityScore: 22,
    website: "None", phone: "N/A", icon: "⬡",
    revenueLeakage: "₹30–100L/year",
    tagline: "Building Tirupati's skyline — invisible to the buyers searching for it.",
    executiveSummary: "KPR Construction faces the worst possible combination for a real estate business: a below-average rating (3.8), minimal reviews (6), zero online listing presence, and no website. In a category where a single converted lead means ₹40L+, the cost of digital invisibility is catastrophic. Every month without a digital presence is lost sales.",
    competitors: [
      { name: "Tirupati Developers", reviews: 112, rating: 4.4 },
      { name: "AP Constructions", reviews: 89, rating: 4.2 },
      { name: "Sri Ram Builders", reviews: 67, rating: 4.1 },
    ],
    gmbIssues: [
      { issue: "3.8 Rating — Below Trust Threshold", impact: "Critical", detail: "In real estate, buyers reject any option below 4.0. A 3.8 rating with 6 reviews actively redirects prospects to competitors. Negative review management and fresh review velocity is urgent." },
      { issue: "No Website — Credibility Gap", impact: "Critical", detail: "A construction company with no website cannot compete for corporate or institutional contracts. Website is the non-negotiable trust anchor for ₹50L+ transactions." },
      { issue: "Zero Platform Listings", impact: "High", detail: "Housing.com, MagicBricks, NoBroker — the three primary platforms where real estate buyers begin their search. Zero presence means zero inbound inquiries from digital channels." },
      { issue: "No Project Documentation", impact: "High", detail: "Without project photos, completion certificates, or regulatory approvals visible online, buyers cannot conduct basic due diligence — the first step in any real estate purchase." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "Housing.com", tier: 2, status: "missing" },
      { name: "MagicBricks", tier: 2, status: "missing" },
      { name: "NoBroker", tier: 2, status: "missing" },
      { name: "Justdial", tier: 1, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Address the 3.8 rating: respond to all negative reviews professionally", "Collect 15+ fresh reviews from recent clients and contractors", "Fix GMB: accurate hours, correct category, full NAP", "Upload project photos immediately"],
      days60: ["List on Housing.com, MagicBricks, NoBroker with full project details", "Build landing page: ongoing projects + inquiry form", "GMB description rewrite with project highlights", "Reach 4.0+ rating through active review management"],
      days90: ["Target Maps Pack for 'builders Tirupati', 'flats Tirupati'", "Full website: projects, floor plans, RERA details, contact", "Google Ads for 'apartments Tirupati', 'new flats Tirupati'", "Social proof campaign: project photos + testimonials"],
      days120: ["Maps Pack Top-3 for builder + real estate keywords", "Real estate platform leads: 5+ qualified inquiries/month", "RERA compliance page and document portal on website", "Video testimonials and virtual tour content"],
    },
    heiDigiWillDo: ["GMB full audit and rebuild: rating management + photo upload", "Real estate platform listing: Housing.com, MagicBricks, NoBroker", "Website design: projects, floor plans, RERA, inquiry CTA", "Review collection and negative review response strategy", "Google Ads: apartment + builder keyword campaigns", "Maps Pack domination: builders Tirupati keyword strategy"],
  },
  {
    id: "skanda-bags",
    password: "heidigiskandabags",
    name: "Skanda Bags",
    category: "Retail — Bags & Accessories",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 4.1, reviews: 8, benchmarkReviews: 90,
    mapsPack: "Invisible",
    visibilityScore: 18, trustScore: 20, conversionScore: 22, authorityScore: 15,
    website: "None", phone: "N/A", icon: "◉",
    revenueLeakage: "₹2–6L/year",
    tagline: "A quality retail store — losing walk-in traffic to searched competitors.",
    executiveSummary: "Skanda Bags operates in a category where proximity and product visibility drive footfall. With 8 reviews and no digital presence beyond a weak GMB, the store is invisible to the largest customer acquisition channel in retail: local search. 'Bags shop near me', 'school bags Tirupati', 'laptop bag Tirupati' — these searches go entirely to competitors.",
    competitors: [
      { name: "VIP Bags Store", reviews: 87, rating: 4.3 },
      { name: "Tirupati Luggage", reviews: 62, rating: 4.2 },
      { name: "Travel Mart", reviews: 45, rating: 4.1 },
    ],
    gmbIssues: [
      { issue: "8 Reviews — Retail Benchmark is 80+", impact: "Critical", detail: "Retail customers use review count as a quality signal. 8 reviews vs competitors with 60–90 makes Skanda Bags invisible in comparison searches and Maps Pack results." },
      { issue: "No Product Photos", impact: "High", detail: "Bag retail is visual. Without product photos on GMB — school bags, travel bags, laptop bags — customers shopping by search cannot evaluate the inventory and visit competitors with visible product ranges." },
      { issue: "No Website / Product Catalogue", impact: "High", detail: "E-commerce or a simple product catalogue page allows customers to browse inventory before visiting. Without it, Skanda Bags loses to online retailers (Amazon, Flipkart) for the digital discovery moment." },
      { issue: "No Seasonal Campaign Strategy", impact: "Medium", detail: "School bag season (April–June) and festival gifting season are the two highest-revenue windows for bag retail. Without GMB posts, Google Ads, or social strategy, both windows are missed." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "Justdial", tier: 1, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
      { name: "Bing Places", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Complete GMB profile: hours, photos, product categories", "WhatsApp review request to recent customers", "Upload 20+ product photos: school bags, travel bags, laptop bags", "Add store exterior and interior photos"],
      days60: ["List on Justdial with full product category mapping", "Facebook page with weekly product posts", "GMB posts: seasonal promotions, new arrivals, offers", "Reach 30+ reviews through in-store QR code campaign"],
      days90: ["Target 'bags shop Tirupati', 'school bags near me' Maps Pack", "School bag season campaign: Google Ads + Social", "Simple product catalogue website with WhatsApp order CTA", "Festival season campaign: gifting bags, luggage sets"],
      days120: ["Maps Pack Top-3 for bags + retail keywords", "Seasonal campaign calendar running: school + festival + travel", "Instagram shop: product photos with price + WhatsApp order", "Repeat customer program via WhatsApp Business"],
    },
    heiDigiWillDo: ["GMB product photo shoot strategy + upload (20+ images)", "Review collection: in-store QR code + WhatsApp request system", "Justdial listing + category optimisation", "School bag season Google Ads campaign (April–June)", "Facebook + Instagram product posts: weekly visual content", "Maps Pack strategy: bags shop Tirupati keyword domination"],
  },
  {
    id: "teen-eco",
    password: "heidigiteeneco",
    name: "Teen Eco",
    category: "Eco Products & Sustainability",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 4.2, reviews: 5, benchmarkReviews: 40,
    mapsPack: "Invisible",
    visibilityScore: 15, trustScore: 18, conversionScore: 20, authorityScore: 12,
    website: "None", phone: "N/A", icon: "◈",
    revenueLeakage: "₹1–4L/year",
    tagline: "A sustainability brand — missing the B2B channels where eco demand is growing.",
    executiveSummary: "Teen Eco operates in a category with strong institutional demand growth. Corporates, schools, and government bodies actively seek eco-product suppliers for CSR compliance. With 5 reviews, no B2B directory presence, and no website, Teen Eco is entirely reliant on offline word-of-mouth in a category where institutional procurement begins online.",
    competitors: [
      { name: "Eco Earth India", reviews: 38, rating: 4.4 },
      { name: "Green Tirupati", reviews: 24, rating: 4.2 },
      { name: "Sustainable Mart", reviews: 18, rating: 4.3 },
    ],
    gmbIssues: [
      { issue: "5 Reviews in a Credibility-Sensitive Category", impact: "Critical", detail: "Eco product buyers — especially institutional purchasers — are skeptical. Without 30+ reviews demonstrating consistent product quality, corporate procurement teams won't shortlist." },
      { issue: "Missing B2B Channels Entirely", impact: "Critical", detail: "IndiaMART, TradeIndia, and GeM (Government e-Marketplace) are the three channels where bulk eco-product orders originate. Zero presence means zero institutional revenue." },
      { issue: "No Product Documentation", impact: "High", detail: "Corporate buyers need eco-certifications, material specifications, and brand compliance documentation before placing orders. Without digital documentation, every sales conversation starts from scratch." },
      { issue: "No Website — Institutional Deals Require It", impact: "High", detail: "Any order above ₹50,000 from corporate or government buyers requires vendor due diligence. Without a website, Teen Eco cannot pass the vendor qualification stage." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "IndiaMART", tier: 2, status: "missing" },
      { name: "TradeIndia", tier: 2, status: "missing" },
      { name: "Justdial", tier: 1, status: "missing" },
    ],
    roadmap: {
      days30: ["Complete GMB profile with eco product category keywords", "IndiaMART registration with full product catalogue", "Collect first 20 reviews from existing customers", "Document eco-certifications and product specifications"],
      days60: ["Build company website: products, certifications, B2B inquiry form", "TradeIndia and Justdial listings", "GMB posts: eco product features, CSR use cases, certifications", "Corporate outreach to 10 local companies for CSR procurement"],
      days90: ["GeM registration for government procurement eligibility", "Target 'eco products Tirupati', 'sustainable supplier Tirupati'", "Corporate gifting season campaign (Oct–Dec)", "Build case studies: corporate clients who use eco products"],
      days120: ["B2B pipeline: 5+ institutional clients active", "GeM active: government order pipeline", "Maps Pack visibility for eco category", "Annual CSR procurement partner status with 2+ corporates"],
    },
    heiDigiWillDo: ["GMB rebuild: eco category keywords + product photos", "IndiaMART B2B catalogue: eco product specifications", "GeM registration strategy: government procurement channel", "Corporate outreach campaign: CSR procurement positioning", "Website: products, certifications, B2B inquiry + WhatsApp CTA", "Review collection from B2B clients: institutional credibility build"],
  },
  {
    id: "star-dental",
    password: "heidigistardental",
    name: "Star Dental",
    category: "Dental Clinic",
    location: "Tirupati",
    status: "MODERATE",
    statusColor: "#f59e0b",
    rating: 4.4, reviews: 45, benchmarkReviews: 150,
    mapsPack: "Pack Position 3–5",
    visibilityScore: 52, trustScore: 48, conversionScore: 44, authorityScore: 40,
    website: "None", phone: "N/A", icon: "◉",
    revenueLeakage: "₹6–18L/year",
    tagline: "A credible dental clinic — not yet capturing its share of high-value treatment searches.",
    executiveSummary: "Star Dental has reviews and Maps presence, but is consistently outranked for the high-value procedure searches that drive clinic revenue. 'Dental implants Tirupati', 'teeth whitening Tirupati', 'braces cost Tirupati' — these searches go to whoever lists those services on GMB with review authority. The clinic is competing only on 'dentist near me' when it should own multiple high-value procedure keywords.",
    competitors: [
      { name: "Smile Care Dental", reviews: 189, rating: 4.5 },
      { name: "Apollo Dental", reviews: 156, rating: 4.4 },
      { name: "32 Pearls Dental", reviews: 98, rating: 4.3 },
    ],
    gmbIssues: [
      { issue: "45 Reviews vs 150+ Benchmark — Mid-Pack Trap", impact: "High", detail: "Star Dental has enough reviews to appear in Maps, but not enough to be the automatic first choice. Patients in the consideration phase choose clinics with 100+ reviews over those with 45." },
      { issue: "No Procedure-Specific Services Listed", impact: "High", detail: "Dental implants, veneers, invisalign, root canal — each is a separate high-value search. Without individual GMB service listings for each procedure, the clinic ranks only for generic 'dentist Tirupati'." },
      { issue: "No Before/After Cases on GMB", impact: "High", detail: "Visual transformation photos — teeth whitening, braces, veneers — are the single most effective conversion driver in dental. Patients make decisions visually. Current GMB has none." },
      { issue: "No Practo or Lybrate Profile", impact: "Medium", detail: "Dental patients in Tirupati use Practo to compare clinics, read doctor profiles, and book appointments. Absence from Practo means missing a significant secondary discovery channel." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "active" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Practo", tier: 2, status: "missing" },
      { name: "Lybrate", tier: 2, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "active" },
    ],
    roadmap: {
      days30: ["List 12 dental procedures as individual GMB services with descriptions", "Post-appointment review request: WhatsApp message with direct link", "Upload before/after photos: whitening, braces, veneers (with consent)", "Fix GMB profile: hours, appointment booking URL, description"],
      days60: ["Register on Practo with full doctor profiles and procedure listings", "Lybrate listing with clinic photos and reviews", "Target 40+ reviews: patient WhatsApp follow-up campaign", "Weekly GMB posts: patient education, procedure spotlights, tips"],
      days90: ["Target Maps Pack Top-3 for 'dental clinic Tirupati', 'dentist near me'", "Google Ads for high-value: 'dental implants Tirupati', 'braces Tirupati'", "Procedure-specific landing pages for high-intent searches", "Video content: clinic tour, doctor introduction, procedure explainers"],
      days120: ["Maps Pack #1 for dental category", "Practo + Lybrate contributing 20% of new patient volume", "Procedure-specific ranking: implants, whitening, braces keywords", "Review velocity engine: 10+ new reviews/month sustained"],
    },
    heiDigiWillDo: ["GMB procedure catalogue: 12 services with keyword descriptions", "Post-appointment review collection system: WhatsApp automation", "Before/after photo strategy: collection protocol + GMB upload", "Practo + Lybrate registration: full profile build", "Maps Pack strategy: dental + procedure keyword domination", "Google Ads: high-value dental treatment campaigns"],
  },
  {
    id: "milo-protein",
    password: "heidigimiloprotein",
    name: "Milo Protein",
    category: "Sports Nutrition & Supplements",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 4.0, reviews: 10, benchmarkReviews: 80,
    mapsPack: "Invisible",
    visibilityScore: 20, trustScore: 22, conversionScore: 18, authorityScore: 16,
    website: "None", phone: "N/A", icon: "◈",
    revenueLeakage: "₹4–12L/year",
    tagline: "Tirupati's gym community is searching for supplements — and not finding Milo.",
    executiveSummary: "The fitness supplement category in Tirupati has a growing demand base — gyms, athletes, students, and fitness enthusiasts — who research brands online before purchasing. Milo Protein has 10 reviews and zero digital infrastructure at a time when 'protein supplements Tirupati', 'whey protein near me', and 'gym supplements Tirupati' are active monthly searches going entirely to online competitors.",
    competitors: [
      { name: "Tirupati Nutrition Hub", reviews: 76, rating: 4.3 },
      { name: "Fit Zone Supplements", reviews: 54, rating: 4.2 },
      { name: "GNC Franchise Store", reviews: 48, rating: 4.1 },
    ],
    gmbIssues: [
      { issue: "10 Reviews — Invisible to Supplement Searches", impact: "Critical", detail: "Fitness buyers compare review counts as product legitimacy signals. 10 reviews against competitors with 50–80 positions Milo as a secondary or unproven option." },
      { issue: "No Product Catalogue on GMB", impact: "High", detail: "Protein powders, pre-workouts, amino acids — listing specific brands and products on GMB allows ranking for product-specific searches. 'Optimum Nutrition Tirupati', 'whey protein Tirupati' are live searches." },
      { issue: "Zero Gym Partnership Strategy", impact: "High", detail: "Gyms are the primary distribution and referral channel for supplements. Without gym partnerships visible on digital platforms, Milo misses the ecosystem that drives 60% of supplement retail revenue." },
      { issue: "No Social Proof of Product Quality", impact: "Medium", detail: "Supplement buyers scrutinize authenticity. No product photos, no brand certificates, no 'original dealer' signals on GMB creates doubt that drives buyers to online platforms instead." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "Justdial", tier: 1, status: "missing" },
      { name: "IndiaMART", tier: 2, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Complete GMB profile with supplement category and brand keywords", "Product photo upload: protein brands, supplement range, store", "Review campaign: gym partner client outreach", "WhatsApp Business for supplement enquiries"],
      days60: ["Gym partnership program: 5 local gyms with referral system", "Facebook + Instagram: fitness content + product promotions", "GMB posts: new product arrivals, fitness tips, brand spotlights", "Justdial listing with full product category mapping"],
      days90: ["Target 'supplement store Tirupati', 'protein powder Tirupati' Maps Pack", "Instagram shop: product catalogue with WhatsApp order CTA", "Google Ads for high-intent supplement searches", "30+ reviews through gym partner network"],
      days120: ["Maps Pack Top-3 for fitness + supplement keywords", "Gym referral network: 10+ partner gyms active", "Online order pipeline: 20+ orders/month via WhatsApp", "Branded content: local fitness influencer collaborations"],
    },
    heiDigiWillDo: ["GMB product catalogue: supplement brands + keyword mapping", "Gym partnership program: referral system design", "Facebook + Instagram fitness content calendar", "Review collection from gym partners and customers", "Google Ads: supplement + fitness keyword campaigns", "WhatsApp Business: product catalogue + order system"],
  },
  {
    id: "maruthi-hospital",
    password: "heidigimaruthihospital",
    name: "Sri Maruthi Hospital",
    category: "Multi-Specialty Hospital",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 3.9, reviews: 22, benchmarkReviews: 200,
    mapsPack: "Not Top-3",
    visibilityScore: 28, trustScore: 25, conversionScore: 22, authorityScore: 20,
    website: "None", phone: "N/A", icon: "⬡",
    revenueLeakage: "₹20–60L/year",
    tagline: "A multi-specialty hospital — invisible at the moment patients are choosing where to go.",
    executiveSummary: "Healthcare is the highest-trust search category. Patients choosing hospitals research online first — checking ratings, reading reviews, and comparing facilities. Sri Maruthi Hospital with 22 reviews and a 3.9 rating is starting from a credibility deficit in a category where hospitals with 200+ reviews and 4.3+ ratings dominate. Each day of digital invisibility represents lost patients who chose another facility.",
    competitors: [
      { name: "SVIMS Hospital", reviews: 312, rating: 4.3 },
      { name: "Ruia Hospital", reviews: 245, rating: 4.2 },
      { name: "Viswabharathi Hospital", reviews: 178, rating: 4.4 },
    ],
    gmbIssues: [
      { issue: "3.9 Rating — Below Healthcare Trust Threshold", impact: "Critical", detail: "Patients will not choose a hospital below 4.0 when alternatives are available. The 3.9 rating is a direct patient-acquisition blocker. Negative review management and fresh patient reviews are urgent." },
      { issue: "22 Reviews in a 200+ Category", impact: "Critical", detail: "Hospital searches show Maps Pack exclusively to facilities with high review authority. 22 reviews means Sri Maruthi is invisible for every 'hospital near me' search in Tirupati." },
      { issue: "No Specialty Listings", impact: "High", detail: "'Cardiology Tirupati', 'orthopaedic surgeon Tirupati', 'maternity hospital Tirupati' — each specialty is a separate high-intent search. Without specialty service listings, the hospital ranks only for generic terms." },
      { issue: "No Website or Patient Portal", impact: "High", detail: "Patients researching hospitals need to see doctor profiles, specialty departments, facilities, and contact information. Without a website, every patient comparison defaults to competitors with full digital presence." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "Practo", tier: 1, status: "missing" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Lybrate", tier: 2, status: "missing" },
      { name: "Facebook Business", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Address 3.9 rating: respond to all reviews, collect fresh patient reviews", "GMB specialty service listings: 10+ departments", "Practo registration with full doctor profiles and specialties", "Upload facility photos: wards, OT, waiting area, equipment"],
      days60: ["Hospital website: specialties, doctors, facilities, emergency contact", "Post-discharge review request via patient WhatsApp", "Reach 4.0+ rating through fresh review campaign", "Lybrate listing with doctor profiles"],
      days90: ["Target Maps Pack for 'hospital Tirupati', 'specialist near me'", "Google Ads for specialty searches: cardiology, ortho, maternity", "Video content: facility tour, doctor introductions", "60+ reviews — first Maps Pack consideration threshold"],
      days120: ["Maps Pack Top-3 for hospital + specialty keywords", "Practo + Lybrate contributing 15% of new patient volume", "4.2+ rating sustained with review management system", "Specialty-specific search visibility for all departments"],
    },
    heiDigiWillDo: ["GMB specialty catalogue: all departments with keyword descriptions", "Rating recovery plan: negative review response + fresh review campaign", "Practo + Lybrate full profile build for all specialists", "Hospital website: departments, doctors, facilities, emergency CTA", "Post-discharge review collection: WhatsApp automation", "Maps Pack strategy: hospital + specialty keyword domination"],
  },
  {
    id: "amyra-school",
    password: "heidigiamyraschool",
    name: "Amyra School",
    category: "Education — School",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 4.1, reviews: 15, benchmarkReviews: 100,
    mapsPack: "Invisible",
    visibilityScore: 25, trustScore: 20, conversionScore: 22, authorityScore: 18,
    website: "None", phone: "N/A", icon: "◉",
    revenueLeakage: "₹10–30L/year",
    tagline: "A school parents want to know about — but can't find when they search.",
    executiveSummary: "School admission decisions are research-intensive. Parents compare schools on Google, SchoolMyKids, and Justdial before shortlisting. Amyra School with 15 reviews and no website is invisible at the most critical discovery moment. Each academic year, hundreds of families search for schools in Tirupati. Amyra is absent from that conversation.",
    competitors: [
      { name: "Sri Venkateswara School", reviews: 145, rating: 4.4 },
      { name: "Tirupati Public School", reviews: 98, rating: 4.2 },
      { name: "Bhashyam School", reviews: 78, rating: 4.5 },
    ],
    gmbIssues: [
      { issue: "15 Reviews — Parents Won't Shortlist Without 50+", impact: "Critical", detail: "School research by parents is thorough. 15 reviews signals a school with low enrollment or low parent engagement. Competitors with 80–150 reviews automatically receive more inquiry calls." },
      { issue: "No Website — Admission Inquiries Lost", impact: "Critical", detail: "Parents searching for schools expect a website with curriculum, fees, facilities, faculty, and admission process. Without it, Amyra cannot compete for the digitally-driven parent segment." },
      { issue: "Not on SchoolMyKids or Admissiondesk", impact: "High", detail: "These platforms aggregate school data that parents use for comparison. Amyra's absence from education-specific platforms means missing a dedicated high-intent audience." },
      { issue: "No Academic Year Campaign Strategy", impact: "Medium", detail: "Admission season (November–February) is the highest-intent window for school searches. Without Google Ads, GMB promotions, or social campaigns during this window, Amyra misses peak demand." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "weak" },
      { name: "SchoolMyKids", tier: 2, status: "missing" },
      { name: "Admissiondesk", tier: 2, status: "missing" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Facebook Business", tier: 3, status: "missing" },
    ],
    roadmap: {
      days30: ["Complete GMB profile: facilities, curriculum, admission process", "Parent review campaign: current parent WhatsApp request", "Upload school photos: classrooms, playground, labs, events", "SchoolMyKids registration with full school profile"],
      days60: ["School website: curriculum, fees, faculty, facilities, admission form", "Admissiondesk listing with comparison-ready data", "Facebook page with school events, achievements, notices", "Reach 40+ reviews from parent community"],
      days90: ["Target Maps Pack for 'school Tirupati', 'CBSE school Tirupati'", "Admission season campaign: Google Ads + Facebook Ads (Nov–Feb)", "SEO: school name + curriculum + area keyword pages", "Student achievement posts on GMB and social"],
      days120: ["Maps Pack Top-3 for school + curriculum keywords", "Admission season digital pipeline: 50+ inquiry forms/month", "Alumni and parent community as review velocity engine", "Annual admission campaign calendar (automated)"],
    },
    heiDigiWillDo: ["GMB school profile: full curriculum + facilities + admission", "Parent review collection campaign: WhatsApp + QR system", "School website: admission focus + fee structure + faculty", "SchoolMyKids + Admissiondesk registration", "Admission season campaign: Google + Facebook Ads", "Maps Pack strategy: school category keyword domination"],
  },
  {
    id: "brandsdaddy",
    password: "heidigibrandsdaddy",
    name: "BrandsDaddy",
    category: "Safety Equipment B2B",
    location: "Tirupati",
    status: "CRITICAL",
    statusColor: "#ef4444",
    rating: 0, reviews: 0, benchmarkReviews: 30,
    mapsPack: "Invisible",
    visibilityScore: 8, trustScore: 5, conversionScore: 10, authorityScore: 6,
    website: "None", phone: "N/A", icon: "⬛",
    revenueLeakage: "₹8–25L/year",
    tagline: "A B2B safety supplier with zero digital presence in a relationship-driven category.",
    executiveSummary: "BrandsDaddy operates in safety equipment — a B2B category where procurement officers and site managers vet suppliers online before first contact. With no GMB, no reviews, and no trade directory presence, every competitor with even basic listings captures the inbound enquiry traffic that BrandsDaddy is generating through offline relationships but losing online.",
    competitors: [
      { name: "Safety First India", reviews: 32, rating: 4.3 },
      { name: "Tirupati Safety Mart", reviews: 24, rating: 4.1 },
      { name: "Industrial Safety Hub", reviews: 18, rating: 4.4 },
    ],
    gmbIssues: [
      { issue: "No GMB Profile — Zero Discoverability", impact: "Critical", detail: "Any contractor, builder, or factory manager searching 'safety equipment supplier Tirupati' finds zero BrandsDaddy results. The business is entirely reliant on word-of-mouth in a search-driven procurement world." },
      { issue: "No B2B Trade Directory Presence", impact: "Critical", detail: "IndiaMART and TradeIndia are the primary procurement research channels for B2B buyers. BrandsDaddy's absence from both platforms means it doesn't exist in the consideration set for the majority of B2B buyers." },
      { issue: "No Product Documentation Online", impact: "High", detail: "Safety equipment buyers need specification sheets, brand certifications, compliance documentation, and product codes before placing orders. Without a digital product catalogue, sales conversations start at zero every time." },
      { issue: "No Government/Tender Visibility", impact: "Medium", detail: "Government infrastructure projects in AP require safety equipment vendors. Without GeM registration and an online presence, BrandsDaddy misses this high-value institutional channel." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "missing" },
      { name: "IndiaMART", tier: 1, status: "missing" },
      { name: "TradeIndia", tier: 2, status: "missing" },
      { name: "ExportIndia", tier: 3, status: "missing" },
      { name: "Justdial B2B", tier: 2, status: "missing" },
    ],
    roadmap: {
      days30: ["Create and verify Google Business Profile as priority one", "Register on IndiaMART with full product catalogue", "First 20 reviews: client outreach via WhatsApp", "Document all product specs, brands, certifications digitally"],
      days60: ["TradeIndia and ExportIndia listings", "B2B product catalogue: categories, brands, specifications, price ranges", "Website: company profile, product catalogue, enquiry form", "Justdial B2B listing with procurement-focused profile"],
      days90: ["GeM seller registration for government procurement", "Target 'safety equipment Tirupati', 'PPE supplier Tirupati' keywords", "WhatsApp Business for B2B order enquiry management", "30+ reviews from B2B client base"],
      days120: ["GeM active: government order pipeline", "IndiaMART generating 5+ qualified B2B enquiries/month", "Maps Pack visibility for safety equipment category", "Annual tender calendar and bid preparation system"],
    },
    heiDigiWillDo: ["GMB creation + full B2B profile setup", "IndiaMART product catalogue: full category and specification listing", "B2B review collection from existing client base", "TradeIndia + ExportIndia listings", "Safety equipment website: catalogue + enquiry management", "GeM registration strategy for government procurement"],
  },
  {
    id: "sajja",
    password: "heidigisajja",
    name: "Dr. Sajja's Skin & Laser Clinic",
    category: "Dermatology & Cosmetology",
    location: "Bhavani Nagar, Tirupati (+ Air Bypass Road)",
    status: "MODERATE",
    statusColor: "#f59e0b",
    rating: 4.2, reviews: 525, benchmarkReviews: 700,
    mapsPack: "Strong Presence (exact position needs rank tracking)",
    visibilityScore: 82, trustScore: 78, conversionScore: 74, authorityScore: 80,
    website: "drsajjas.com", phone: "94408 30455 / 93914 93200 / 73309 73380", icon: "◉",
    revenueLeakage: "Estimate pending audit",
    tagline: "Strong local authority — 525 reviews, but rating and two-location consistency are the real growth levers.",
    executiveSummary: "Dr. Sajja's Skin & Laser Clinic is led by Dr. Prakash Sajja (MBBS, M.D. D.V.L.) and is already an established digital business with a Google Business Profile, official website, WhatsApp, Instagram, Facebook, Practo, Lybrate and LinkedIn presence. 525 Google reviews is a serious trust asset, but the 4.2 rating despite that volume signals a review-quality gap, not a review-volume gap. Official business information lists two Tirupati locations — Bhavani Nagar (18-1-514, near Reliance Trends / V.V. Mahal Road) and MR Palli Circle, Air Bypass Road (1st Floor, 23-8-158 A, above Yes Bank) — whose Google Business Profile setup and NAP consistency need a technical audit. All scores below are preliminary HeiDigi intelligence estimates based on publicly visible signals, not official Google metrics, and any revenue figures require a transparent calculation before use in client materials. The opportunity is optimise-and-dominate, not fix-basic-visibility.",
    competitors: [
      { name: "Kolors Healthcare", reviews: 280, rating: 4.4 },
      { name: "Partha Skin & Hair", reviews: 195, rating: 4.3 },
      { name: "Derma Care Clinic", reviews: 120, rating: 4.4 },
    ],
    gmbIssues: [
      { issue: "525 Reviews but Only 4.2 Rating", impact: "High", detail: "High review volume with a middling rating means recent review sentiment is dragging the average down. Priority is a review sentiment audit (last 100–200 reviews) classified by waiting time, staff behaviour, pricing and communication — not another 'collect more reviews' push." },
      { issue: "Two-Location Digital Consistency — Needs Verification", impact: "High", detail: "Official business info lists two locations: Bhavani Nagar (18-1-514, near Reliance Trends / V.V. Mahal Road — 94408 30455 / 93914 93200) and MR Palli Circle, Air Bypass Road (1st Floor, 23-8-158 A, above Yes Bank — 73309 73380). Recommended audit: confirm each has its own eligible, correctly configured Google Business Profile, separate location page, consistent NAP, location-specific tracking and matching directory citations — otherwise Google can suppress or merge listings and patients get sent to the wrong branch." },
      { issue: "Platform Fragmentation", impact: "Medium", detail: "Presence confirmed on Google, Practo, Lybrate, Justdial, Instagram (@drsajjas_hospital), Facebook and LinkedIn — but consistency and activity level across all of them needs a proper audit rather than assuming they're all working equally hard." },
      { issue: "Conversion Tracking Maturity Unverified", impact: "Medium", detail: "No confirmed GA4 / Search Console / Ads conversion tracking. Without this, HeiDigi can't attribute which channel (Maps, organic, Instagram, Ads) is actually driving appointments." },
    ],
    platforms: [
      { name: "Google Business Profile", tier: 1, status: "active" },
      { name: "Practo", tier: 1, status: "active" },
      { name: "Lybrate", tier: 2, status: "active" },
      { name: "Justdial", tier: 1, status: "active" },
      { name: "Instagram", tier: 2, status: "active" },
      { name: "Facebook", tier: 2, status: "active" },
      { name: "LinkedIn", tier: 3, status: "active" },
    ],
    roadmap: {
      days30: ["Full GMB audit across both locations (Bhavani Nagar + Air Bypass Road)", "Review sentiment audit on latest 100–200 reviews, categorise complaints", "Verify NAP consistency across Google, Practo, Lybrate, Justdial, socials", "Install/verify GA4, Search Console and Ads conversion tracking"],
      days60: ["Compliant post-visit review-response workflow for both branches", "Fix any location-page or listing inconsistencies found in audit", "Launch treatment-specific content plan (hair, acne, laser, pigmentation)", "Improve appointment/WhatsApp conversion flow"],
      days90: ["Target high-intent treatment keywords: hair transplant, HydraFacial, laser hair removal, acne scar Tirupati", "Launch/optimise Google Search campaigns for top treatments", "Track leads by treatment category and by location", "Strengthen both locations' Maps Pack presence independently"],
      days120: ["Rating trend visibly improving with recent review velocity", "Both locations independently ranking and NAP-consistent", "Monthly reporting built around leads/appointments by treatment, not vanity metrics", "Full treatment-level SEO authority: dermatology, hair, laser, cosmetic"],
    },
    heiDigiWillDo: ["Review sentiment audit + compliant response workflow", "Two-location GMB/NAP consistency audit and fix", "GA4 / Search Console / Ads conversion tracking setup", "Treatment-level keyword mapping across 5 service clusters", "Platform consistency audit: Google, Practo, Lybrate, Justdial, Instagram, Facebook", "Monthly performance dashboard by location and treatment"],
  },
];

// ─── UTILS ─────────────────────────────────────────────────────────────────────
const WA_URL = "https://wa.me/917799699783";
const openWA = (msg = "") => window.open(`${WA_URL}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`, "_blank");

function useCountUp(target, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const steps = 60;
    const interval = duration / steps;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * Math.min(eased, 1)));
      if (frame >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, [target, duration, start]);
  return val;
}

function useInView(ref, threshold = 0.2) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return visible;
}

// ─── SCORE RING ─────────────────────────────────────────────────────────────────
function ScoreRing({ score, label, color = "#6366f1", size = 72, animate = false }) {
  const r = size / 2 - 7;
  const circ = 2 * Math.PI * r;
  const offset = animate ? circ - (score / 100) * circ : circ;
  const [dash, setDash] = useState(circ);
  useEffect(() => {
    if (animate) {
      const t = setTimeout(() => setDash(circ - (score / 100) * circ), 200);
      return () => clearTimeout(t);
    }
    setDash(circ - (score / 100) * circ);
  }, [animate, score, circ]);
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="5" />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="5"
            strokeDasharray={circ} strokeDashoffset={dash} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-bold text-sm leading-none" style={{ color }}>{score}</span>
        </div>
      </div>
      <span className="text-[10px] tracking-wider uppercase text-gray-400 font-medium">{label}</span>
    </div>
  );
}

// ─── STATUS BADGE ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = {
    CRITICAL: "bg-red-50 text-red-600 border border-red-100",
    MODERATE: "bg-amber-50 text-amber-600 border border-amber-100",
    STRONG: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  };
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase ${cfg[status] || cfg.MODERATE}`}>
      {status}
    </span>
  );
}

// ─── BUSINESS CARD ─────────────────────────────────────────────────────────────
function BusinessCard({ biz, onClick, index }) {
  const gap = biz.benchmarkReviews - biz.reviews;
  const pct = Math.min((biz.reviews / biz.benchmarkReviews) * 100, 100);
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white border border-gray-100 rounded-2xl p-5 hover:border-gray-300 hover:shadow-xl transition-all duration-300"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base font-bold"
            style={{ backgroundColor: biz.statusColor + "15", color: biz.statusColor }}>
            {biz.icon}
          </div>
          <div>
            <div className="font-semibold text-gray-900 text-sm leading-tight">{biz.name}</div>
            <div className="text-[11px] text-gray-600 font-semibold mt-0.5">{biz.category}</div>
          </div>
        </div>
        <StatusBadge status={biz.status} />
      </div>

      {/* Review progress */}
      <div className="mb-4">
        <div className="flex justify-between text-[11px] font-semibold mb-1.5">
          <span className="font-bold text-gray-900">{biz.reviews} reviews</span>
          <span className="text-gray-700 font-semibold">Benchmark: {biz.benchmarkReviews}</span>
        </div>
        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${pct}%`, backgroundColor: biz.statusColor }} />
        </div>
      </div>

      {/* Mini scores */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { l: "Visibility", v: biz.visibilityScore },
          { l: "Trust", v: biz.trustScore },
          { l: "Conversion", v: biz.conversionScore },
        ].map(s => (
          <div key={s.l} className="bg-white border border-gray-200 rounded-lg p-2 text-center">
            <div className="text-[10px] text-gray-700 font-bold uppercase tracking-wide mb-0.5">{s.l}</div>
            <div className="text-sm font-bold text-gray-900">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div className="text-[11px] font-semibold text-gray-800">
          <span className="font-medium text-gray-700">{biz.rating > 0 ? `${biz.rating}★` : "No rating"}</span>
          {" · "}{biz.mapsPack}
        </div>
        <div className="text-[11px] font-semibold" style={{ color: biz.statusColor }}>
          {gap > 0 ? `−${gap} reviews` : "Above benchmark ✓"}
        </div>
      </div>

      {/* Leakage indicator */}
      <div className="mt-3 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0"></div>
        <span className="text-[10px] text-red-500 font-medium">Est. revenue leakage: {biz.revenueLeakage}</span>
      </div>
    </div>
  );
}

// ─── NARRATIVE FLOW SECTION ───────────────────────────────────────────────────
function NarrativeSection() {
  const ref = useRef(null);
  const visible = useInView(ref, 0.1);
  const steps = [
    {
      num: "01",
      headline: "Your business is weak in search.",
      body: "Most Tirupati businesses have incomplete GMB profiles, incorrect information, and fewer than 20% of the reviews their top competitors have. Invisible in Maps Pack.",
      color: "#ef4444",
      icon: "↓"
    },
    {
      num: "02",
      headline: "Competitors are winning your customers.",
      body: "While your business goes undiscovered, local competitors with 80–250 reviews capture every search query in your category — 'near me', 'best in Tirupati', your exact services.",
      color: "#f59e0b",
      icon: "→"
    },
    {
      num: "03",
      headline: "Revenue is leaking every single day.",
      body: "Each day of invisibility costs real money. A steel dealer with 2 reviews loses bulk B2B orders. A hospital with 3.9 stars loses patients. A builder with no website loses crore-value inquiries.",
      color: "#8b5cf6",
      icon: "↗"
    },
    {
      num: "04",
      headline: "The opportunity is quantifiable and winnable.",
      body: "Every business in this audit has a clear path to Maps Pack Top-3 within 90–120 days. The strategy is not generic. It is specific to your category, your competitors, your review gap.",
      color: "#6366f1",
      icon: "◎"
    },
    {
      num: "05",
      headline: "HeiDigi knows exactly what to fix.",
      body: "This platform is not a report. It is a live intelligence system built by HeiDigi after auditing 15 Tirupati businesses against 25+ platforms and 100+ data points. We know your market.",
      color: "#10b981",
      icon: "✓"
    },
  ];
  return (
    <div ref={ref} className="py-20 bg-gray-950">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-xs tracking-widest uppercase text-gray-500 mb-3">The Real Problem</div>
          <h2 className="text-3xl font-bold text-white leading-tight">
            Why most Tirupati businesses<br />
            <span style={{ color: "#6366f1" }}>never reach their potential</span>
          </h2>
        </div>
        <div className="space-y-0">
          {steps.map((step, i) => (
            <div key={i}
              className={`flex gap-8 items-start pb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border"
                  style={{ borderColor: step.color, color: step.color, backgroundColor: step.color + "12" }}>
                  {step.num}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 mt-3" style={{ backgroundColor: step.color + "30", minHeight: "40px" }} />
                )}
              </div>
              <div className="pt-2 pb-4">
                <h3 className="text-lg font-bold text-white mb-2" style={{ color: i === 4 ? step.color : "white" }}>
                  {step.headline}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xl">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── BUSINESS DETAIL PAGE ──────────────────────────────────────────────────────
function BusinessPage({ biz, onBack }) {
  const [tab, setTab] = useState("overview");
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "gmb", label: "GMB Analysis" },
    { id: "competitors", label: "Competitors" },
    { id: "platforms", label: "Platforms" },
    { id: "roadmap", label: "Roadmap" },
    { id: "heidigi", label: "HeiDigi Plan" },
  ];

  const topCompetitor = biz.competitors?.[0]?.reviews || biz.benchmarkReviews;
  const reviewGap = biz.benchmarkReviews - biz.reviews;
  const monthsToClose = Math.ceil(reviewGap / 12);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
          {onBack && (
            <button onClick={onBack}
              className="flex items-center gap-2 text-xs text-gray-400 hover:text-gray-700 mb-3 transition-colors font-medium tracking-wide uppercase">
              ← Intelligence Grid
            </button>
          )}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0"
                style={{ backgroundColor: biz.statusColor + "15", color: biz.statusColor }}>
                {biz.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl font-bold text-gray-900">{biz.name}</h1>
                  <StatusBadge status={biz.status} />
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{biz.category} · {biz.location}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex gap-4">
                {[
                  { label: "Visibility", val: biz.visibilityScore, color: "#6366f1" },
                  { label: "Trust", val: biz.trustScore, color: "#10b981" },
                  { label: "Conversion", val: biz.conversionScore, color: "#f59e0b" },
                  { label: "Authority", val: biz.authorityScore, color: "#8b5cf6" },
                ].map(s => <ScoreRing key={s.label} score={s.val} label={s.label} color={s.color} size={64} animate />)}
              </div>
              <button onClick={() => openWA(`Hi, I want to improve my rankings for ${biz.name}`)}
                className="flex-shrink-0 bg-gray-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-800 transition-colors">
                Fix My Visibility →
              </button>
            </div>
          </div>

          {/* Mobile score rings */}
          <div className="flex gap-3 mt-3 md:hidden">
            {[
              { label: "VIS", val: biz.visibilityScore, color: "#6366f1" },
              { label: "TRUST", val: biz.trustScore, color: "#10b981" },
              { label: "CONV", val: biz.conversionScore, color: "#f59e0b" },
              { label: "AUTH", val: biz.authorityScore, color: "#8b5cf6" },
            ].map(s => <ScoreRing key={s.label} score={s.val} label={s.label} color={s.color} size={56} animate />)}
          </div>

          <div className="flex gap-1 mt-4 overflow-x-auto pb-1 scrollbar-hide">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`px-4 py-2 text-xs rounded-lg whitespace-nowrap transition-all font-medium ${tab === t.id ? "bg-gray-900 text-white" : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-5">
            {/* Critical Alert */}
            {biz.status === "CRITICAL" && (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5 flex gap-4">
                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-red-800 mb-1">Critical Visibility Gap Detected</div>
                  <p className="text-xs text-red-600 leading-relaxed">
                    {biz.name} is missing an estimated <strong>{biz.revenueLeakage}</strong> in annual revenue
                    due to digital invisibility. Every month without action widens the gap against competitors
                    who are actively building their Maps Pack position.
                  </p>
                </div>
              </div>
            )}

            {/* Executive Summary */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold mb-3">Strategic Intelligence</div>
              <blockquote className="text-base font-semibold text-gray-800 border-l-3 pl-4 mb-4 italic leading-relaxed"
                style={{ borderLeft: `3px solid ${biz.statusColor}` }}>
                "{biz.tagline}"
              </blockquote>
              <p className="text-sm text-gray-600 leading-relaxed">{biz.executiveSummary}</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Reviews", val: biz.reviews, sub: `Benchmark: ${biz.benchmarkReviews}`, color: biz.statusColor },
                { label: "Rating", val: biz.rating > 0 ? `${biz.rating}★` : "N/A", sub: "Google Maps", color: "#6366f1" },
                { label: "Maps Pack", val: biz.mapsPack, sub: "Current position", color: "#f59e0b" },
                { label: "Revenue Leakage", val: biz.revenueLeakage, sub: "Est. annual loss", color: "#ef4444" },
              ].map(m => (
                <div key={m.label} className="bg-white border border-gray-100 rounded-2xl p-4">
                  <div className="text-[10px] tracking-widest uppercase text-gray-400 mb-2">{m.label}</div>
                  <div className="text-lg font-bold leading-tight" style={{ color: m.color }}>{m.val}</div>
                  <div className="text-[10px] text-gray-400 mt-1">{m.sub}</div>
                </div>
              ))}
            </div>

            {/* Review gap visualization */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold mb-4">Competitive Review Gap</div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-semibold text-gray-900">{biz.name} (you)</span>
                    <span className="font-bold" style={{ color: biz.statusColor }}>{biz.reviews} reviews</span>
                  </div>
                  <div className="h-7 rounded-lg bg-gray-50 overflow-hidden relative">
                    <div className="h-full rounded-lg transition-all duration-1000"
                      style={{ width: `${Math.max((biz.reviews / topCompetitor) * 100, 3)}%`, backgroundColor: biz.statusColor + "30" }} />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold" style={{ color: biz.statusColor }}>
                      {biz.reviews}
                    </span>
                  </div>
                </div>
                {biz.competitors?.map(c => (
                  <div key={c.name}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-500">{c.name}</span>
                      <span className="text-gray-600 font-medium">{c.reviews} · {c.rating}★</span>
                    </div>
                    <div className="h-7 rounded-lg bg-gray-50 overflow-hidden relative">
                      <div className="h-full rounded-lg bg-gray-200 transition-all duration-1000"
                        style={{ width: `${(c.reviews / topCompetitor) * 100}%` }} />
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium">{c.reviews}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-amber-50 rounded-xl">
                <p className="text-xs text-amber-700 leading-relaxed">
                  At a review velocity of <strong>10–15/month</strong>, {biz.name} closes the {reviewGap}-review gap
                  in approximately <strong>{monthsToClose} months</strong> and enters Maps Pack consideration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* GMB ANALYSIS */}
        {tab === "gmb" && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold mb-5">GMB Issue Intelligence</div>
              <div className="space-y-3">
                {biz.gmbIssues?.map((issue, i) => {
                  const cfg = {
                    Critical: { bg: "bg-red-50", border: "border-red-100", badge: "bg-red-100 text-red-700", dot: "#ef4444" },
                    High: { bg: "bg-amber-50", border: "border-amber-100", badge: "bg-amber-100 text-amber-700", dot: "#f59e0b" },
                    Medium: { bg: "bg-blue-50", border: "border-blue-100", badge: "bg-blue-100 text-blue-700", dot: "#6366f1" },
                    Low: { bg: "bg-gray-50", border: "border-gray-100", badge: "bg-gray-100 text-gray-600", dot: "#9ca3af" },
                  };
                  const c = cfg[issue.impact] || cfg.Low;
                  return (
                    <div key={i} className={`${c.bg} border ${c.border} rounded-xl p-4`}>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="font-semibold text-gray-900 text-sm">{issue.issue}</div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${c.badge}`}>
                          {issue.impact}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{issue.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* GMB Completeness Audit */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold mb-4">Profile Completeness Audit</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "Profile Complete", ok: biz.visibilityScore > 60 },
                  { label: "Review Volume", ok: biz.reviews >= biz.benchmarkReviews * 0.5 },
                  { label: "Photos Present", ok: biz.trustScore > 50 },
                  { label: "Services Listed", ok: biz.conversionScore > 40 },
                  { label: "Posts Active", ok: biz.authorityScore > 50 },
                  { label: "Q&A Seeded", ok: biz.trustScore > 60 },
                  { label: "Hours Accurate", ok: !(biz.id === "metro-steel" || biz.id === "harini") },
                  { label: "Website Linked", ok: biz.website !== "None" && !!biz.website },
                ].map(item => (
                  <div key={item.label} className={`flex items-center gap-2.5 p-3 rounded-xl ${item.ok ? "bg-emerald-50 border border-emerald-100" : "bg-red-50 border border-red-100"}`}>
                    <span className={`text-sm font-bold ${item.ok ? "text-emerald-500" : "text-red-400"}`}>
                      {item.ok ? "✓" : "✗"}
                    </span>
                    <span className="text-xs text-gray-700 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMPETITORS */}
        {tab === "competitors" && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold mb-5">Competitor Intelligence</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left border-b border-gray-100">
                      {["Business", "Reviews", "Rating", "Maps Status", "Gap"].map(h => (
                        <th key={h} className="pb-3 text-[10px] uppercase tracking-widest text-gray-400 font-semibold pr-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    <tr>
                      <td className="py-3.5 pr-4">
                        <span className="font-bold text-gray-900">{biz.name}</span>
                        <span className="ml-2 text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-semibold">YOU</span>
                      </td>
                      <td className="py-3.5 pr-4 font-bold" style={{ color: biz.statusColor }}>{biz.reviews}</td>
                      <td className="py-3.5 pr-4 text-gray-600">{biz.rating > 0 ? `${biz.rating}★` : "—"}</td>
                      <td className="py-3.5 pr-4">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: biz.statusColor + "15", color: biz.statusColor }}>
                          {biz.mapsPack}
                        </span>
                      </td>
                      <td className="py-3.5 text-gray-400">—</td>
                    </tr>
                    {biz.competitors?.map(c => (
                      <tr key={c.name}>
                        <td className="py-3.5 pr-4 text-gray-700">{c.name}</td>
                        <td className="py-3.5 pr-4 font-semibold text-gray-900">{c.reviews}</td>
                        <td className="py-3.5 pr-4 text-gray-600">{c.rating}★</td>
                        <td className="py-3.5 pr-4">
                          <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">Ranked</span>
                        </td>
                        <td className="py-3.5">
                          <span className="text-[10px] font-semibold text-red-500">+{c.reviews - biz.reviews} ahead</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-gray-900 text-white rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-500 mb-2">Strategic Insight</div>
              <p className="text-sm text-gray-300 leading-relaxed">
                The <strong className="text-white">{reviewGap}-review gap</strong> between {biz.name} and category benchmark 
                represents a measurable Maps Pack ranking disadvantage. At 10–15 new reviews/month,
                this gap closes in <strong className="text-white">{monthsToClose} months</strong> — putting {biz.name}
                in active Maps Pack contention and driving an estimated <strong className="text-white">{biz.revenueLeakage}</strong> in
                recoverable annual revenue.
              </p>
            </div>
          </div>
        )}

        {/* PLATFORMS */}
        {tab === "platforms" && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold mb-5">3-Tier Platform Strategy</div>
              {[
                { tier: 1, label: "Mandatory", desc: "80% of ranking impact. Must own these.", color: "#ef4444" },
                { tier: 2, label: "High Priority", desc: "Category authority & secondary discovery.", color: "#f59e0b" },
                { tier: 3, label: "Authority Build", desc: "Long-tail signals & competitive moat.", color: "#6366f1" },
              ].map(({ tier, label, desc, color }) => {
                const tierPlatforms = biz.platforms?.filter(p => p.tier === tier) || [];
                if (!tierPlatforms.length) return null;
                const active = tierPlatforms.filter(p => p.status === "active").length;
                return (
                  <div key={tier} className="mb-6 last:mb-0">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg"
                        style={{ backgroundColor: color + "15", color }}>TIER {tier}</span>
                      <div>
                        <span className="text-xs font-semibold text-gray-800">{label}</span>
                        <span className="text-[10px] text-gray-400 ml-2">{desc}</span>
                      </div>
                      <div className="ml-auto text-[10px] text-gray-400">
                        {active}/{tierPlatforms.length} active
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {tierPlatforms.map(p => {
                        const statusCfg = {
                          active: { bg: "bg-emerald-50 border-emerald-100", icon: "✓", iconColor: "text-emerald-500", label: "Active" },
                          weak: { bg: "bg-amber-50 border-amber-100", icon: "⚠", iconColor: "text-amber-500", label: "Weak" },
                          missing: { bg: "bg-red-50 border-red-100", icon: "✗", iconColor: "text-red-400", label: "Missing" },
                        };
                        const sc = statusCfg[p.status] || statusCfg.missing;
                        return (
                          <div key={p.name} className={`flex items-center justify-between p-3 rounded-xl border ${sc.bg}`}>
                            <span className="text-xs text-gray-700 font-medium">{p.name}</span>
                            <div className="flex items-center gap-1.5">
                              <span className={`text-xs ${sc.iconColor} font-bold`}>{sc.icon}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ROADMAP */}
        {tab === "roadmap" && (
          <div className="space-y-4">
            <div className="bg-gray-950 text-white rounded-2xl p-6">
              <div className="text-[10px] tracking-widest uppercase text-gray-500 mb-2">Growth Execution Plan</div>
              <h3 className="text-xl font-bold">30 / 60 / 90 / 120 Day Roadmap</h3>
              <p className="text-gray-400 text-xs mt-1">Specific to {biz.name} · {biz.category} · Tirupati</p>
            </div>

            {[
              { key: "days30", label: "Days 1–30", phase: "Foundation", color: "#ef4444", items: biz.roadmap?.days30 || [] },
              { key: "days60", label: "Days 31–60", phase: "Momentum", color: "#f59e0b", items: biz.roadmap?.days60 || [] },
              { key: "days90", label: "Days 61–90", phase: "Acceleration", color: "#6366f1", items: biz.roadmap?.days90 || [] },
              { key: "days120", label: "Days 91–120", phase: "Domination", color: "#10b981", items: biz.roadmap?.days120 || [] },
            ].map((phase, pi) => (
              <div key={phase.key} className="bg-white border border-gray-100 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ backgroundColor: phase.color }}>
                    {pi + 1}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{phase.label}</div>
                    <div className="text-[10px] tracking-widest uppercase text-gray-400">{phase.phase}</div>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {phase.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold"
                        style={{ backgroundColor: phase.color + "15", color: phase.color }}>
                        {i + 1}
                      </div>
                      <span className="text-xs text-gray-600 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* HEIDIGI PLAN */}
        {tab === "heidigi" && (
          <div className="space-y-4">
            <div className="bg-gray-950 rounded-2xl p-8 text-white">
              <div className="text-[10px] tracking-widest uppercase text-gray-500 mb-3">HeiDigi Engagement</div>
              <h3 className="text-2xl font-bold mb-2">What HeiDigi Will Deliver</h3>
              <p className="text-gray-400 text-sm">
                Not a generic plan. These are the exact deliverables for <strong className="text-white">{biz.name}</strong>,
                based on this intelligence audit.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-6">
              <div className="space-y-3">
                {biz.heiDigiWillDo?.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-7 h-7 rounded-lg bg-gray-900 text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="text-sm text-gray-800 leading-relaxed font-medium">{item}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Card — NO PRICING */}
            <div className="bg-gray-900 rounded-2xl p-8">
              <div className="text-[10px] tracking-widest uppercase text-gray-500 mb-4">Next Step</div>
              <h3 className="text-xl font-bold text-white mb-3">
                Ready to fix {biz.name}'s visibility?
              </h3>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                This intelligence report is just the diagnostic. HeiDigi builds and executes the exact plan
                above — across GMB, platforms, reviews, and local search strategy — to move {biz.name}
                into Maps Pack and reclaim the <strong className="text-white">{biz.revenueLeakage}</strong> in
                estimated annual leakage.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={() => openWA(`Hi, I'm interested in HeiDigi's plan for ${biz.name}. Let's talk strategy.`)}
                  className="flex items-center justify-center gap-2 bg-white text-gray-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm">
                  <span>📱</span> Talk to HeiDigi
                </button>
                <button onClick={() => openWA(`Hi, I want a strategy call for ${biz.name}`)}
                  className="flex items-center justify-center gap-2 border border-gray-700 text-white font-medium px-6 py-3 rounded-xl hover:border-gray-500 transition-colors text-sm">
                  Request Strategy Call →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── HOME ───────────────────────────────────────────────────────────────────────
function Home({ onSelect }) {
  const [filter, setFilter] = useState("ALL");
  const heroRef = useRef(null);
  const heroVisible = useInView(heroRef, 0.1);

  const audited = useCountUp(15, 1600, heroVisible);
  const invisible = useCountUp(9, 1600, heroVisible);
  const avgGap = useCountUp(114, 1800, heroVisible);
  const totalLeakage = useCountUp(260, 2000, heroVisible);

  const filters = ["ALL", "CRITICAL", "MODERATE", "STRONG"];
  const filterCounts = {
    ALL: BUSINESSES.length,
    CRITICAL: BUSINESSES.filter(b => b.status === "CRITICAL").length,
    MODERATE: BUSINESSES.filter(b => b.status === "MODERATE").length,
    STRONG: BUSINESSES.filter(b => b.status === "STRONG").length,
  };
  const filtered = filter === "ALL" ? BUSINESSES : BUSINESSES.filter(b => b.status === filter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAV */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold tracking-tight">H</span>
            </div>
            <div>
              <div className="font-bold text-gray-900 text-sm leading-none">HeiDigi</div>
              <div className="text-[10px] text-gray-400 tracking-wide">Local SEO Intelligence</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs text-gray-500">
            <a href="tel:7799699783" className="hover:text-gray-800 transition-colors">+91 7799699783</a>
            <a href="https://heidigi.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-800 transition-colors">heidigi.com</a>
            <button onClick={() => openWA("Hi, I'd like to book a free strategy call with HeiDigi")}
              className="bg-gray-900 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-gray-800 transition-colors">
              Request Strategy Call
            </button>
          </div>
          <button onClick={() => openWA("Hi HeiDigi!")}
            className="md:hidden bg-gray-900 text-white px-3 py-2 rounded-lg text-xs font-semibold">
            Talk to Us
          </button>
        </div>
      </nav>

      {/* HERO */}
      <div ref={heroRef} className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 pb-14">
          <div className={`transition-all duration-700 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-1.5 text-[11px] font-semibold text-gray-600 mb-8 tracking-wide">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              Tirupati Local SEO Intelligence · June 2026
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4 tracking-tight">
              Tirupati's Local Business<br />
              <span className="text-gray-600">Visibility Gap Report</span>
            </h1>
            <p className="text-gray-700 max-w-xl text-base mb-10 leading-relaxed font-medium">
              15 businesses. 25+ platforms. 100+ data points. Competitor intelligence,
              revenue leakage estimates, and 120-day growth plans — built for this market.
            </p>

            {/* Animated stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl">
              {[
                { label: "Businesses Audited", val: audited, suffix: "", color: "#6366f1" },
                { label: "Invisible in Maps Pack", val: invisible, suffix: "", color: "#ef4444" },
                { label: "Avg Review Gap", val: avgGap, suffix: "", color: "#f59e0b" },
                { label: "Est. Total Revenue Leakage", val: `₹${totalLeakage}L+`, suffix: "", color: "#10b981", raw: true },
              ].map(s => (
                <div key={s.label} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: s.color }}>
                    {s.raw ? s.val : s.val}{s.suffix}
                  </div>
                  <div className="text-[11px] text-gray-700 font-semibold leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NARRATIVE SECTION */}
      <NarrativeSection />

      {/* INTELLIGENCE GRID */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Business Intelligence Grid</h2>
            <p className="text-sm text-gray-600 font-medium mt-1">Click any business to open its full intelligence report</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => {
              const fColors = { ALL: "#6366f1", CRITICAL: "#ef4444", MODERATE: "#f59e0b", STRONG: "#10b981" };
              return (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3.5 py-1.5 text-[11px] font-bold rounded-lg transition-all tracking-wide uppercase ${filter === f ? "text-white" : "bg-white border border-gray-200 text-gray-500 hover:border-gray-300"}`}
                  style={filter === f ? { backgroundColor: fColors[f] } : {}}>
                  {f} <span className="opacity-60 ml-1">{filterCounts[f]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((biz, i) => (
            <BusinessCard key={biz.id} biz={biz} onClick={() => onSelect(biz)} index={i} />
          ))}
        </div>
      </div>

      {/* PLATFORM FRAMEWORK */}
      <div className="bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-16">
          <div className="text-center mb-12">
            <div className="text-[10px] tracking-widest uppercase text-gray-400 mb-3">Citation Architecture</div>
            <h2 className="text-2xl font-bold text-gray-900">3-Tier Platform Domination Framework</h2>
            <p className="text-sm text-gray-400 mt-2 max-w-md mx-auto">
              The citation stack every Tirupati business needs to own Maps Pack and dominate local search.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { tier: "Tier 1", label: "Mandatory", desc: "80% ranking impact", color: "#ef4444", platforms: ["Google Business Profile", "Bing Places", "Justdial", "Sulekha", "IndiaMART"] },
              { tier: "Tier 2", label: "High Priority", desc: "Category authority", color: "#f59e0b", platforms: ["Practo", "Housing.com", "NoBroker", "Urban Company", "TradeIndia", "Facebook Business", "SchoolMyKids"] },
              { tier: "Tier 3", label: "Authority Build", desc: "Long-tail signals", color: "#6366f1", platforms: ["Yellow Pages India", "GreenSutra", "ExportIndia", "DoctorInsta", "MagicBricks", "Lybrate"] },
            ].map(t => (
              <div key={t.tier} className="border border-gray-100 rounded-2xl p-6 hover:border-gray-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg"
                    style={{ backgroundColor: t.color + "15", color: t.color }}>{t.tier}</span>
                  <span className="text-[10px] text-gray-600 font-semibold tracking-wide">{t.desc}</span>
                </div>
                <div className="font-bold text-gray-900 mb-3 text-sm">{t.label}</div>
                <ul className="space-y-2">
                  {t.platforms.map(p => (
                    <li key={p} className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }}></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8 PILLARS */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center mb-12">
          <div className="text-[10px] tracking-widest uppercase text-gray-400 mb-3">Maps Pack Strategy</div>
          <h2 className="text-2xl font-bold text-gray-900">8 Pillars of Local Search Dominance</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: "📍", title: "Profile Completeness", detail: "100% filled: NAP, description, categories, attributes, hours, website." },
            { icon: "⭐", title: "Review Velocity", detail: "5–10 new reviews/month minimum. WhatsApp post-transaction request." },
            { icon: "📸", title: "Photo Optimisation", detail: "100+ photos = 520% more calls. Exterior, team, products monthly." },
            { icon: "📝", title: "GMB Post Strategy", detail: "4 posts/month: offers, events, case studies, local keyword content." },
            { icon: "🗂️", title: "Services Catalogue", detail: "Every service = a keyword ranking opportunity. 10–20 listings minimum." },
            { icon: "❓", title: "Q&A Seeding", detail: "Pre-populate 10 most common questions. Appears in Maps search results." },
            { icon: "📊", title: "Insights Monitoring", detail: "Monthly GMB Insights: which keywords trigger your listing — double down." },
            { icon: "💬", title: "Review Response Rate", detail: "Every review. Every time. Within 24 hours. +0.31% impressions per 1%." },
          ].map(p => (
            <div key={p.title} className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-gray-200 hover:shadow-md transition-all">
              <div className="text-xl mb-3">{p.icon}</div>
              <div className="font-semibold text-gray-900 text-xs mb-2 leading-tight">{p.title}</div>
              <div className="text-[11px] text-gray-600 leading-relaxed">{p.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-20 text-center">
          <div className="text-[10px] tracking-widest uppercase text-gray-500 mb-4">HeiDigi Digital Agency</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            Ready to dominate<br />
            <span style={{ color: "#6366f1" }}>local search in Tirupati?</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-10 text-sm leading-relaxed">
            This intelligence platform took weeks to build. The strategy it reveals takes 90–120 days to execute.
            HeiDigi does both — for businesses that are serious about growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => openWA("Hi HeiDigi! I want to improve my local search rankings in Tirupati. Let's talk.")}
              className="flex items-center justify-center gap-2 bg-white text-gray-900 font-bold px-8 py-4 rounded-2xl hover:bg-gray-100 transition-all text-sm">
              <span>📱</span> Talk to HeiDigi
            </button>
            <button onClick={() => openWA("Hi, I'd like to request a competitive intelligence strategy call.")}
              className="flex items-center justify-center gap-2 border border-gray-700 text-white font-medium px-8 py-4 rounded-2xl hover:border-gray-500 transition-all text-sm">
              Request Strategy Call →
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-gray-900 text-sm font-bold">H</span>
                </div>
                <div>
                  <div className="font-bold text-white text-sm">HeiDigi</div>
                  <div className="text-[11px] font-semibold text-gray-800">Digital Marketing Agency</div>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Growth-driven digital marketing for Tirupati businesses.
                Local SEO, GMB management, Meta Ads, and market intelligence.
              </p>
            </div>
            <div>
              <div className="font-semibold text-white text-sm mb-4">Contact</div>
              <div className="space-y-2.5 text-xs text-gray-400">
                <div>📍 Opposite BNR Mall, Air Bypass Road, Tirupati – 517501</div>
                <div>📞 <a href="tel:7799699783" className="hover:text-white transition-colors">+91 7799699783</a></div>
                <div>🌐 <a href="https://heidigi.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">heidigi.com</a></div>
              </div>
            </div>
            <div>
              <div className="font-semibold text-white text-sm mb-4">Intelligence Stats</div>
              <div className="space-y-2 text-xs text-gray-400">
                <div>15 Businesses Audited</div>
                <div>25+ Platforms Mapped</div>
                <div>120-Day Growth Plans</div>
                <div>Tirupati Local Market Intelligence</div>
              </div>
              <button onClick={() => openWA("Hi, I'd like to get a competitive advantage for my business in Tirupati.")}
                className="mt-5 inline-flex bg-white text-gray-900 text-xs font-bold px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                Get Competitive Advantage →
              </button>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-[11px] text-gray-600">
            © 2026 HeiDigi Digital Agency · Opposite BNR Mall, Air Bypass Road, Tirupati – 517501 · Confidential Intelligence Report
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
function PasswordGate({ biz, onUnlock }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === biz.password.toLowerCase()) {
      sessionStorage.setItem(`unlocked_${biz.id}`, "true");
      setError(false);
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-white border border-gray-100 rounded-2xl shadow-sm p-8 text-center">
        <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center text-xl font-bold mb-4"
          style={{ backgroundColor: biz.statusColor + "15", color: biz.statusColor }}>
          {biz.icon}
        </div>
        <h1 className="text-lg font-bold text-gray-900 mb-1">{biz.name}</h1>
        <div className="text-xs text-gray-400 mb-6">Enter your access password to view this report</div>
        <input
          type="password"
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(false); }}
          placeholder="Password"
          autoFocus
          className={`w-full border rounded-xl px-4 py-3 text-sm mb-2 outline-none transition-colors ${error ? "border-red-400 focus:border-red-500" : "border-gray-200 focus:border-gray-900"}`}
        />
        {error && <div className="text-xs text-red-500 mb-3 text-left">Incorrect password. Please try again.</div>}
        <button type="submit"
          className="w-full bg-gray-900 text-white text-sm font-semibold px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors mt-3">
          Unlock Report
        </button>
        <div className="text-[11px] text-gray-300 mt-5">Powered by HeiDigi</div>
      </form>
    </div>
  );
}

function getClientIdFromPath() {
  const match = window.location.pathname.match(/^\/client\/([a-zA-Z0-9-]+)\/?$/);
  return match ? match[1] : null;
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const clientId = getClientIdFromPath();
  const clientBiz = clientId ? BUSINESSES.find(b => b.id === clientId) : null;
  const [unlocked, setUnlocked] = useState(
    clientBiz ? sessionStorage.getItem(`unlocked_${clientBiz.id}`) === "true" : false
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selected, unlocked]);

  // Dedicated client link: /client/<business-id>
  if (clientBiz) {
    if (!unlocked) {
      return <PasswordGate biz={clientBiz} onUnlock={() => setUnlocked(true)} />;
    }
    return <BusinessPage biz={clientBiz} onBack={null} />;
  }

  // Unknown client link
  if (clientId && !clientBiz) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 text-center">
        <div>
          <div className="text-lg font-bold text-gray-900 mb-2">Report not found</div>
          <div className="text-sm text-gray-400">This link is invalid or has been removed.</div>
        </div>
      </div>
    );
  }

  // Internal HeiDigi dashboard (no password) — full grid view
  if (selected) {
    return <BusinessPage biz={selected} onBack={() => setSelected(null)} />;
  }
  return <Home onSelect={setSelected} />;
}
