
"use client";

import { useEffect, useState } from "react";

const services = [
  {
    number: "01",
    icon: "◇",
    title: "Website Development",
    description:
      "Modern, responsive and professional websites that turn visitors into customers.",
    tags: ["Business Websites", "Landing Pages", "Corporate Sites"],
  },
  {
    number: "02",
    icon: "◫",
    title: "E-commerce Solutions",
    description:
      "Online stores with product catalogues, shopping experiences and management tools.",
    tags: ["Online Stores", "Product Catalogues", "Admin Panels"],
  },
  {
    number: "03",
    icon: "⌘",
    title: "Custom Web Applications",
    description:
      "Purpose-built applications designed around your business processes and goals.",
    tags: ["Web Apps", "Dashboards", "Business Tools"],
  },
  {
    number: "04",
    icon: "◈",
    title: "CRM & Business Systems",
    description:
      "Organise customer information, manage workflows and simplify everyday operations.",
    tags: ["CRM", "Lead Management", "Automation"],
  },
  {
    number: "05",
    icon: "✦",
    title: "Cloud & Deployment",
    description:
      "Deployment guidance and cloud solutions to help your digital products go live.",
    tags: ["Cloud Hosting", "AWS", "Deployment"],
  },
  {
    number: "06",
    icon: "✳",
    title: "SaaS Product Development",
    description:
      "Turn your software idea into a structured, scalable subscription-based product.",
    tags: ["SaaS", "MVP", "Product Development"],
  },
];

const projects = [
  {
    category: "REAL ESTATE · CRM",
    name: "Real Estate High",
    description:
      "A real estate customer portal and CRM project featuring customer accounts, property browsing, bookings, invoices and support workflows.",
    status: "Internship project",
    link: "https://real-estate-high-portal.onrender.com",
    action: "View live project",
    number: "01",
  },
  {
    category: "FINTECH · LEGAL PAYMENTS",
    name: "LexPay",
    description:
      "A legal payment management application exploring secure authentication, payment workflows and transaction history.",
    status: "In development",
    link: "",
    action: "Coming soon",
    number: "02",
  },
  {
    category: "CLOUDORA · DEMO PROJECT",
    name: "Cloudora Commerce",
    description:
      "A planned e-commerce demonstration concept showcasing product discovery, cart experience and store management.",
    status: "Planned demo",
    link: "",
    action: "Coming soon",
    number: "03",
  },
];

const process = [
  [
    "01",
    "Discover",
    "We understand your business, goals, audience and project requirements.",
  ],
  [
    "02",
    "Plan & Design",
    "We define the scope and create a clear design direction for your approval.",
  ],
  [
    "03",
    "Develop",
    "We build your solution with attention to quality, usability and performance.",
  ],
  [
    "04",
    "Test & Launch",
    "We test the experience, prepare deployment and help you launch.",
  ],
];

const plans = [
  {
    name: "Starter",
    description:
      "For individuals and small businesses building their online presence.",
    price: "₹5,000",
    suffix: "starting from",
    features: [
      "Single-page website",
      "Responsive design",
      "Contact section",
      "Basic SEO setup",
      "One revision round",
    ],
  },
  {
    name: "Business",
    description:
      "For growing businesses that need a complete professional website.",
    price: "₹12,999",
    suffix: "starting from",
    popular: true,
    features: [
      "Up to 5 website pages",
      "Responsive design",
      "Enquiry form integration",
      "Basic SEO setup",
      "Two revision rounds",
      "Deployment assistance",
    ],
  },
  {
    name: "Custom",
    description:
      "For businesses with unique workflows and application requirements.",
    price: "Let's talk",
    suffix: "custom quotation",
    features: [
      "Custom project scope",
      "Web applications",
      "CRM and dashboards",
      "API integrations",
      "Database integration",
      "Deployment planning",
    ],
  },
];

