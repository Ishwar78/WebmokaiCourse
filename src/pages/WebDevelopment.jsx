
import { useState } from "react";

import {
  Code2,
  Globe,
  Palette,
  Monitor,
  Smartphone,
  Database,
  Server,
  Layers,
  Braces,
  FileCode2,
  Terminal,
  GitBranch,
  Github,
  Atom,
  Layout,
  ShoppingCart,
  Search,
  Send,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Clock3,
  Phone,
  ArrowRight
} from "lucide-react";

import "./WebDevelopment.css";


/* =========================================
   WEB DEVELOPMENT TOOLS & TECHNOLOGIES
========================================= */

const webDevelopmentTools = [

  {
    id: 1,
    title: "HTML5",
    category: "FRONTEND DEVELOPMENT",
    description:
      "Learn to structure web pages using modern HTML5 elements and semantic markup.",
    level: "Beginner",
    icon: Code2
  },

  {
    id: 2,
    title: "CSS3",
    category: "WEB DESIGN",
    description:
      "Create attractive website layouts, animations and responsive designs using CSS.",
    level: "Beginner",
    icon: Palette
  },

  {
    id: 3,
    title: "JavaScript",
    category: "PROGRAMMING",
    description:
      "Build interactive websites with modern JavaScript programming concepts.",
    level: "Beginner to Advanced",
    icon: Braces
  },

  {
    id: 4,
    title: "React.js",
    category: "FRONTEND FRAMEWORK",
    description:
      "Develop fast and dynamic user interfaces using reusable React components.",
    level: "Advanced",
    icon: Atom
  },

  {
    id: 5,
    title: "Bootstrap",
    category: "CSS FRAMEWORK",
    description:
      "Build responsive websites quickly using Bootstrap components and grid layouts.",
    level: "Beginner",
    icon: Layers
  },

//   {
//     id: 6,
//     title: "Tailwind CSS",
//     category: "CSS FRAMEWORK",
//     description:
//       "Design modern interfaces using utility-first CSS classes and responsive styling.",
//     level: "Intermediate",
//     icon: Layout
//   },

  {
    id: 7,
    title: "Node.js",
    category: "BACKEND DEVELOPMENT",
    description:
      "Create scalable server-side applications using JavaScript and Node.js.",
    level: "Advanced",
    icon: Server
  },

  {
    id: 8,
    title: "Express.js",
    category: "BACKEND FRAMEWORK",
    description:
      "Build REST APIs and backend services using the Express.js framework.",
    level: "Advanced",
    icon: Terminal
  },

  {
    id: 9,
    title: "MongoDB",
    category: "DATABASE",
    description:
      "Store and manage application data using a flexible NoSQL database.",
    level: "Intermediate",
    icon: Database
  },

//   {
//     id: 10,
//     title: "MySQL",
//     category: "DATABASE",
//     description:
//       "Learn relational database management, SQL queries and database design.",
//     level: "Intermediate",
//     icon: Database
//   },

//   {
//     id: 11,
//     title: "Java",
//     category: "PROGRAMMING LANGUAGE",
//     description:
//       "Understand object-oriented programming and build robust applications with Java.",
//     level: "Intermediate",
//     icon: FileCode2
//   },

//   {
//     id: 12,
//     title: "Spring Boot",
//     category: "JAVA BACKEND",
//     description:
//       "Develop production-ready Java backend applications and RESTful APIs.",
//     level: "Advanced",
//     icon: Globe
//   },

  {
    id: 13,
    title: "Git & GitHub",
    category: "VERSION CONTROL",
    description:
      "Manage source code, track changes and collaborate on development projects.",
    level: "Beginner",
    icon: Github
  },

  {
    id: 14,
    title: "WordPress",
    category: "CMS DEVELOPMENT",
    description:
      "Create and manage professional websites using WordPress and its plugins.",
    level: "Beginner",
    icon: Globe
  },

  {
    id: 15,
    title: "Responsive Web Design",
    category: "WEB DESIGN",
    description:
      "Build websites that work smoothly across mobile, tablet and desktop screens.",
    level: "Beginner",
    icon: Smartphone
  },

  {
    id: 16,
    title: "E-Commerce Development",
    category: "WEB DEVELOPMENT",
    description:
      "Build online shopping websites with product pages, carts and checkout features.",
    level: "Advanced",
    icon: ShoppingCart
  }

];


/* =========================================
   MAIN WEB DEVELOPMENT COMPONENT
========================================= */

