
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sparkles,
  Clock3,
  CalendarDays,
  BookOpen,
  TrendingUp,
  ChevronRight
} from "lucide-react";

import "./Blog.css";

/* =========================================
   BLOG DATA
========================================= */

const blogPosts = [
  {
    id: 1,
    category: "CREATOR NOTES",
    title: "How to Structure a Video Prompt",
    description:
      "Start with the scene, describe the action and finish with the mood and camera direction. Learn how to turn a simple idea into a clear creative prompt.",
    date: "December 03, 2026",
    readTime: "5 min read",
    image: "/googleads.png",
    featured: true
  },
  {
    id: 2,
    category: "INSPIRATION",
    title: "Build a Visual World",
    description:
      "Use recurring visual references to give your creative direction a recognisable look. Discover how consistent visual elements can shape your storytelling.",
    date: "December 02, 2026",
    readTime: "4 min read",
    image: "/performance.png"
  },
  {
    id: 3,
    category: "AI VIDEO",
    title: "Explore New Possibilities with AI Video",
    description:
      "Discover how text prompts and image references can help you experiment with new visual ideas and creative directions.",
    date: "November 28, 2026",
    readTime: "6 min read",
    image: "/seotraining.png"
  },
  {
    id: 4,
    category: "CREATOR NOTES",
    title: "A Better Workflow for Creative Projects",
    description:
      "Organise your ideas, define your visual direction and create a simple workflow that makes your creative process easier.",
    date: "November 24, 2026",
    readTime: "5 min read",
    image: "/socialmedia.png"
  },
  {
    id: 5,
    category: "AI VIDEO",
    title: "From Simple Ideas to Cinematic Stories",
    description:
      "Learn how scene descriptions, camera directions and visual references can help you plan more expressive video concepts.",
    date: "November 20, 2026",
    readTime: "7 min read",
    image: "/emailmarketing.png"
  },
  {
    id: 6,
    category: "INSPIRATION",
    title: "Find Inspiration for Your Next Creation",
    description:
      "Explore different creative approaches and discover new ways to experiment with visual storytelling.",
    date: "November 16, 2026",
    readTime: "4 min read",
    image: "/contentmarketing.png"
  }
];

const categories = [
  "ALL",
  "CREATOR NOTES",
  "INSPIRATION",
  "AI VIDEO"
];


/* =========================================
   IMAGE COMPONENT
========================================= */

