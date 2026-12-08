
import { useState } from "react";


import {
  ArrowRight,
  Phone,
  Send,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Clock3,
  BarChart3
} from "lucide-react";


import "./Marketing.css";


/* =========================================
   MARKETING COURSES
   Images from public folder
========================================= */

const marketingCourses = [
  {
    id: 1,
    title: "Digital Marketing",
    category: "POPULAR COURSE",
    description:
      "Learn complete digital marketing strategies to grow businesses online.",
    duration: "3 Months",
    level: "Beginner to Advanced",
    image: "/Marketing/overview.gif"
  },
  {
    id: 2,
    title: "SEO Training",
    category: "SEARCH MARKETING",
    description:
      "Learn how to rank websites on Google with practical SEO techniques.",
    duration: "2 Months",
    level: "Beginner",
    image: "/Marketing/searchengine.gif"
  },
  {
    id: 3,
    title: "Social Media Marketing",
    category: "SOCIAL MEDIA",
    description:
      "Master Instagram, Facebook and social media growth strategies.",
    duration: "2 Months",
    level: "Beginner to Advanced",
    image: "/Marketing/socialicon.png"
  },
  {
    id: 4,
    title: "Google Ads & PPC",
    category: "PAID ADVERTISING",
    description:
      "Learn Google Ads, campaign management and paid advertising.",
    duration: "2 Months",
    level: "Intermediate",
     image: "/Marketing/overview.gif"
  },
  {
    id: 5,
    title: "Content Marketing",
    category: "CONTENT CREATION",
    description:
      "Create engaging content and build a strong digital presence.",
    duration: "2 Months",
    level: "Beginner",
    image: "/Marketing/content.gif"
  },
  {
    id: 6,
    title: "Email Marketing",
    category: "EMAIL MARKETING",
    description:
      "Learn email campaigns, automation and customer engagement.",
    duration: "1 Month",
    level: "Beginner",
    image: "/Marketing/emailmarketing.gif"
  },
  {
    id: 7,
    title: "Affiliate Marketing",
    category: "ONLINE BUSINESS",
    description:
      "Discover affiliate strategies and learn how to build online income.",
    duration: "2 Months",
    level: "Beginner",
    image: "/Marketing/affiliate.gif"
  },
  {
    id: 8,
    title: "Business Strategy",
    category: "Business BUILDING",
    description:
      "Learn branding, audience targeting and business positioning.",
    duration: "2 Months",
    level: "Intermediate",
    image: "/Marketing/business.png"
  },
  {
    id: 9,
    title: "Performance Marketing",
    category: "ADVANCED MARKETING",
    description:
      "Understand marketing analytics, conversions and campaign optimization.",
    duration: "3 Months",
    level: "Advanced",
    image: "/Marketing/performance.png"
  }
];


/* =========================================
   MAIN COMPONENT
========================================= */

