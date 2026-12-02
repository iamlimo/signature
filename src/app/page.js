"use client";
import React from "react";
import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Projects from "./components/Projects";

import Footer from "./components/Footer";
import Services from "./components/Services";
import Partners from "./components/Partners";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="home-page">
        <Hero />
        <div className="flex-container flexxy">
          <Ticker
            text="🚀We love to create high quality cinematography."
            speed={50}
          />
        </div>

        <div className="founderSpeechField signature section-shell">
          <div className="founderSpeechContent">
            <span className="section-kicker">Our story</span>
            <h2>Founder & Chief Executive Officer</h2>
            <p>
              Sanni Dhikrulah Olaniyi, an experienced film producer with 5+
              years of experience in developing, producing, managing, and
              delivering film projects. Specializes in feature films, short
              films, television series, documentaries and music, with expertise
              in production management, budgeting, creative and technology
              development, cast and crew coordination, and post-production
              supervision.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/founder-speech">
                <button className="hero-btn">Read Our Story</button>
              </a>
              <a href="/founder/resume">
                <button className="hero-btn">View Resume</button>
              </a>
            </div>
          </div>
        </div>

        <div className="services bg-[#1B1B1B] text-white signature section-shell">
          <Services />
        </div>

        <div className="projects bg-[#C72537] text-white signature section-shell">
          <div className="section-head-row">
            <h2>Our Projects</h2>
            <button className="btn">
              <a href="https://signaturetv.co">Watch Now</a>
            </button>
          </div>
          <Projects />
        </div>

        <div className="team signature bg-[#000000] text-white section-shell">
          <div className="section-title-wrap">
            <span className="section-kicker">The people</span>
            <h2>Our Team</h2>
          </div>
          {/* <h3 >Our team of creative and talented individuals</h3> */}
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 team-grid">
              <div className="team-card">
                <Image
                  src="/sanni.png"
                  alt="Sanni Dhikrulah Olaniyi"
                  className="rounded-xl shadow"
                  width={250}
                  height={250}
                />
                <h4 className="text-2xl font-bold">Sanni Dhikrulah Olaniyi</h4>
                <p className="text-sm">Founder / Creative Director</p>
              </div>

              <div className="team-card">
                <Image
                  src="/limo.png"
                  alt="Isaac Orija"
                  className="rounded-xl shadow"
                  width={250}
                  height={250}
                />
                <h4 className="text-2xl font-bold">Isaac Orija</h4>
                <p className="text-sm">Co-founder / CTO</p>
              </div>

              <div className="team-card">
                <Image
                  src="/future.png"
                  alt="Okeke Victor Chinemere"
                  className="rounded-xl shadow"
                  width={250}
                  height={250}
                />
                <h4 className="text-2xl font-bold">Okeke Victor Chinemere</h4>
                <p className="text-sm">Creative Designer</p>
              </div>
            </div>
          </div>
        </div>

        <div className="partners bg-[#1B1B1B] text-white signature section-shell">
          <Partners />
        </div>

        <div className="contact bg-[#1B1B1B] signature section-shell home-contact">
          <span className="section-kicker">Start a conversation</span>
          <h2>Get in touch</h2>
          <h3>Let’s work together</h3>
          <p className="text-center">
            We are always open to creative collaborations, exciting projects and
            opportunities to bring exceptional African stories to the world
          </p>
          <div className="home-contact__actions">
            <a href="/contact-us" className="hero-btn">
              Contact Us
            </a>
          </div>
          <div className="spacey"></div>
          <hr />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
