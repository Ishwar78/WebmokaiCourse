
import { useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Send,
  Sparkles,
  Video,
  Image as ImageIcon,
  WandSparkles,
  Clapperboard,
  Play,
} from "lucide-react";

import "./AITools.css";

/* =========================================
   AI TOOLS DATA
========================================= */

const aiTools = [
  {
    name: "Seedance",
    description: "Create cinematic videos using AI.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Video,
  },
  {
    name: "OpenAI Sora",
    description: "Generate realistic AI-powered videos.",
    image: "/soraai.png",
    type: "Video",
    icon: Play,
  },
  {
    name: "Google Veo",
    description: "Create high-quality cinematic videos.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Video,
  },
  {
    name: "Kling AI",
    description: "Turn creative ideas into motion.",
    image: "/klingai.webp",
    type: "Video",
    icon: Clapperboard,
  },
  {
    name: "Runway",
    description: "Professional AI video creation tools.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Video,
  },
  {
    name: "Pika",
    description: "Transform prompts into creative videos.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Play,
  },
  {
    name: "Hailuo AI",
    description: "Create expressive AI video content.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Clapperboard,
  },
  {
    name: "Luma AI",
    description: "Bring visual concepts to life.",
    image: "/lumaai.png",
    type: "Video",
    icon: Sparkles,
  },
  {
    name: "Midjourney",
    description: "Generate artistic images with AI.",
    image: "/chatgpt.jpg",
    type: "Image",
    icon: ImageIcon,
  },
  {
    name: "FLUX AI",
    description: "Create detailed AI-generated visuals.",
    image: "/chatgpt.jpg",
    type: "Image",
    icon: ImageIcon,
  },
  {
    name: "ChatGPT",
    description: "Explore AI-powered creative workflows.",
    image: "/chatgpt.jpg",
    type: "Creative",
    icon: WandSparkles,
  },
  {
    name: "Google Gemini",
    description: "Discover next-generation AI creativity.",
    image: "/gemini.webp",
    type: "Creative",
    icon: Sparkles,
  },
];

const categories = [
  "All Tools",
  "Video",
  "Image",
  "Creative",
];

/* =========================================
   MAIN COMPONENT
========================================= */

