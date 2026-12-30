import { Link } from "react-router-dom";
import "../Styles/CatSitting.css";

const pricing = [
  { title: "Bookings 7 days and under", visit: 15, extraCat: 3 },
  { title: "Bookings 8 days and over", visit: 14, extraCat: 2 },
];

const cover = [
  { amount: "£1m", label: "Public liability" },
  { amount: "£25k", label: "Animal accidents and injuries, per incident" },
  { amount: "£10k", label: "Loss of keys" },
];

const areas = ["CR4", "SW16", "SW17", "SW19", "SM4", "SM5"];

export default function CatSitting() {
  return (
    <main className="gallery-page-container">
      <div className="gallery-wrapper">
        <div className="gallery-card-glass cat-card">
          <p className="cat-name">Sylvia Drake-Gill</p>
          <h1 className="title-gallery">Experienced Cat Sitter</h1>
          <p className="cat-text">
            Hello! I&apos;m the owner (mum) of two insanely spoiled cats and
            have grown up with cats and kittens all my life, so I genuinely
            understand the importance of finding the perfect sitter.
          </p>
          <p className="cat-text">
            One of my cats has irritable bowel disease, so I have experience in
            dealing with poorly cats.
          </p>
          <p className="cat-text">
            I absolutely adore all cats (even the shy or unfriendly ones!) and
            would be happy to look after yours while you&apos;re away. I am an
            experienced sitter with a 5-star rating and a high number of repeat
            clients.
          </p>

          <Link to="/cats/enquire" className="cat-btn">
            Enquire now
          </Link>

          <h2 className="cat-heading">Prices</h2>
          <div className="price-grid">
            {pricing.map((plan) => (
              <article key={plan.title} className="price-card">
                <h3>{plan.title}</h3>
                <p className="price">£{plan.visit}</p>
                <p>per 30 minute visit</p>
                <p>+ £{plan.extraCat} per visit for each additional cat</p>
              </article>
            ))}
          </div>
          <p className="cat-note">
            £5 extra per visit on Bank Holiday weekends, Easter and Christmas.
          </p>

          <h2 className="cat-heading">Fully insured</h2>
          <ul className="cover-grid">
            {cover.map((item) => (
              <li key={item.label}>
                <strong>{item.amount}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <h2 className="cat-heading">Areas covered</h2>
          <ul className="area-list">
            {areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>

          <Link to="/cats/enquire" className="cat-btn">
            Enquire now
          </Link>
        </div>
      </div>
    </main>
  );
}
