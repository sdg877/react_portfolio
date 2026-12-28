import { useState } from "react";
import emailjs from "@emailjs/browser";
import "../Styles/CatSitting.css";

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_USER_ID;

export default function CatSittingForm() {
  const [status, setStatus] = useState("idle");
  const [startDate, setStartDate] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    const message = [
      `Phone: ${data.phone || "not given"}`,
      `Postcode: ${data.postcode}`,
      `Dates: ${data.startDate} to ${data.endDate}`,
      `Number of cats: ${data.cats}`,
      `Visits per day: ${data.visits}`,
      `About the cats: ${data.details || "nothing added"}`,
    ].join(" | ");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          reply_to: data.email,
          subject: "Cat sitting enquiry",
          message,
        },
        { publicKey: PUBLIC_KEY },
      );
      setStartDate("");
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="contact-success-overlay" role="status">
        <div className="success-icon">&#10003;</div>
        <h3>Enquiry sent</h3>
        <p>Thank you. I will respond within 24 hours.</p>
        <button
          type="button"
          className="contact-unique-button"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="contact-unique-form" onSubmit={handleSubmit}>
      <div className="contact-unique-row">
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="name">
            Name
          </label>
          <input
            className="contact-unique-input"
            id="name"
            name="name"
            autoComplete="name"
            required
          />
        </div>
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="email">
            Email
          </label>
          <input
            className="contact-unique-input"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
      </div>
      <div className="contact-unique-row">
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="phone">
            Phone (optional)
          </label>
          <input
            className="contact-unique-input"
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </div>
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="postcode">
            Postcode
          </label>
          <input
            className="contact-unique-input"
            id="postcode"
            name="postcode"
            autoComplete="postal-code"
            required
          />
        </div>
      </div>
      <div className="contact-unique-row">
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="startDate">
            First visit date
          </label>
          <input
            className="contact-unique-input"
            id="startDate"
            name="startDate"
            type="date"
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="endDate">
            Last visit date
          </label>
          <input
            className="contact-unique-input"
            id="endDate"
            name="endDate"
            type="date"
            min={startDate}
            required
          />
        </div>
      </div>
      <div className="contact-unique-row">
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="cats">
            Number of cats
          </label>
          <input
            className="contact-unique-input"
            id="cats"
            name="cats"
            type="number"
            min="1"
            defaultValue="1"
            required
          />
        </div>
        <div className="contact-unique-field">
          <label className="contact-unique-label" htmlFor="visits">
            Visits per day
          </label>
          <input
            className="contact-unique-input"
            id="visits"
            name="visits"
            type="number"
            min="1"
            defaultValue="1"
            required
          />
        </div>
      </div>
      <label className="contact-unique-label" htmlFor="details">
        Tell me about your cats
      </label>
      <textarea
        className="contact-unique-input contact-unique-textarea"
        id="details"
        name="details"
      />

      <div className="contact-unique-btn-wrap">
        <button
          type="submit"
          className="contact-unique-button"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send enquiry"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert">Sorry, that didn't send. Please try again.</p>
      )}
    </form>
  );
}
