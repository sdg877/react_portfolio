import { Link } from "react-router-dom";
import CatSittingForm from "../components/CatSittingForm";
import "../Styles/CatSitting.css";

export default function CatEnquiry() {
  return (
    <main className="contact-unique-main">
      <div className="contact-unique-card">
        <Link to="/catsitting" className="cat-back">
          &larr; Back to cat sitting
        </Link>

        <div className="contact-unique-header">
          <p className="cat-name">Sylvia Drake-Gill</p>
          <h1 className="contact-unique-title">Enquire now</h1>
          <p className="contact-unique-desc">
            Tell me about your booking and I will respond within 24 hours.
          </p>
        </div>

        <CatSittingForm />
      </div>
    </main>
  );
}
