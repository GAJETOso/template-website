import type { Metadata } from "next";
import { site } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { contact } = site;
  return (
    <section className="section">
      <div className="container narrow">
        <h1>Contact us</h1>
        <ul className="contact-list">
          <li>
            Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
          <li>
            Phone: <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
          </li>
          <li>Address: {contact.address}</li>
        </ul>
        <ContactForm />
      </div>
    </section>
  );
}
