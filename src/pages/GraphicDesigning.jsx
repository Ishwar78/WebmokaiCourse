
import { useState } from "react";

import {
  Palette,
  PenTool,
  Image,
  Layers,
  Video,
  Camera,
  Brush,
  WandSparkles,
  Layout,
  Film,
  Aperture,
  Type,
  Shapes,
  Monitor,
  Clapperboard,
  PencilRuler,
  Send,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Clock3,
  Phone,
  ArrowRight
} from "lucide-react";

import "./GraphicDesigning.css";


/* =========================================
   GRAPHIC DESIGNING TOOLS & COURSES
========================================= */

const graphicDesignTools = [

  {
    id: 1,
    title: "Adobe Photoshop",
    category: "PHOTO EDITING",
    description:
      "Learn professional photo editing, image manipulation and creative graphic designing.",
    level: "Beginner to Advanced",
    icon: Image
  },

  {
    id: 2,
    title: "Adobe Illustrator",
    category: "VECTOR GRAPHICS",
    description:
      "Create professional vector illustrations, logos, icons and creative artwork.",
    level: "Beginner to Advanced",
    icon: PenTool
  },

  {
    id: 3,
    title: "CorelDRAW",
    category: "GRAPHIC DESIGN",
    description:
      "Design print materials, banners, brochures, business cards and vector graphics.",
    level: "Beginner",
    icon: Shapes
  },

  {
    id: 4,
    title: "Figma",
    category: "UI/UX DESIGN",
    description:
      "Create modern website interfaces, app designs, prototypes and collaborative layouts.",
    level: "Intermediate",
    icon: Layout
  },

  {
    id: 5,
    title: "Canva",
    category: "CREATIVE DESIGN",
    description:
      "Design social media posts, presentations, marketing graphics and visual content.",
    level: "Beginner",
    icon: Palette
  },

  {
    id: 6,
    title: "Adobe InDesign",
    category: "PRINT & PUBLISHING",
    description:
      "Create professional magazines, brochures, catalogs and multi-page layouts.",
    level: "Intermediate",
    icon: Layers
  },

  {
    id: 7,
    title: "Adobe After Effects",
    category: "MOTION GRAPHICS",
    description:
      "Create motion graphics, visual effects, animated titles and creative animations.",
    level: "Advanced",
    icon: WandSparkles
  },

  {
    id: 8,
    title: "Adobe Premiere Pro",
    category: "VIDEO EDITING",
    description:
      "Edit professional videos with transitions, effects, audio and cinematic storytelling.",
    level: "Intermediate",
    icon: Video
  },

  {
    id: 9,
    title: "Adobe Lightroom",
    category: "PHOTO EDITING",
    description:
      "Enhance photographs with professional color correction and image adjustments.",
    level: "Beginner",
    icon: Camera
  },

  {
    id: 10,
    title: "UI/UX Design",
    category: "USER EXPERIENCE",
    description:
      "Learn user research, wireframing, interface design and user-friendly experiences.",
    level: "Intermediate",
    icon: Monitor
  },

  {
    id: 11,
    title: "Logo Design",
    category: "BRAND DESIGN",
    description:
      "Create memorable brand logos using professional design principles and creativity.",
    level: "Beginner to Advanced",
    icon: Brush
  },

  {
    id: 12,
    title: "Brand Identity Design",
    category: "BRANDING",
    description:
      "Build complete brand identities with colors, typography and visual guidelines.",
    level: "Intermediate",
    icon: Aperture
  },

  {
    id: 13,
    title: "Motion Graphics",
    category: "ANIMATION",
    description:
      "Design engaging animated graphics, visual storytelling and digital animations.",
    level: "Advanced",
    icon: Clapperboard
  },

  {
    id: 14,
    title: "Typography Design",
    category: "CREATIVE DESIGN",
    description:
      "Learn font selection, text composition and creative typography techniques.",
    level: "Beginner",
    icon: Type
  },

  {
    id: 15,
    title: "Social Media Design",
    category: "DIGITAL DESIGN",
    description:
      "Create attractive Instagram posts, Facebook creatives, ads and promotional designs.",
    level: "Beginner",
    icon: Sparkles
  },

  {
    id: 16,
    title: "3D Graphic Design",
    category: "3D DESIGN",
    description:
      "Explore 3D visuals, creative compositions, modeling and modern digital artwork.",
    level: "Advanced",
    icon: PencilRuler
  }

];


/* =========================================
   MAIN GRAPHIC DESIGNING COMPONENT
========================================= */