export default function WebDevelopment() {

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: ""
  });


  /* =========================================
     FORM CHANGE HANDLER
  ========================================= */

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (submitted) {
      setSubmitted(false);
    }

  };


  /* =========================================
     SCROLL TO FORM
  ========================================= */

  const scrollToInquiry = () => {

    document
      .getElementById("webdev-inquiry-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

  };


  /* =========================================
     FORM SUBMIT
  ========================================= */

  const handleSubmit = (e) => {

    e.preventDefault();

    // Connect your backend API here
    // to save web development inquiries.

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      message: ""
    });

  };


  return (

    <main className="webdev-page">


      {/* =====================================
          MAIN SECTION
      ====================================== */}

      <section className="webdev-main-section">

        <div className="webdev-container">

          <div className="webdev-layout">


            {/* =================================
                LEFT SIDE
                WEB DEVELOPMENT TOOLS
            ================================== */}

            <div className="webdev-tools-left">


              {/* SECTION HEADING */}

              <div className="webdev-section-heading">

                <div className="webdev-eyebrow">

                  <GraduationCap size={19} />

                  PROFESSIONAL WEB DEVELOPMENT

                </div>


                <h1>

                  Explore Our

                  <span> Web Development Tools</span>

                </h1>


                <p>

                  Discover the latest web development technologies
                  and tools to build modern, responsive and
                  powerful websites.

                </p>

              </div>



              {/* =================================
                  TOOLS GRID
              ================================== */}

              <div className="webdev-tools-grid">

                {webDevelopmentTools.map((tool) => {

                  const ToolIcon = tool.icon;

                  return (

                    <article
                      className="webdev-tool-card"
                      key={tool.id}
                    >


                      {/* ICON AND NAME */}

                      <div className="webdev-tool-heading">


                        <div className="webdev-tool-icon">

                          <ToolIcon size={24} strokeWidth={2} />

                        </div>


                        <div className="webdev-tool-title">

                          <span>

                            {tool.category}

                          </span>

                          <h3>

                            {tool.title}

                          </h3>

                        </div>


                      </div>



                      {/* TOOL DESCRIPTION */}

                      <p className="webdev-tool-description">

                        {tool.description}

                      </p>



                      {/* TOOL LEVEL */}

                      <div className="webdev-tool-footer">

                        <span>

                          <Clock3 size={14} />

                          {tool.level}

                        </span>

                      </div>


                    </article>

                  );

                })}

              </div>



              {/* BOTTOM NOTE */}

              <div className="webdev-tools-note">

                <div className="webdev-note-icon">

                  <Sparkles size={21} />

                </div>


                <div>

                  <strong>

                    Build Your Skills with Modern Technologies

                  </strong>


                  <p>

                    Learn industry-relevant tools and develop
                    practical projects with professional guidance.

                  </p>

                </div>

              </div>


            </div>



            {/* =================================
                RIGHT SIDE INQUIRY FORM
            ================================== */}

            <aside className="webdev-form-column">

              <div
                className="webdev-inquiry-sidebar"
                id="webdev-inquiry-form"
              >


                {/* FORM HEADER */}

                <div className="webdev-form-header">

                  <span className="webdev-form-label">

                    START YOUR DEVELOPMENT JOURNEY

                  </span>


                  <h2>

                    Have a Website

                    <span> Project in Mind?</span>

                  </h2>


                  <p>

                    Tell us about your requirements.
                    Our team will help you choose
                    the right development solution.

                  </p>

                </div>



                {/* =================================
                    INQUIRY FORM
                ================================== */}

                <form
                  className="webdev-inquiry-form"
                  onSubmit={handleSubmit}
                >


                  {/* FULL NAME */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-name">

                      Full Name *

                    </label>

                    <input
                      id="webdev-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* EMAIL */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-email">

                      Email Address *

                    </label>

                    <input
                      id="webdev-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* MOBILE NUMBER */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-phone">

                      Mobile Number *

                    </label>

                    <input
                      id="webdev-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* INTERESTED IN */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-course">

                      Interested In *

                    </label>

                    <select
                      id="webdev-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">

                        Select Web Development Service

                      </option>


                      {webDevelopmentTools.map((tool) => (

                        <option
                          key={tool.id}
                          value={tool.title}
                        >

                          {tool.title}

                        </option>

                      ))}


                      <option value="Website Development">

                        Complete Website Development

                      </option>


                      <option value="E-Commerce Website">

                        E-Commerce Website

                      </option>


                      <option value="Custom Web Application">

                        Custom Web Application

                      </option>


                      <option value="Other">

                        Other / Custom Requirement

                      </option>

                    </select>

                  </div>



                  {/* PROJECT DETAILS */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-message">

                      Project Details *

                    </label>

                    <textarea
                      id="webdev-message"
                      name="message"
                      rows="4"
                      placeholder="Tell us about your website or project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* SUCCESS MESSAGE */}

                  {submitted && (

                    <div className="webdev-form-success">

                      <CheckCircle2 size={19} />

                      <span>

                        Thank you! Your inquiry has been submitted.

                      </span>

                    </div>

                  )}



                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="webdev-submit-btn"
                  >

                    Submit Inquiry

                    <Send size={17} />

                  </button>



                  {/* PRIVACY */}

                  <div className="webdev-form-privacy">

                    <CheckCircle2 size={14} />

                    Your information will be kept private.

                  </div>


                </form>



                {/* CALL SECTION */}

                <div className="webdev-form-call">

                  <div className="webdev-call-content">

                    <span>

                      NEED HELP WITH YOUR PROJECT?

                    </span>


                    <strong>

                      Talk to our team

                    </strong>

                  </div>


                  <a
                    href="tel:+910000000000"
                    aria-label="Call our team"
                  >

                    <Phone size={19} />

                  </a>

                </div>


              </div>

            </aside>


          </div>

        </div>

      </section>



      {/* =====================================
          BOTTOM CTA
      ====================================== */}

      <section className="webdev-bottom-cta">

        <div className="webdev-container">

          <div className="webdev-bottom-content">


            <div>

              <span>

                <Sparkles size={16} />

                DESIGN. DEVELOP. INNOVATE.

              </span>


              <h2>

                Ready to Build Your Next Website?

              </h2>


              <p>

                Share your idea with us and let's create
                something amazing together.

              </p>

            </div>



            <div className="webdev-bottom-buttons">


              <button
                type="button"
                className="webdev-primary-btn"
                onClick={scrollToInquiry}
              >

                Enquire Now

                <ArrowRight size={17} />

              </button>


              <a
                href="tel:+910000000000"
                className="webdev-call-btn"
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
