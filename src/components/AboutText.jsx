import React from "react";
import { Link } from "react-router-dom";
import SylviaImage from "../Assets/Images/Branding/Sylvia.jpeg";

const AboutText = () => {
  return (
    <div className="about-inner-content">
      <img
        loading="lazy"
        src={SylviaImage}
        alt="Sylvia Drake-Gill"
        className="profile-image"
      />
      <header className="about-header">
        <h2 className="about-title">About Sylvia</h2>
      </header>

      <article className="about-text-area">
        <p>
          I’m a Software Engineer who has been coding for three years. I love
          building fast, data-driven apps using Python and the MERN stack. I
          write clean, efficient code that makes life easier for the end user.
          I'm an all-rounder who enjoys the complexities of building a solid
          backend as well as making the frontend user-friendly too.
        </p>
        <p>
          I started out in Operations across TV, advertising and publishing.
          That previous life was a masterclass in project management and
          logistics; it taught me how to handle the pressure of messy projects
          and why clear communication is just as important as the code itself.
          That background taught me how to untangle complicated problems, a
          skill that translates directly to architecting clean, predictable
          code.
        </p>
        <p>
          In 2025, I was diagnosed with ADHD-C. While it was a huge shock for
          me, it wasn't for those close to me. My working style, ability to
          hyperfocus, my unique problem-solving skills and huge sense of justice
          suddenly made a lot more sense. I’ve learnt to channel that energy
          into coding, and I feel lucky to have found it. I love the logic of
          it; the satisfaction when a problem is actually solved and you can
          move on, is unmatched. Which is something I rarely had in the
          open-ended world of ops. I am also currently building an APP to help
          users with ADHD navigate some of the struggles it can cause.
        </p>
        <p>
          I'm a born and bred Londoner, having grown up in Ladbroke Grove, West
          London and making the traitorous move to South of the River in 2017. I
          live with my partner of nearly 10 years, Lawrence, and our two cats,
          Kitty and Osborne in Merton.
        </p>
        <p>
          In true ADHD fashion, I have a plethora of hobbies. Some of these
          include embroidery, pottery, collages, cooking, playing computer games
          and hiking. I spend a lot of time with my 92-year-old Grandad; we go
          out for lunch, discuss politics, and generally enjoy each other's
          company. I love{" "}
          <Link to="/gallery" className="custom-link">
            photography
          </Link>{" "}
          and trying to make art out of everyday objects. I also have a massive
          curiosity for the paranormal. I love ghost stories almost as much as a
          clean codebase. There's something about the unknown that excites me.
          I've also visited over 30 countries, including stints living in Berlin
          and Sydney; some of my favourite countries I have visited are Canada,
          Cuba, Turkey, Morocco, Fiji, and the Faroe Islands. Next on my list
          are South Korea, Japan, Mexico and Cambodia.
        </p>
      </article>
    </div>
  );
};

export default AboutText;