export default function GraphicDesigning() {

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
     SCROLL TO INQUIRY FORM
  ========================================= */

  const scrollToInquiry = () => {

    document
      .getElementById("graphic-inquiry-form")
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
    // to save graphic designing inquiries.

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

    <main className="graphic-page">


      {/* =====================================
          MAIN GRAPHIC DESIGNING SECTION
      ====================================== */}

      <section className="graphic-main-section">

        <div className="graphic-container">

          <div className="graphic-layout">


            {/* =================================
                LEFT SIDE
                GRAPHIC DESIGNING TOOLS
            ================================== */}

            <div className="graphic-tools-left">


              {/* SECTION HEADING */}

              <div className="graphic-section-heading">

                <div className="graphic-eyebrow">

                  <GraduationCap size={19} />

                  PROFESSIONAL GRAPHIC DESIGNING

                </div>


                <h1>

                  Explore Our

                  <span> Graphic Designing Tools</span>

                </h1>


                <p>

                  Discover creative design tools and technologies
                  to create stunning graphics, professional visuals
                  and amazing digital experiences.

                </p>

              </div>



              {/* =================================
                  GRAPHIC TOOLS GRID
              ================================== */}

              <div className="graphic-tools-grid">

                {graphicDesignTools.map((tool) => {

                  const ToolIcon = tool.icon;

                  return (

                    <article
                      className="graphic-tool-card"
                      key={tool.id}
                    >


                      {/* ICON AND TOOL NAME */}

                      <div className="graphic-tool-heading">


                        <div className="graphic-tool-icon">

                          <ToolIcon
                            size={24}
                            strokeWidth={2}
                          />

                        </div>


                        <div className="graphic-tool-title">

                          <span>

                            {tool.category}

                          </span>


                          <h3>

                            {tool.title}

                          </h3>

                        </div>


                      </div>



                      {/* TOOL DESCRIPTION */}

                      <p className="graphic-tool-description">

                        {tool.description}

                      </p>



                      {/* TOOL LEVEL */}

                      <div className="graphic-tool-footer">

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

              <div className="graphic-tools-note">

                <div className="graphic-note-icon">

                  <Sparkles size={21} />

                </div>


                <div>

                  <strong>

                    Turn Your Creativity Into Professional Skills

                  </strong>


                  <p>

                    Learn modern graphic designing tools and
                    develop creative projects with professional guidance.

                  </p>

                </div>

              </div>


            </div>



            {/* =================================
                RIGHT SIDE INQUIRY FORM
            ================================== */}

            <aside className="graphic-form-column">

              <div
                className="graphic-inquiry-sidebar"
                id="graphic-inquiry-form"
              >


                {/* FORM HEADER */}

                <div className="graphic-form-header">

                  <span className="graphic-form-label">

                    START YOUR CREATIVE JOURNEY

                  </span>


                  <h2>

                    Have a Creative

                    <span> Project in Mind?</span>

                  </h2>


                  <p>

                    Share your requirements with us.
                    Our team will help you find the right
                    graphic designing solution.

                  </p>

                </div>



                {/* =================================
                    INQUIRY FORM
                ================================== */}

                <form
                  className="graphic-inquiry-form"
                  onSubmit={handleSubmit}
                >


                  {/* FULL NAME */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-name">

                      Full Name *

                    </label>

                    <input
                      id="graphic-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* EMAIL */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-email">

                      Email Address *

                    </label>

                    <input
                      id="graphic-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* MOBILE */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-phone">

                      Mobile Number *

                    </label>

                    <input
                      id="graphic-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* INTERESTED IN */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-course">

                      Interested In *

                    </label>

                    <select
                      id="graphic-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">

                        Select Graphic Design Service

                      </option>


                      {graphicDesignTools.map((tool) => (

                        <option
                          key={tool.id}
                          value={tool.title}
                        >

                          {tool.title}

                        </option>

                      ))}


                      <option value="Complete Graphic Designing">

                        Complete Graphic Designing

                      </option>


                      <option value="Other">

                        Other / Custom Requirement

                      </option>

                    </select>

                  </div>



                  {/* PROJECT DETAILS */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-message">

                      Project Details *

                    </label>

                    <textarea
                      id="graphic-message"
                      name="message"
                      rows="4"
                      placeholder="Tell us about your design or project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* SUCCESS MESSAGE */}

                  {submitted && (

                    <div className="graphic-form-success">

                      <CheckCircle2 size={19} />

                      <span>

                        Thank you! Your inquiry has been submitted.

                      </span>

                    </div>

                  )}



                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="graphic-submit-btn"
                  >

                    Submit Inquiry

                    <Send size={17} />

                  </button>



                  {/* PRIVACY */}

                  <div className="graphic-form-privacy">

                    <CheckCircle2 size={14} />

                    Your information will be kept private.

                  </div>


                </form>



                {/* CALL SECTION */}

                <div className="graphic-form-call">

                  <div className="graphic-call-content">

                    <span>

                      NEED HELP WITH YOUR DESIGN?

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
          BOTTOM CTA SECTION
      ====================================== */}

      <section className="graphic-bottom-cta">

        <div className="graphic-container">

          <div className="graphic-bottom-content">


            <div>

              <span>

                <Sparkles size={16} />

                CREATE. DESIGN. INSPIRE.

              </span>


              <h2>

                Ready to Bring Your Creative Ideas to Life?

              </h2>


              <p>

                Share your design requirements and let's
                create something visually amazing together.

              </p>

            </div>



            <div className="graphic-bottom-buttons">


              <button
                type="button"
                className="graphic-primary-btn"
                onClick={scrollToInquiry}
              >

                Enquire Now

                <ArrowRight size={17} />

              </button>


              <a
                href="tel:+910000000000"
                className="graphic-call-btn"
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
