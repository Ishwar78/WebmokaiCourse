import { useState } from "react";
import { MessageSquare, Search, Mail, Phone, CheckCircle2 } from "lucide-react";
import "./AdminInquiries.css";

const initialInquiries = [
  {
    id: 1,
    name: "Kabir Mehta",
    mobile: "+91 98220 11223",
    email: "kabir@brandworks.in",
    subject: "AI Course Enrollment",
    message: "Want details about batch timings and fees for the AI Course.",
    status: "New",
  },
  {
    id: 2,
    name: "Priya Nair",
    mobile: "+91 99001 44556",
    email: "priya@digitalpulse.co",
    subject: "Digital Marketing & Video Editing",
    message: "Looking for corporate training for a 6-member marketing team.",
    status: "Reviewed",
  },
];

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [search, setSearch] = useState("");

  const filtered = inquiries.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setInquiries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "New" ? "Reviewed" : "New",
            }
          : item
      )
    );
  };

  return (
    <section className="admin-inquiries-page">
      <div className="admin-inquiries-header">
        <div>
          <span className="admin-inquiries-kicker">
            <MessageSquare size={14} /> INQUIRIES
          </span>
          <h1>Course &amp; Demo Inquiries</h1>
          <p>Track all inquiries from the hero form, course cards, and Book Now popup.</p>
        </div>

        <label className="admin-inquiries-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search inquiries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <div className="admin-inquiries-grid">
        {filtered.length === 0 ? (
          <div className="admin-inquiries-empty">
            No inquiries match your search.
          </div>
        ) : (
          filtered.map((item) => (
            <article className="admin-inquiry-card" key={item.id}>
              <div className="admin-inquiry-top">
                <div>
                  <h3>{item.name}</h3>
                  <span className="admin-inquiry-subject">{item.subject}</span>
                </div>

                <button
                  type="button"
                  className={`admin-inquiry-status ${
                    item.status === "Reviewed" ? "reviewed" : ""
                  }`}
                  onClick={() => toggleStatus(item.id)}
                >
                  <CheckCircle2 size={13} />
                  {item.status}
                </button>
              </div>

              <p className="admin-inquiry-message">{item.message}</p>

              <div className="admin-inquiry-meta">
                <span>
                  <Mail size={14} /> {item.email}
                </span>
                <span>
                  <Phone size={14} /> {item.mobile}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

