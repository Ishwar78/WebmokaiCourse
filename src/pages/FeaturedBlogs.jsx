
import React from "react";
import { ArrowRight } from "lucide-react";
import "./FeaturedBlogs.css";

const blogPosts = [
  {
    id: 1,
    category: "Web Tech",
    title:
      "Top Web Development Trends in 2026: Why Modern Frameworks Matter",
    description:
      "Discover how server components, AI integrations, and responsive micro-interactions are setting new standards for business web development.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85",
    featured: true,
    link: "/blog"
  },
  {
    id: 2,
    category: "SEO Insights",
    title:
      "Mastering Search Engine Optimization: How to Outrank Big Brands Organically",
    description:
      "A practical roadmap to conquering Google search rankings using user search intent, core web vitals, and topical authority frameworks.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85",
    link: "/blog"
  },
  {
    id: 3,
    category: "PPC & Ads",
    title:
      "How We Reduced Cost Per Lead by 58% Using Smart Google & Meta Ads",
    description:
      "Deep dive into audience segmentation, conversion rate optimization, and A/B tested landing pages that turn ad spend into high ROI.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=85",
    link: "/blog"
  },
  {
    id: 4,
    category: "App Strategy",
    title:
      "Mobile App Architecture: Choosing Between React Native and Flutter",
    description:
      "Evaluating performance, development speed, and ecosystem maturity when building modern enterprise cross-platform mobile apps.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
    link: "/blog"
  }
];

export default function FeaturedBlogs() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const otherPosts = blogPosts.filter((post) => !post.featured);

  return (
    <section className="featured-blogs-section" id="featured-blogs">

      <div className="featured-blogs-container">

        {/* LEFT FEATURED BLOG */}

        <div className="featured-blog-main">

          <div className="featured-blog-intro">

            <span className="featured-blog-kicker">
              TECH & DIGITAL INSIGHTS
            </span>

            <h2>
              Tech Perspectives: Featured Blogs
            </h2>

            {/* <p>
              Stay updated with our blogs featuring insights on
              innovative IT services, digital marketing strategies,
              and business growth tips to help you stay ahead.
            </p> */}

          </div>

          <article className="featured-blog-large">

            <a
              href={featuredPost.link}
              className="featured-blog-large-image"
              aria-label={featuredPost.title}
            >

              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                loading="lazy"
              />

              <span className="featured-blog-category">
                {featuredPost.category}
              </span>

            </a>

            <div className="featured-blog-large-content">

              <h3>{featuredPost.title}</h3>

              <p>{featuredPost.description}</p>

              <a
                href={featuredPost.link}
                className="featured-blog-link"
              >
                DISCOVER MORE
                <ArrowRight size={17} />
              </a>

            </div>

          </article>

        </div>


        {/* RIGHT SIDE BLOG LIST */}

        <div className="featured-blog-list">

          {otherPosts.map((post) => (

            <article
              className="featured-blog-horizontal"
              key={post.id}
            >

              <a
                href={post.link}
                className="featured-blog-thumbnail"
                aria-label={post.title}
              >

                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                />

                <span className="featured-blog-category">
                  {post.category}
                </span>

              </a>


              <div className="featured-blog-horizontal-content">

                <h3>{post.title}</h3>

                <p>{post.description}</p>

                <a
                  href={post.link}
                  className="featured-blog-link"
                >
                  DISCOVER MORE
                  <ArrowRight size={17} />
                </a>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}