const additionalPrices = [
  {
    name: "Graphic Design",
    description: "Creative designs for businesses, events and promotions.",
    items: [
      ["Social Media Post Design", "₹199"],
      ["Festival Poster", "₹249"],
      ["Promotional Banner", "₹299"],
      ["Visiting Card Design", "₹299"],
      ["Flyer Design", "₹399"],
      ["Menu Design", "₹499"],
      ["Brochure Design", "₹799"],
    ],
  },
  {
    name: "Logo & Brand Identity",
    description: "Build a recognisable and consistent brand identity.",
    items: [
      ["Basic Logo Design", "₹999"],
      ["Professional Logo Design", "₹1,499"],
      ["Logo + Visiting Card", "₹1,499"],
      ["Brand Identity Kit", "₹2,499"],
    ],
  },
  {
    name: "Social Media Packages",
    description: "Monthly creative design packages for your business.",
    items: [
      ["8 Designs / Month", "₹1,499"],
      ["15 Designs / Month", "₹2,499"],
      ["25 Designs / Month", "₹3,999"],
    ],
  },
  {
    name: "Specialised Website Solutions",
    description: "Website options for different business types.",
    items: [
      ["Restaurant / Cafe Website", "₹4,999"],
      ["E-commerce Website", "₹8,999"],
      ["Booking System", "₹2,999"],
    ],
  },
  {
    name: "Business Tools & Integrations",
    description: "Digital tools to simplify everyday business operations.",
    items: [
      ["WhatsApp Integration", "₹499"],
      ["Enquiry Form Integration", "₹499"],
      ["Admin Dashboard", "₹5,999"],
      ["Basic CRM", "₹9,999"],
      ["Custom Web Application", "₹12,999 onwards"],
    ],
  },
];

type ThemeMode = "system" | "light" | "dark" | "custom";

