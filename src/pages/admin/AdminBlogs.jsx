import { useState } from "react";
import { BookOpen, Plus, Trash2, Calendar } from "lucide-react";
import "./AdminBlogs.css";

const initialBlogs = [
  {
    id: 1,
    title: "How AI Video Workflows Are Transforming Brand Storytelling",
    category: "AI Video",
    date: "Dec 04, 2026",
    summary: "Learn how creative teams move from text prompts to 4K video drafts in minutes.",
  },
  {
    id: 2,
    title: "Top 5 Skills Every Digital Marketer Needs in 2026",
    category: "Digital Marketing",
    date: "Dec 01, 2026",
    summary: "A practical breakdown of SEO, performance ads, and AI-assisted content creation.",
  },
];

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [form, setForm] = useState({
    title: "",
    category: "",
    summary: "",
  });

  const handleAddBlog = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const newPost = {
      id: Date.now(),
      title: form.title.trim(),
      category: form.category.trim() || "General",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      summary: form.summary.trim(),
    };

    setBlogs((prev) => [newPost, ...prev]);
    setForm({ title: "", category: "", summary: "" });
  };

  const handleDeleteBlog = (id) => {
    setBlogs((prev) => prev.filter((post) => post.id !== id));
  };

  return (
    <section className="admin-blogs-page">
      <div className="admin-blogs-header">
        <div>
          <span className="admin-blogs-kicker">
            <BookOpen size={14} /> BLOG MANAGEMENT
          </span>
          <h1>Manage Blog Posts</h1>
          <p>Create new articles and manage published Seedance Studio stories.</p>
        </div>
      </div>

      <form className="admin-blog-composer" onSubmit={handleAddBlog}>
        <div className="admin-blog-composer-row">
          <label className="admin-blog-field">
            <span>Post Title</span>
            <input
              required
              type="text"
              placeholder="Enter blog title..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <label className="admin-blog-field">
            <span>Category</span>
            <input
              type="text"
              placeholder="AI Video, Marketing, Design..."
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </label>
        </div>

        <label className="admin-blog-field">
          <span>Summary</span>
          <textarea
            rows={2}
            placeholder="Short summary for the blog card..."
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
        </label>

        <button type="submit" className="admin-blog-submit">
          <Plus size={16} /> Publish Blog Post
        </button>
      </form>

      <div className="admin-blogs-list">
        {blogs.map((post) => (
          <article className="admin-blog-card" key={post.id}>
            <div className="admin-blog-card-top">
              <div>
                <span className="admin-blog-category">{post.category}</span>
                <h3>{post.title}</h3>
              </div>
              <button
                type="button"
                className="admin-blog-delete"
                onClick={() => handleDeleteBlog(post.id)}
                aria-label="Delete blog post"
              >
                <Trash2 size={15} />
              </button>
            </div>

            {post.summary && <p>{post.summary}</p>}

            <div className="admin-blog-date">
              <Calendar size={13} />
              <span>{post.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

