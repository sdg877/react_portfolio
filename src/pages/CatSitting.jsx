import { Link } from "react-router-dom";
import "../Styles/CatSitting.css";

const pricing = [
  { title: "Bookings 7 days and under", visit: 14, extraCat: 3 },
  { title: "Bookings 8 days and over", visit: 13, extraCat: 2 },
];

const areas = ["CR4", "SW16", "SW17", "SW19", "SM4", "SM5"];

export default function CatSitting() {
  return (
    <main className="gallery-page-container">
      <div className="gallery-wrapper">
        <h1 className="title-gallery">Cat Sitting</h1>

        <div className="gallery-card-glass cat-card">
          <p className="cat-text">
            An experienced cat sitter with over 30 years&apos; experience owning
            cats. I have completed over 100 pet sitting bookings, with 50+ repeat
            bookings. I have experience with nervous cats.
          </p>

          <Link to="/cats/enquire" className="map-toggle-btn cat-btn">
            Enquire now
          </Link>

          <h3>Prices</h3>
          <div className="price-grid">
            {pricing.map((plan) => (
              <article key={plan.title} className="price-card">
                <h4>{plan.title}</h4>
                <p className="price">£{plan.visit}</p>
                <p>per 30 minute visit</p>
                <p>£{plan.extraCat} extra per visit per additional cat</p>
              </article>
            ))}
          </div>
          <p className="cat-text">
            £5 extra per visit on Bank Holiday weekends, Easter and Christmas.
          </p>

          <h3>Areas covered</h3>
          <p className="cat-text">{areas.join(", ")}</p>
        </div>
      </div>
    </main>
  );
}