function BlogImage({ src, alt, className = "" }) {
  return (
    <div className={`blog-image-wrapper ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden";
        }}
      />
    </div>
  );
}


/* =========================================
   BLOG COMPONENT
========================================= */

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "ALL" ||
        post.category === activeCategory;

      const searchText = searchQuery.toLowerCase();

      const matchesSearch =
        post.title.toLowerCase().includes(searchText) ||
        post.description.toLowerCase().includes(searchText) ||
        post.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const featuredPost = blogPosts.find(
    (post) => post.featured
  );

  const regularPosts = filteredPosts.filter(
    (post) => !post.featured
  );

  return (
    <main className="blog-page">

      {/* BACKGROUND EFFECTS */}

      <div className="blog-bg-glow blog-glow-one"></div>
      <div className="blog-bg-glow blog-glow-two"></div>
      <div className="blog-bg-grid"></div>


      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="blog-hero">

        <div className="blog-hero-content">

          <div className="blog-eyebrow">
            <span className="blog-eyebrow-icon">
              <Sparkles size={16} />
            </span>

            SEEDANCE STUDIO JOURNAL
          </div>

          <h1>
            Ideas, Stories &
            <span> Creative Inspiration.</span>
          </h1>

          <p>
            Explore practical tips, creative ideas, product
            updates and perspectives from people working
            at the edge of AI video.
          </p>

          <div className="blog-hero-stats">

            <div>
              <BookOpen size={18} />
              <span>Creative Insights</span>
            </div>

            <div>
              <TrendingUp size={18} />
              <span>Latest Ideas</span>
            </div>

            <div>
              <Sparkles size={18} />
              <span>AI Inspiration</span>
            </div>

          </div>

        </div>


        {/* HERO REAL IMAGE */}

        <div className="blog-hero-image">

          <BlogImage
            src="/blog-images/blog-hero.jpg"
            alt="Creative AI video production workspace"
          />

          <div className="blog-hero-image-overlay">
            <span>CREATE SOMETHING NEW</span>
            <h3>Ideas Into Reality</h3>
          </div>

        </div>

      </section>


      {/* =====================================
          FEATURED ARTICLE
      ====================================== */}

      <section className="blog-featured-section">

        <div className="blog-section-heading">

          <div>
            <span className="blog-section-kicker">
              EDITOR'S PICK
            </span>

            <h2>
              Featured <span>Story</span>
            </h2>
          </div>

          <p>
            A little inspiration to help you create something
            extraordinary.
          </p>

        </div>


        {featuredPost && (

          <article className="blog-featured-card">

            <div className="featured-visual">

              <BlogImage
                src={featuredPost.image}
                alt={featuredPost.title}
              />

              <span className="featured-image-badge">
                FEATURED STORY
              </span>

            </div>


            <div className="featured-content">

              <div className="blog-post-meta">

                <span className="blog-category">
                  {featuredPost.category}
                </span>

                <span className="blog-meta-item">
                  <Clock3 size={14} />
                  {featuredPost.readTime}
                </span>

              </div>

              <h3>{featuredPost.title}</h3>

              <p>{featuredPost.description}</p>

              <div className="featured-bottom">

                <span className="blog-date">
                  <CalendarDays size={14} />
                  {featuredPost.date}
                </span>

                <Link
                  to="/contact"
                  className="blog-read-link"
                >
                  Discuss this idea
                  <ArrowRight size={17} />
                </Link>

              </div>

            </div>

          </article>

        )}

      </section>


      {/* =====================================
          ALL BLOG ARTICLES
      ====================================== */}

      <section className="blog-list-section">

        <div className="blog-section-heading blog-list-heading">

          <div>
            <span className="blog-section-kicker">
              EXPLORE OUR JOURNAL
            </span>

            <h2>
              Latest <span>Articles</span>
            </h2>
          </div>

          <p>
            Ideas, tutorials and creative insights to keep
            your imagination moving.
          </p>

        </div>


        {/* SEARCH AND FILTER */}

        <div className="blog-toolbar">

          <div className="blog-category-filters">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                className={`blog-filter-btn ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>


          <div className="blog-search">

            <Search size={18} />

            <input
              type="search"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

          </div>

        </div>


        {/* BLOG GRID */}

        <div className="blog-grid">

          {regularPosts.map((post, index) => (

            <article
              className="blog-card"
              key={post.id}
              style={{
                animationDelay: `${index * 0.08}s`
              }}
            >

              {/* ACTUAL BLOG IMAGE */}

              <div className="blog-card-visual">

                <BlogImage
                  src={post.image}
                  alt={post.title}
                />

                <span className="blog-card-image-number">
                  0{post.id}
                </span>

              </div>


              {/* CARD CONTENT */}

              <div className="blog-card-content">

                <div className="blog-post-meta">

                  <span className="blog-category">
                    {post.category}
                  </span>

                  <span className="blog-meta-item">
                    <Clock3 size={13} />
                    {post.readTime}
                  </span>

                </div>


                <h3>{post.title}</h3>

                <p>{post.description}</p>


                <div className="blog-card-footer">

                  <span className="blog-date">
                    <CalendarDays size={13} />
                    {post.date}
                  </span>

                  <Link
                    to="/contact"
                    className="blog-card-read"
                    aria-label={`Discuss ${post.title}`}
                  >
                    <ArrowRight size={19} />
                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>


        {/* EMPTY SEARCH RESULT */}

        {regularPosts.length === 0 && (

          <div className="blog-empty-state">

            <Search size={30} />

            <h3>No articles found</h3>

            <p>
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("ALL");
              }}
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>


      {/* =====================================
          BLOG BOTTOM CTA
      ====================================== */}

      <section className="blog-cta-section">

        <div className="blog-cta-inner">

          <div className="blog-cta-image">

            <BlogImage
              src="/blog-images/creative-cta.jpg"
              alt="Creative video production"
            />

          </div>

          <div className="blog-cta-content">

            <span>
              YOUR NEXT CREATIVE IDEA STARTS HERE
            </span>

            <h2>
              Ready to create something amazing?
            </h2>

            <p>
              Explore new creative possibilities and bring
              your imagination to life with Seedance Studio.
            </p>

          </div>

          <Link
            to="/contact"
            className="blog-cta-button"
          >
            Get in Touch
            <ChevronRight size={19} />
          </Link>

        </div>

      </section>

    </main>
  );
}