export default function AITools() {
  const [activeCategory, setActiveCategory] =
    useState("All Tools");

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  /* =========================================
     FILTER AI TOOLS
  ========================================= */

  const filteredTools =
    activeCategory === "All Tools"
      ? aiTools
      : aiTools.filter(
          (tool) => tool.type === activeCategory
        );

  /* =========================================
     FORM CHANGE
  ========================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitted) {
      setSubmitted(false);
    }
  };

  /* =========================================
     FORM SUBMIT
  ========================================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect your backend API here
    // to save the inquiry in your database.

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
  };

  /* =========================================
     SCROLL TO INQUIRY
  ========================================= */

  const scrollToInquiry = () => {
    document
      .getElementById("ai-inquiry-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  return (
    <main className="ai-tools-page">

      {/* =====================================
          AI TOOLS AND INQUIRY SECTION
      ====================================== */}

      <section className="ai-tools-section">

        <div className="ai-container">

          <div className="ai-tools-layout">

            {/* =================================
                LEFT SIDE - AI TOOLS
            ================================== */}

            <div className="ai-tools-left">

              <div className="ai-section-heading">

                <h2>
                  Explore Our <span>AI Tools</span>
                </h2>

                <p>
                  Everything you need to create amazing
                  digital experiences.
                </p>

              </div>

              {/* CATEGORY FILTER */}

              <div className="ai-category-filter">

                {categories.map((category) => (

                  <button
                    key={category}
                    className={
                      activeCategory === category
                        ? "ai-filter-btn active"
                        : "ai-filter-btn"
                    }
                    onClick={() =>
                      setActiveCategory(category)
                    }
                  >
                    {category}
                  </button>

                ))}

              </div>

              {/* AI TOOLS GRID */}

              <div className="ai-tools-grid">

                {filteredTools.map((tool, index) => {

                  const ToolIcon = tool.icon;

                  return (

                    <article
                      className="ai-tool-card"
                      key={tool.name}
                      style={{
                        animationDelay: `${index * 0.04}s`,
                      }}
                    >

                      {/* TOOL LOGO + NAME + ARROW */}

                      <div className="ai-tool-card-top">

                        <div className="ai-tool-brand">

                          <div className="ai-tool-logo">

                            <img
                              src={tool.image}
                              alt={`${tool.name} logo`}
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.style.display =
                                  "none";

                                e.currentTarget.nextElementSibling.style.display =
                                  "grid";
                              }}
                            />

                            <span className="ai-logo-fallback">
                              <ToolIcon size={25} />
                            </span>

                          </div>

                          {/* NAME BESIDE ICON */}

                          <h3 className="ai-tool-name">
                            {tool.name}
                          </h3>

                        </div>

                        <span className="ai-tool-arrow">
                          <ArrowUpRight size={17} />
                        </span>

                      </div>

                      {/* TOOL DESCRIPTION */}

                      <div className="ai-tool-info">

                        <p>
                          {tool.description}
                        </p>

                      </div>

                    </article>

                  );

                })}

              </div>

            </div>

            {/* =================================
                RIGHT SIDE - INQUIRY FORM
            ================================== */}

            <aside
              className="ai-inquiry-sidebar"
              id="ai-inquiry-form"
            >

              <div className="ai-form-top">

                <h2>
                  Have a Project <span>in Mind?</span>
                </h2>

              </div>

              {/* INQUIRY FORM */}

              <form
                className="ai-inquiry-form"
                onSubmit={handleSubmit}
              >

                {/* FULL NAME */}

                <div className="ai-form-field">

                  <label htmlFor="ai-name">
                    Full Name *
                  </label>

                  <input
                    id="ai-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* EMAIL */}

                <div className="ai-form-field">

                  <label htmlFor="ai-email">
                    Email Address *
                  </label>

                  <input
                    id="ai-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* MOBILE */}

                <div className="ai-form-field">

                  <label htmlFor="ai-phone">
                    Mobile Number *
                  </label>

                  <input
                    id="ai-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* COMPANY */}

                <div className="ai-form-field">

                  <label htmlFor="ai-company">
                    Company Name
                  </label>

                  <input
                    id="ai-company"
                    type="text"
                    name="company"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={handleChange}
                  />

                </div>

                {/* INTERESTED IN */}

                <div className="ai-form-field">

                  <label htmlFor="ai-service">
                    Interested In *
                  </label>

                  <select
                    id="ai-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select AI Service
                    </option>

                    <option value="AI Video Generation">
                      AI Course
                    </option>

                  </select>

                </div>

                {/* SUCCESS MESSAGE */}

                {submitted && (

                  <div className="ai-form-success">

                    <CheckCircle2 size={18} />

                    Thank you! Your inquiry has been submitted.

                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="ai-submit-btn"
                >

                  Submit Inquiry

                  <Send size={17} />

                </button>

                {/* PRIVACY */}

                <div className="ai-form-privacy">

                  <CheckCircle2 size={13} />

                  Your information will be kept private.

                </div>

              </form>

              {/* CALL NOW CARD */}

              <div className="ai-form-call">

                <div className="ai-call-icon">
                  <Phone size={19} />
                </div>

                <div className="ai-call-content">

                  <span>
                    NEED QUICK ASSISTANCE?
                  </span>

                  <strong>
                    Talk to our team
                  </strong>

                </div>

                <a
                  href="tel:+910000000000"
                  aria-label="Call our team"
                >
                  <ArrowUpRight size={20} />
                </a>

              </div>

            </aside>

          </div>

        </div>

      </section>

      {/* =====================================
          BOTTOM CTA SECTION
      ====================================== */}

      <section className="ai-bottom-cta">

        <div className="ai-container">

          <div className="ai-bottom-content">

            <div>

              <span>
                <Sparkles size={14} />
                YOUR IDEAS. OUR TECHNOLOGY.
              </span>

              <h2>
                Ready to Create Something Extraordinary?
              </h2>

              <p>
                Let's discuss your next AI-powered creative project.
              </p>

            </div>

            <div className="ai-bottom-buttons">

              <button
                className="ai-primary-btn"
                onClick={scrollToInquiry}
              >
                Send an Inquiry
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+910000000000"
                className="ai-call-btn"
              >
                <Phone size={17} />
                Call Now
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
