import { useState } from "react";
import { Users, Search, Mail, Phone, Trash2 } from "lucide-react";
import "./AdminContacts.css";

const initialContacts = [
  {
    id: 1,
    name: "Rohan Sharma",
    email: "rohan@example.com",
    phone: "+91 98765 43210",
    interest: "AI video creation",
    message: "Looking for an enterprise plan for our creative agency.",
    date: "Today",
  },
  {
    id: 2,
    name: "Ananya Verma",
    email: "ananya@studio.in",
    phone: "+91 98111 22334",
    interest: "Partnership",
    message: "Interested in collaborating on AI video workshops.",
    date: "Yesterday",
  },
];

export default function AdminContacts() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");

  const filtered = contacts.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.interest.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section className="admin-contacts-page">
      <div className="admin-contacts-header">
        <div>
          <span className="admin-contacts-kicker">
            <Users size={14} /> CONTACTS
          </span>
          <h1>Contact Submissions</h1>
          <p>View and manage messages sent from the Contact page.</p>
        </div>

        <label className="admin-contacts-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <div className="admin-contacts-list">
        {filtered.length === 0 ? (
          <div className="admin-contacts-empty">
            No contact submissions match your search.
          </div>
        ) : (
          filtered.map((item) => (
            <article className="admin-contact-card" key={item.id}>
              <div className="admin-contact-top">
                <div>
                  <h3>{item.name}</h3>
                  <span className="admin-contact-tag">{item.interest}</span>
                </div>
                <div className="admin-contact-actions">
                  <small>{item.date}</small>
                  <button
                    type="button"
                    className="admin-contact-delete"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete contact"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <p className="admin-contact-message">{item.message}</p>

              <div className="admin-contact-meta">
                <span>
                  <Mail size={14} /> {item.email}
                </span>
                <span>
                  <Phone size={14} /> {item.phone}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

