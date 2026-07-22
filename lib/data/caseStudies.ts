import { CaseStudy } from '@/lib/types';

// Add, remove, or edit projects here only — no component code should ever
// need to change when a product is retired or a new one launches.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'forecast-lite',
    title: 'Vaelith Forecast Lite',
    tagline: 'Guide every inventory decision.',
    category: 'Predictive Systems',
    status: 'live',
    demoUrl: 'https://beacon-demo-nine.vercel.app/',
    summary:
      'A demand forecasting engine that tells a business what to stock, when, and how much — before the shelf is empty or the warehouse is full.',
    problem:
      "Most inventory decisions are still made on gut feel and last month's numbers. That works until it doesn't — a stockout on a bestseller, a warehouse full of something nobody's buying anymore. The cost of guessing wrong compounds every cycle.",
    approach:
      "Forecast Lite reads historical order and inventory data, accounts for seasonality and category-level patterns, and turns that into a forecast a planner can actually use — a number with a reason behind it, not a black box.",
    outcome:
      "The interactive demo below runs on the Olist e-commerce dataset — real transactional noise across real product categories, not a rehearsed textbook example. What you're clicking through is the same engine, on real data.",
    coverImage: '',
    screenshots: [],
  },
  {
    slug: 'vantage',
    title: 'Vantage',
    tagline: 'See your business the way your ledger sees it.',
    category: 'Business Intelligence & Analytics',
    status: 'live',
    demoUrl: 'https://vantage-f1-demo-two.vercel.app/',
    summary:
      "A rules-based read on a store's health — revenue trends, product performance, and customer segmentation. No machine learning, no black box, every number traceable to a rule.",
    problem:
      'Most small e-commerce store owners have the data — orders, products, customers — sitting in spreadsheets, and no analyst on staff to make sense of it. What they don\'t need is another wall of charts to interpret themselves. They need a plain-language read on how the business is actually doing, and a ranked list of what to do about it.',
    approach:
      "Vantage ingests five raw tables, cleans them, and — the part that's actually hard — models them correctly before any arithmetic happens. E-commerce platforms often mint a new customer ID per order, not per person; roll up on that ID and every repeat buyer quietly looks like a stranger, so Vantage rolls up on the real person-level ID instead. Flattening orders, line items, and payments into one joined table also fans out the row count and silently inflates revenue, so Vantage keeps two separate fact tables instead — one for revenue, one for product analysis. From there it's plain arithmetic and rule-based logic: KPIs, product performance, and RFM customer segmentation with fixed thresholds, not a trained model. No machine learning anywhere in it — every number on the page is a rule you could point to.",
    outcome:
      'The result is a live report and a matching branded PDF a store owner could hand to a stakeholder the same day. Try the demo below — it runs on a bundled sample dataset (roughly 500 orders, 90 products, 260 customers), the same clean, rule-based read this product hands back for any store\'s real data.',
    coverImage: '',
    screenshots: [],
  },
];