const isThemeMode = (value: string | null): value is ThemeMode =>
  value === "system" ||
  value === "light" ||
  value === "dark" ||
  value === "custom";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [customAccent, setCustomAccent] = useState("#42d6c5");
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const savedTheme = localStorage.getItem("cloudora-theme");
      const savedAccent = localStorage.getItem("cloudora-accent");

      if (isThemeMode(savedTheme)) setTheme(savedTheme);

      if (savedAccent && /^#[0-9a-fA-F]{6}$/.test(savedAccent)) {
        setCustomAccent(savedAccent);
      }

      setThemeReady(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!themeReady) return;

    const root = document.documentElement;
    const preference = window.matchMedia("(prefers-color-scheme: light)");

    const applyTheme = () => {
      const resolvedTheme =
        theme === "system"
          ? preference.matches ? "light" : "dark"
          : theme === "custom" ? "dark" : theme;

      const activeAccent =
        theme === "custom"
          ? customAccent
          : resolvedTheme === "light" ? "#087f78" : "#42d6c5";

      root.dataset.theme = theme === "custom" ? "custom" : resolvedTheme;
      root.style.setProperty("--accent", activeAccent);
      root.style.setProperty("--accent-dark", activeAccent);

      localStorage.setItem("cloudora-theme", theme);
      localStorage.setItem("cloudora-accent", customAccent);
    };

    applyTheme();

    if (theme === "system") {
      preference.addEventListener("change", applyTheme);
    }

    return () => preference.removeEventListener("change", applyTheme);
  }, [theme, customAccent, themeReady]);

  const [enquiryStatus, setEnquiryStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [enquiryMessage, setEnquiryMessage] = useState("");

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Work", "#work"],
    ["Pricing", "#pricing"],
    ["Affordable Services", "#service-pricing"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">C</span>
            <span>
              <strong>CLOUDORA</strong>
              <small>TECHNOLOGIES</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}

            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Start a project <span>↗</span>
            </a>

            <div className="theme-controls">
              <label className="theme-label" htmlFor="cloudora-theme">
                Theme
              </label>

              <select
                id="cloudora-theme"
                className="theme-select"
                value={theme}
                onChange={(event) => setTheme(event.target.value as ThemeMode)}
                aria-label="Choose website theme"
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="custom">Custom</option>
              </select>

              {theme === "custom" && (
                <label className="theme-color-label">
                  <span>Accent</span>
                  <input
                    type="color"
                    value={customAccent}
                    aria-label="Choose custom accent color"
                    onChange={(event) => setCustomAccent(event.target.value)}
                  />
                </label>
              )}
            </div>
          </nav>
        </div>
      </header>

      <section className="hero section" id="home">
        <div className="hero-glow" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              YOUR DIGITAL GROWTH PARTNER
            </div>

            <h1>
              Ideas into
              <br />
              <span>digital reality.</span>
            </h1>

            <p className="hero-description">
              We build modern websites, intelligent applications and digital
              solutions that help businesses move forward.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Let&apos;s build together <span>↗</span>
              </a>

              <a className="button button-secondary" href="#work">
                Explore our work <span>↓</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              BUILT WITH PURPOSE. DESIGNED FOR GROWTH.
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Cloudora digital technology illustration"
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="visual-center">
              <span className="cloud-symbol">✦</span>
              <strong>CLOUDORA</strong>
              <small>BUILD · CREATE · GROW</small>
            </div>

            <div className="floating-card card-top">
              <span className="mini-icon">✳</span>
              <span>
                <strong>Creative thinking</strong>
                <small>Ideas with purpose</small>
              </span>
            </div>

            <div className="floating-card card-bottom">
              <span className="mini-icon">⌘</span>
              <span>
                <strong>Smart technology</strong>
                <small>Solutions that work</small>
              </span>
            </div>

            <div className="visual-caption">
              TECHNOLOGY MEETS POSSIBILITY
            </div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
          <span>INDIA · WORLDWIDE</span>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="container intro-grid">
          <div>
            <span className="section-label">01 / WHO WE ARE</span>
            <h2>
              Technology should
              <br />
              <span>move you forward.</span>
            </h2>
          </div>

          <div className="intro-copy">
            <p>
              Cloudora Technologies is an emerging digital development studio
              focused on helping businesses turn ideas into useful digital
              experiences.
            </p>

            <p>
              From professional websites to custom software, our approach is
              simple: understand the problem, build thoughtfully and focus on
              solutions that create real value.
            </p>

            <a className="text-link" href="#services">
              Discover what we do <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">02 / WHAT WE DO</span>
              <h2>
                Digital solutions.
                <br />
                <span>Real possibilities.</span>
              </h2>
            </div>

            <p>
              Practical technology services designed to help businesses
              establish, improve and grow their digital presence.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="tag-list">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="card-link"
                  aria-label={`Enquire about ${service.title}`}
                >
                  Discuss this service <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">03 / SELECTED WORK</span>
              <h2>
                Ideas in
                <br />
                <span>development.</span>
              </h2>
            </div>

            <p>
              A growing collection of projects, learning experiences and
              product concepts.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-art">
                  <span className="project-art-number">
                    {project.number}
                  </span>
                  <span className="project-art-symbol">✳</span>
                  <span className="project-art-name">
                    CLOUDORA / PROJECT
                  </span>
                </div>

                <div className="project-info">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="project-bottom">
                    <span className="project-status">{project.status}</span>

                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.action} ↗
                      </a>
                    ) : (
                      <span className="coming-soon">
                        {project.action}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="portfolio-note">
            Project descriptions identify their current status. Demonstration
            concepts are not represented as completed client work.
          </p>
        </div>
      </section>

      <section className="process section">
        <div className="container">
          <span className="section-label">04 / HOW WE WORK</span>

          <div className="section-heading process-heading">
            <h2>
              Clear process.
              <br />
              <span>Thoughtful results.</span>
            </h2>

            <p>
              A straightforward approach keeps every project organised,
              collaborative and focused.
            </p>
          </div>

          <div className="process-grid">
            {process.map(([number, title, description]) => (
              <article className="process-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing section" id="pricing">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">05 / WEBSITE PACKAGES</span>
              <h2>
                A starting point
                <br />
                <span>for every ambition.</span>
              </h2>
            </div>

            <p>
              Website package starting prices. Final quotations depend on
              scope, features, integrations and delivery requirements.
            </p>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => (
              <article
                className={`pricing-card ${
                  plan.popular ? "featured-plan" : ""
                }`}
                key={plan.name}
              >
                {plan.popular && (
                  <span className="popular-label">POPULAR</span>
                )}

                <h3>{plan.name}</h3>
                <p>{plan.description}</p>

                <span className="price-caption">{plan.suffix}</span>
                <div className="price">{plan.price}</div>

                <div className="plan-divider" />

                <span className="features-label">WHAT&apos;S INCLUDED</span>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span> {feature}
                    </li>
                  ))}
                </ul>

                <a
                  className="button button-secondary plan-button"
                  href="#contact"
                >
                  Discuss your project ↗
                </a>
              </article>
            ))}
          </div>

          <p className="portfolio-note">
            Domain, hosting, third-party subscriptions, paid APIs and taxes
            are quoted separately where applicable. Prices are subject to
            written project scope and confirmation.
          </p>
        </div>
      </section>

      <section
        className="pricing additional-pricing section"
        id="service-pricing"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">06 / CREATIVE & DIGITAL SERVICES</span>
              <h2>
                More ways to
                <br />
                <span>grow your business.</span>
              </h2>
            </div>

            <p>
              Affordable starting rates for creative designs, branding,
              social media and additional digital solutions.
            </p>
          </div>

          <div className="pricing-grid">
            {additionalPrices.map((category) => (
              <article className="pricing-card" key={category.name}>
                <h3>{category.name}</h3>
                <p>{category.description}</p>

                <div className="plan-divider" />

                <span className="features-label">STARTING PRICES</span>

                <ul>
                  {category.items.map(([item, price]) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "12px",
                      }}
                    >
                      <span style={{ flex: 1 }}>{item}</span>
                      <strong style={{ whiteSpace: "nowrap" }}>
                        {price}
                      </strong>
                    </li>
                  ))}
                </ul>

                <a
                  className="button button-secondary plan-button"
                  href="#contact"
                >
                  Enquire now ↗
                </a>
              </article>
            ))}
          </div>

          <p className="portfolio-note">
            All prices are indicative starting rates. Final pricing depends
            on design complexity, content, features and agreed project scope.
            Each package includes only the deliverables and revision rounds
            confirmed before work begins. Monthly social media packages cover
            design deliverables only unless posting or account management is
            separately agreed. Domain, hosting, printing, paid assets,
            subscriptions, third-party services and applicable taxes are
            charged separately.
          </p>
        </div>
      </section>

      <section className="founder section">
      
        <div className="container founder-grid">
          <div className="founder-mark">
            <span>YOUR</span>
            <strong>VISION.</strong>
            <span>OUR TECHNOLOGY.</span>
          </div>

          <div className="founder-copy">
            <span className="section-label">
              07 / THE FOUNDER&apos;S NOTE
            </span>

            <h2>
              Built on curiosity.
              <br />
              <span>Driven by possibility.</span>
            </h2>

            <p>
              Cloudora Technologies is beginning with a belief that great
              digital solutions should be thoughtful, accessible and built
              around real business needs.
            </p>

            <p>
              I am building this studio one project at a time, with a focus
              on continuous learning, honest communication and meaningful
              technology.
            </p>

            <span className="founder-signature">
              Founder · Cloudora Technologies
            </span>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="container contact-grid">
          <div>
            <span className="section-label">08 / LET&apos;S CONNECT</span>

            <h2>
              Have an idea?
              <br />
              <span>Let&apos;s make it real.</span>
            </h2>

            <p>
              Have a website idea or need a digital solution for your business?
              Get in touch with Cloudora Technologies. Tell us about your
              requirements and we will discuss the next steps.
            </p>

            <div className="contact-points">
              <span>✳ India & International enquiries</span>
              <span>✳ Websites · Applications · Digital solutions</span>
              <span>✳ Affordable project-based pricing</span>
            </div>
          </div>

          <div className="contact-panel">
            <span className="contact-panel-label">
              START A CONVERSATION
            </span>

            <h3>Let&apos;s talk about your project.</h3>

            <p>
              Tell us a little about your project. We&apos;ll help you plan
              the next steps.
            </p>

            <form
              className="enquiry-form"
              onSubmit={async (event) => {
                event.preventDefault();

                const form = event.currentTarget;
                const data = new FormData(form);

                const payload = {
                  name: String(data.get("name") || ""),
                  email: String(data.get("email") || ""),
                  service: String(data.get("service") || ""),
                  budget: String(data.get("budget") || ""),
                  details: String(data.get("details") || ""),
                };

                setEnquiryStatus("sending");
                setEnquiryMessage("");

                try {
                  const response = await fetch("/api/enquiry", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                  });

                  const result = await response.json();

                  if (!response.ok || !result.success) {
                    throw new Error(
                      result.message || "Unable to send your enquiry."
                    );
                  }

                  setEnquiryStatus("success");
                  setEnquiryMessage(
                    result.message ||
                      "Your enquiry has been submitted successfully."
                  );

                  form.reset();
                } catch (error) {
                  setEnquiryStatus("error");
                  setEnquiryMessage(
                    error instanceof Error
                      ? error.message
                      : "Something went wrong. Please try again."
                  );
                }
              }}
            >
              <label htmlFor="enquiry-name">Full Name</label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                maxLength={100}
                required
              />

              <label htmlFor="enquiry-email">Email Address</label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                maxLength={254}
                required
              />

              <label htmlFor="enquiry-service">Service Required</label>
              <select
                id="enquiry-service"
                name="service"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option value="Website Development">
                  Website Development
                </option>
                <option value="E-commerce Solutions">
                  E-commerce Solutions
                </option>
                <option value="Web Application">Web Application</option>
                <option value="CRM & Business Systems">
                  CRM & Business Systems
                </option>
                <option value="Cloud & Deployment">
                  Cloud & Deployment
                </option>
                <option value="SaaS Development">
                  SaaS Development
                </option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Logo & Brand Identity">
                  Logo & Brand Identity
                </option>
                <option value="Social Media Design">
                  Social Media Design
                </option>
                <option value="Restaurant / Cafe Website">
                  Restaurant / Cafe Website
                </option>
                <option value="Visiting Card Design">Visiting Card Design</option>
                <option value="Flyer / Menu / Brochure Design">
                  Flyer / Menu / Brochure Design
                </option>
                <option value="Social Media Design Package">
                  Social Media Design Package
                </option>
                <option value="Booking System">Booking System</option>
                <option value="WhatsApp Integration">WhatsApp Integration</option>
                <option value="Admin Dashboard">Admin Dashboard</option>
                <option value="Basic CRM">Basic CRM</option>
                <option value="Other">Other</option>
              </select>

              <label htmlFor="enquiry-budget">Estimated Budget</label>
              <select
                id="enquiry-budget"
                name="budget"
                defaultValue=""
              >
                <option value="">Select your budget (optional)</option>
                <option value="Below ₹5,000">Below ₹5,000</option>
                <option value="₹5,000 – ₹15,000">
                  ₹5,000 – ₹15,000
                </option>
                <option value="₹15,000 – ₹50,000">
                  ₹15,000 – ₹50,000
                </option>
                <option value="₹50,000+">₹50,000+</option>
                <option value="Not decided">Not decided</option>
              </select>

              <label htmlFor="enquiry-details">Project Details</label>
              <textarea
                id="enquiry-details"
                name="details"
                rows={4}
                placeholder="Tell us what you want to build..."
                maxLength={5000}
                required
              />

              <button
                className="button button-primary contact-button"
                type="submit"
                disabled={enquiryStatus === "sending"}
              >
                {enquiryStatus === "sending"
                  ? "Sending Enquiry..."
                  : "Submit Enquiry"}
                <span> ↗</span>
              </button>

              {enquiryMessage && (
                <p
                  role={
                    enquiryStatus === "error" ? "alert" : "status"
                  }
                  aria-live="polite"
                  style={{
                    color:
                      enquiryStatus === "error" ? "#ef4444" : "#16a34a",
                    marginTop: "12px",
                  }}
                >
                  {enquiryMessage}
                </p>
              )}
            </form>

            <a
              className="button button-secondary contact-button"
              href="mailto:siddhipanchal226@gmail.com?subject=Cloudora%20Project%20Enquiry"
            >
              Send an Email <span>↗</span>
            </a>

            <div className="contact-details">
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:siddhipanchal226@gmail.com">
                  siddhipanchal226@gmail.com
                </a>
              </p>

              <p>
                <strong>WhatsApp:</strong>{" "}
                <a
                  href="https://wa.me/919313445513"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +91 93134 45513
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand" href="#home">
                <span className="brand-mark">C</span>
                <span>
                  <strong>CLOUDORA</strong>
                  <small>TECHNOLOGIES</small>
                </span>
              </a>

              <p>Build Smarter. Grow Faster.</p>

              <p className="footer-description">
                Thoughtful websites, applications and digital solutions
                designed to help businesses grow.
              </p>
            </div>

            <div className="footer-column">
              <h3>Quick Links</h3>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#work">Our Work</a>
              <a href="#pricing">Website Packages</a>
              <a href="#service-pricing">Affordable Services</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-column">
              <h3>Our Services</h3>
              <a href="#services">Website Development</a>
              <a href="#services">E-commerce Solutions</a>
              <a href="#services">Web Applications</a>
              <a href="#services">CRM &amp; Business Systems</a>
              <a href="#services">Cloud &amp; Deployment</a>
              <a href="#services">SaaS Development</a>
            </div>

            <div className="footer-column footer-contact">
              <h3>Get in Touch</h3>
              <span>Have a project in mind?</span>

              <a href="mailto:siddhipanchal226@gmail.com">
                siddhipanchal226@gmail.com
              </a>

              <a
                href="https://wa.me/919313445513"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 93134 45513
              </a>

              <a className="footer-cta" href="#contact">
                Start a project ↗
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Cloudora Technologies. All rights reserved.</span>
            <span>Independent digital development studio.</span>
            <a className="back-top" href="#home">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}