export default function Marketing() {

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
     SCROLL TO INQUIRY
  ========================================= */

  const scrollToInquiry = () => {

    document
      .getElementById("marketing-inquiry-form")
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
    // to save marketing course inquiries.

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

    <main className="marketing-page">

      {/* =====================================
          COURSES AND INQUIRY SECTION
      ====================================== */}

      <section className="marketing-main-section">

        <div className="marketing-container">

          <div className="marketing-layout">


            {/* =================================
                LEFT SIDE COURSES
            ================================== */}

            <div className="marketing-courses-left">


              {/* SECTION HEADING */}

              <div className="marketing-section-heading">

                <div className="marketing-eyebrow">

                  <GraduationCap size={19} />

                  OUR PROFESSIONAL COURSES

                </div>


                <h2>

                  Explore Our

                  <span> Marketing Courses</span>

                </h2>


                <p>

                  Discover professional marketing courses
                  designed to build your skills and grow
                  your digital career.

                </p>

              </div>



              {/* =================================
                  COURSE GRID
              ================================== */}

              <div className="marketing-courses-grid">

                {marketingCourses.map((course) => (

                  <article
                    className="marketing-course-card"
                    key={course.id}
                  >


                    {/* COURSE ICON AND TITLE */}

                    <div className="marketing-course-heading">


                      {/* PUBLIC FOLDER IMAGE */}

                      <div className="marketing-course-icon">

                        <img
                          src={course.image}
                          alt={`${course.title} icon`}
                          loading="lazy"
                        />

                      </div>


                      {/* COURSE NAME */}

                      <div className="marketing-course-title">

                        <span className="marketing-course-category">

                          {course.category}

                        </span>

                        <h3>

                          {course.title}

                        </h3>

                      </div>


                    </div>



                    {/* COURSE DESCRIPTION */}

                    <p className="marketing-course-description">

                      {course.description}

                    </p>



                    {/* COURSE DETAILS */}

                    {/* <div className="marketing-course-details">

                      <span>

                        <Clock3 size={14} />

                        {course.duration}

                      </span>


                      <span>

                        <BarChart3 size={14} />

                        {course.level}

                      </span>

                    </div> */}


                  </article>

                ))}

              </div>



              {/* COURSE NOTE */}

              <div className="marketing-course-note">

                <div className="marketing-note-icon">

                  <Sparkles size={21} />

                </div>

                <div>

                  <strong>

                    Find the Right Course for Your Goals

                  </strong>

                  <p>

                    Contact our team to learn more about
                    course details and enrollment.

                  </p>

                </div>

              </div>


            </div>



            {/* =================================
                RIGHT SIDE STICKY FORM
            ================================== */}

            <aside className="marketing-form-column">

              <div
                className="marketing-inquiry-sidebar"
                id="marketing-inquiry-form"
              >


                {/* FORM HEADER */}

                <div className="marketing-form-header">

                  {/* <span className="marketing-form-label">

                    START YOUR LEARNING JOURNEY

                  </span> */}


                  <h2>

                    Have a Course

                    <span> in Mind?</span>

                  </h2>


                  

                </div>



                {/* INQUIRY FORM */}

                <form
                  className="marketing-inquiry-form"
                  onSubmit={handleSubmit}
                >


                  {/* FULL NAME */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-name">

                      Full Name *

                    </label>

                    <input
                      id="marketing-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* EMAIL */}

                 



                  {/* PHONE */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-phone">

                      Mobile Number *

                    </label>

                    <input
                      id="marketing-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* COURSE */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-course">

                      Interested In *

                    </label>

                    <select
                      id="marketing-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">

                        Select Marketing Course

                      </option>


                      {marketingCourses.map((course) => (

                        <option
                          key={course.id}
                          value={course.title}
                        >

                          {course.title}

                        </option>

                      ))}


                      <option value="Other">

                        Other / Custom Training

                      </option>

                    </select>

                  </div>



                  {/* PROJECT DETAILS */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-message">

                      Message*

                    </label>

                    <textarea
                      id="marketing-message"
                      name="message"
                      rows="4"
                      placeholder="Tell us about your requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>



                  {/* SUCCESS MESSAGE */}

                  {submitted && (

                    <div className="marketing-form-success">

                      <CheckCircle2 size={19} />

                      <span>

                        Thank you! Your inquiry has been submitted.

                      </span>

                    </div>

                  )}



                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="marketing-submit-btn"
                  >

                    Submit Inquiry

                    <Send size={17} />

                  </button>



                  {/* PRIVACY */}

                  <div className="marketing-form-privacy">

                    <CheckCircle2 size={14} />

                    Your information will be kept private.

                  </div>


                </form>



                {/* CALL NOW */}

                <div className="marketing-form-call">

                  <div className="marketing-call-content">

                    <span>

                      NEED HELP CHOOSING A COURSE?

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

      <section className="marketing-bottom-cta">

        <div className="marketing-container">

          <div className="marketing-bottom-content">


            <div>

              <span>

                <Sparkles size={16} />

                LEARN. GROW. ACHIEVE.

              </span>


              <h2>

                Ready to Build Your Digital Marketing Career?

              </h2>


              <p>

                Connect with our team and discover
                the right learning opportunity.

              </p>

            </div>



            <div className="marketing-bottom-buttons">


              <button
                type="button"
                className="marketing-primary-btn"
                onClick={scrollToInquiry}
              >

                Enquire Now

                <ArrowRight size={17} />

              </button>


              <a
                href="tel:+910000000000"
                className="marketing-call-btn"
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
