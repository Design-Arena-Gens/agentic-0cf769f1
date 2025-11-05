const features = [
  {
    title: '200 Ready-to-Post Canva Templates',
    description:
      'Beautifully branded carousels, single posts, reels covers, and stories sized for modern real estate marketing.'
  },
  {
    title: 'Edit in Minutes',
    description:
      'Update colors, swap images, and drop in your listings using Canva drag-and-drop tools—no design degree needed.'
  },
  {
    title: 'Strategy-Driven Copy Prompts',
    description:
      'Caption starters and call-to-action prompts baked into every layout so you publish with confidence.'
  },
  {
    title: 'High-Performing Visual System',
    description:
      'Consistent typography, grids, and overlays engineered to stop thumbs and showcase listings in their best light.'
  }
];

const categories = [
  { label: 'Listing Spotlights', count: 40 },
  { label: 'Neighborhood Guides', count: 32 },
  { label: 'Market Updates', count: 28 },
  { label: 'Home Tips & Advice', count: 26 },
  { label: 'Client Love & Testimonials', count: 24 },
  { label: 'Personal Brand Moments', count: 22 },
  { label: 'Stories & Reels Covers', count: 18 },
  { label: 'Lead Magnets & Giveaways', count: 10 }
];

const benefits = [
  'Lifetime updates & new drops included',
  'Bonus: Canva SmartMockups library for device frames',
  'Editable brand palette and typography presets',
  'Plug-and-play launch checklist for your first 30 days'
];

const testimonials = [
  {
    quote:
      'My DMs tripled the first week I switched to this bundle. Buyers comment on how polished my listings look—game changer.',
    author: 'Savannah M., Luxury Realtor, Miami'
  },
  {
    quote:
      'I batch a month of Instagram in one afternoon. The caption prompts alone paid for this within two posts.',
    author: 'Luca P., Broker Associate, Austin'
  },
  {
    quote:
      'My team finally posts consistently without waiting for our designer. We reuse layouts across markets effortlessly.',
    author: 'Ariel B., Managing Broker, Seattle'
  }
];

const faqs = [
  {
    question: 'Do I need a Canva Pro account?',
    answer:
      'Templates are compatible with the free version of Canva. Canva Pro unlocks extra brand kits, but it is not required to edit or export the designs.'
  },
  {
    question: 'Can I use the templates for multiple agents on my team?',
    answer:
      'Yes—your license covers your internal team. For agencies building for client accounts, upgrade to our agency license add-on at checkout.'
  },
  {
    question: 'Are the photos included?',
    answer:
      'Mockups use free stock images. Swap in your own listing photos or access our curated Unsplash collection linked inside the bundle welcome guide.'
  },
  {
    question: 'How quickly do I get access?',
    answer:
      'Instantly. As soon as you complete checkout, you receive a private download page with Canva links, onboarding videos, and the launch checklist.'
  }
];

export default function Page() {
  return (
    <main>
      <header className="section hero">
        <div className="hero-content">
          <div className="badge-grid">
            <li>✨ Crafted for real estate pros</li>
            <li>🎨 200 Canva templates included</li>
            <li>🚀 Ready to post today</li>
          </div>
          <h1>Sell more listings with a scroll-stopping Instagram presence.</h1>
          <p>
            The Real Estate Instagram Bundle delivers 200 premium Canva templates engineered to build trust, grow inquiries, and keep your brand cohesive across every post and story.
          </p>
          <div className="button-row">
            <button className="button-primary">Get Instant Access – $129</button>
            <button className="button-secondary">Preview the Templates</button>
          </div>
        </div>
        <aside className="hero-card">
          <h2>Launch in 3 simple steps</h2>
          <p>
            1. Duplicate the bundle to your Canva account.<br />
            2. Drop in listings, testimonials, and brand colors.<br />
            3. Schedule a month of content in under an hour.
          </p>
        </aside>
      </header>

      <section className="section">
        <div className="metrics-grid">
          <div className="metric-card">
            <strong>200+</strong>
            <span>Instagram-ready templates sized for square, story, and reel cover posts.</span>
          </div>
          <div className="metric-card">
            <strong>8</strong>
            <span>Strategic content pillars informed by top-performing agent accounts.</span>
          </div>
          <div className="metric-card">
            <strong>30 min</strong>
            <span>Average time customers need to customize their first campaign.</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Everything you need to look like the market leader.</h2>
          <p>
            Build authority with cohesive storytelling, confident typography, and purposeful layouts crafted specifically for residential real estate marketing teams.
          </p>
        </div>
        <div className="grid features">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>A template for every moment of your client journey.</h2>
          <p>
            Mix and match content types to keep your feed balanced. Each Canva file includes branded variants and fully editable layers.
          </p>
        </div>
        <div className="showcase-grid">
          {categories.map((category) => (
            <div key={category.label} className="showcase-item">
              <strong>{category.count} designs</strong>
              <span>{category.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="pricing-card">
          <h3>Launch-ready bundle + bonuses</h3>
          <div className="price-tag">
            $129 <span>one-time payment</span>
          </div>
          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <button className="button-primary">Unlock the Bundle Now</button>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Agents closing more deals with the bundle</h2>
          <p>
            Trusted by realtors, brokers, and social media managers across 120+ cities. Join them and publish consistent brand content without hiring a designer.
          </p>
        </div>
        <div className="testimonials">
          {testimonials.map((testimonial) => (
            <article key={testimonial.author} className="testimonial-card">
              <p>“{testimonial.quote}”</p>
              <span className="testimonial-author">{testimonial.author}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <h2>Questions? We have answers.</h2>
          <p>
            Everything your team needs to know before investing in the Real Estate Instagram Canva Bundle.
          </p>
        </div>
        <div className="faq">
          {faqs.map((faq) => (
            <article key={faq.question} className="faq-item">
              <h4>{faq.question}</h4>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem' }}>Confident content in under an hour.</h2>
        <p style={{ color: 'var(--color-muted)', maxWidth: '60ch', margin: '0 auto 2rem' }}>
          Polish your brand presence, turn followers into booked showings, and stay top-of-mind long after the open house ends.
        </p>
        <div className="button-row" style={{ justifyContent: 'center' }}>
          <button className="button-primary">Start Posting Today</button>
          <button className="button-secondary">Download the Sample Pack</button>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Real Estate Instagram Bundle. Built with love for the modern agent.
      </footer>
    </main>
  );
}
