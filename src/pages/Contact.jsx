
import { useState } from "react";

import {
  ArrowRight,
  Sparkles,
  Mail,
  MessageCircle,
  Video,
  Image as ImageIcon,
  Users,
  BriefcaseBusiness,
  CheckCircle2,
  Send,
  Clock3,
  Headphones,
  Zap
} from "lucide-react";

import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    interest: "",
    budget: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend success state.
    // Connect your backend API here when ready.

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      company: "",
      interest: "",
      budget: "",
      message: ""
    });
  };

  return (
    <main className="contact-page">

      {/* BACKGROUND DECORATIONS */}

      <div className="contact-bg-glow contact-glow-one"></div>
      <div className="contact-bg-glow contact-glow-two"></div>
      <div className="contact-bg-grid"></div>


      {/* =====================================
          CONTACT HERO
      ====================================== */}

      <section className="contact-section">

        <div className="contact-container">

          {/* =================================
              LEFT SIDE INFORMATION
          ================================== */}

          <div className="contact-left">

            <div className="contact-eyebrow">
              <span className="contact-eyebrow-icon">
                <Sparkles size={15} />
              </span>

              LET'S CONNECT
            </div>

            <h1 className="contact-main-heading">
              Let's talk about
              <span className="contact-gradient-text">
                {" "}what you want
                to create.
              </span>
            </h1>

            <p className="contact-description">
              Have an idea, a project or a question?
              We'd love to hear from you. Tell us what
              you're planning and let's explore what's
              possible together.
            </p>


            {/* CONTACT HIGHLIGHTS */}

            <div className="contact-highlights">

              <div className="contact-highlight-item">

                <div className="contact-highlight-icon">
                  <Video size={21} />
                </div>

                <div>
                  <h3>AI Video Creation</h3>
                  <p>
                    Bring your creative video ideas to life.
                  </p>
                </div>

              </div>


              <div className="contact-highlight-item">

                <div className="contact-highlight-icon">
                  <ImageIcon size={21} />
                </div>

                <div>
                  <h3>Creative Solutions</h3>
                  <p>
                    Explore powerful AI image and video tools.
                  </p>
                </div>

              </div>


              <div className="contact-highlight-item">

                <div className="contact-highlight-icon">
                  <Users size={21} />
                </div>

                <div>
                  <h3>Business & Partnerships</h3>
                  <p>
                    Discuss your team and business requirements.
                  </p>
                </div>

              </div>

            </div>


            {/* CONTACT INFO CARD */}

            <div className="contact-info-card">

              <div className="contact-info-icon">
                <MessageCircle size={22} />
              </div>

              <div className="contact-info-content">
                <span>HAVE A PROJECT IN MIND?</span>

                <h3>
                  Let's make something amazing.
                </h3>

                <p>
                  Share your requirements with us using
                  the inquiry form. Our team can help you
                  explore the right solution.
                </p>
              </div>

              <Sparkles
                className="contact-info-decoration"
                size={42}
              />

            </div>


            {/* BOTTOM TRUST POINTS */}

            <div className="contact-trust-row">

              <div>
                <CheckCircle2 size={16} />
                <span>Creative Support</span>
              </div>

              <div>
                <CheckCircle2 size={16} />
                <span>Business Enquiries</span>
              </div>

            </div>

          </div>


          {/* =================================
              RIGHT SIDE CONTACT FORM
          ================================== */}

          <div className="contact-right">

            <div className="contact-form-card">

              <div className="contact-form-header">

                <div className="contact-form-heading-icon">
                  <Send size={22} />
                </div>

                <div>
                  <span className="contact-form-kicker">
                    CONTACT FORM
                  </span>

                  <h2>Send us a message</h2>

                  <p>
                    Fill in the details below and tell us
                    how we can help.
                  </p>
                </div>

              </div>


              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                {/* NAME AND EMAIL */}

                <div className="contact-form-row">

                  <label className="contact-field">

                    <span>
                      Full Name <b>*</b>
                    </span>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </label>


                  <label className="contact-field">

                    <span>
                      Email Address <b>*</b>
                    </span>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </label>

                </div>


                {/* COMPANY */}

                <label className="contact-field">

                  <span>
                    Company / Organization
                  </span>

                  <input
                    type="text"
                    name="company"
                    placeholder="Enter company name (optional)"
                    value={formData.company}
                    onChange={handleChange}
                  />

                </label>


                {/* INTEREST AND BUDGET */}

                <div className="contact-form-row">

                  <label className="contact-field">

                    <span>
                      I'm Interested In <b>*</b>
                    </span>

                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select an option
                      </option>

                      <option value="AI Video Creation">
                        AI Video Creation
                      </option>

                      <option value="AI Image Generation">
                        AI Image Generation
                      </option>

                      <option value="Business / Team Plans">
                        Business / Team Plans
                      </option>

                      <option value="Product Demo">
                        Product Demo
                      </option>

                      <option value="Partnership">
                        Partnership
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </label>


                  <label className="contact-field">

                    <span>
                      Project Budget
                    </span>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select budget
                      </option>

                      <option value="Below $500">
                        Below $500
                      </option>

                      <option value="$500 - $1,000">
                        $500 - $1,000
                      </option>

                      <option value="$1,000 - $5,000">
                        $1,000 - $5,000
                      </option>

                      <option value="$5,000+">
                        $5,000+
                      </option>

                      <option value="Not decided">
                        Not decided yet
                      </option>

                    </select>

                  </label>

                </div>


                {/* MESSAGE */}

                <label className="contact-field contact-message-field">

                  <span>
                    Tell Us About Your Project <b>*</b>
                  </span>

                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Describe your idea, requirements or questions..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />

                </label>


                {/* SUCCESS MESSAGE */}

                {submitted && (
                  <div className="contact-success">
                    <CheckCircle2 size={19} />

                    <span>
                      Thank you! Your message has been
                      submitted successfully.
                    </span>
                  </div>
                )}


                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="contact-submit-btn"
                >
                  <span>Send Message</span>

                  <ArrowRight size={19} />
                </button>


                <div className="contact-form-footer">
                  <Clock3 size={15} />

                  <span>
                    Fill out the form and our team will
                    review your enquiry.
                  </span>
                </div>

              </form>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          BOTTOM CTA STRIP
      ====================================== */}

      <section className="contact-bottom-section">

        <div className="contact-bottom-inner">

          <div className="contact-bottom-icon">
            <Zap size={25} />
          </div>

          <div className="contact-bottom-text">
            <h3>Have something creative in mind?</h3>

            <p>
              Let's turn your next big idea into something
              extraordinary.
            </p>
          </div>

          <a
            href="#contact-form"
            className="contact-bottom-link"
            onClick={(e) => {
              e.preventDefault();

              document
                .querySelector(".contact-form-card")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "center"
                });
            }}
          >
            Start a Conversation
            <ArrowRight size={17} />
          </a>

        </div>

      </section>

    </main>
  );
}
