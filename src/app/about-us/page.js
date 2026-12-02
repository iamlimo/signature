"use client";
import Image from "next/image";
import Services from "../components/Services";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./About.css";

const About = () => {
  return (
    <>
      <Navbar />
      <main className="about-page">
        <section className="about-hero">
          <div className="about-content">
            <span className="section-kicker">About us</span>
            <h1>We turn ideas into stories people remember.</h1>
            <h2>Crafting visual stories that leave a signature mark.</h2>
            <p>
              Signature Pictures Network is a forward-thinking African media and
              entertainment company dedicated to creating, showcasing, and
              distributing world-class African stories to audiences across the
              globe. Through its streaming and digital distribution platform,
              Signature TV, the network brings authentic African films,
              visualizers, documentaries, commercials, and other compelling
              audiovisual content to a global audience.
              <br />
              At the intersection of creativity, culture, and technology,
              Signature Pictures Network leverages Signature TV to connect
              filmmakers, content creators, and audiences through accessible,
              engaging, and innovative digital entertainment experiences. With a
              commitment to amplifying African voices, empowering creative
              talent, and expanding the reach of African storytelling, Signature
              Pictures Network is shaping the future of how African content is
              produced, discovered, distributed, experienced, and celebrated
              worldwide.
            </p>
          </div>
        </section>

        <section className="about-image-block">
          <Image
            src="/about-spn.png"
            alt="Signature Pictures Network team and work"
            width={1600}
            height={900}
            priority
            style={{ width: "100%", height: "auto" }}
          />
        </section>

        <section className="about-services">
          <div className="section-heading">
            <span className="section-kicker">What we do</span>
            <h2>Our services</h2>
          </div>
          <Services />
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;
