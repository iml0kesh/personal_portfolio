import React from "react";
import { Choice } from "./Choice";
import { ToggleChoice } from "./ToggleChoice";

export const Homepage = () => {
  return (
    <>
      <div className="personalPort" id="container">
        <div className="Section01">
          <div className="right">
            <img src="./images/IMG_6543.JPG" alt="" className="img" />
          </div>
          <div className="left">
            <h1>Hello World</h1>
            <h2 className="name">I'm Lokesh Matta</h2>
            <div className="info">
              <div className="socials-nav">
                <a
                  href="https://github.com/iml0kesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  <img src="images/logos/github.png" alt="GitHub Logo" />
                  Github
                </a>

                <a
                  href="https://www.linkedin.com/in/iaml0kesh/"
                  target="_blank"
                  className="social-btn"
                >
                  <img src="images/logos/Linkedin.png" alt="Linkedin" />
                  Linkedin
                </a>

                <a
                  href="https://x.com/iaml0kesh"
                  target="_blank"
                  className="social-btn"
                >
                  <img src="images/logos/x.png" alt="Linkedin" />
                  Twitter
                </a>

                <a
                  href="https://instagram.com/iaml0kesh"
                  target="_blank"
                  className="social-btn"
                >
                  <img src="images/logos/instagram.png" alt="Instagram" />
                  Instagram
                </a>
              </div>

              {/* <p className="v-count">
                Visitor Count : &nbsp;<span className="v-num">69</span>
              </p> */}
            </div>
          </div>
        </div>
      </div>
      {/* <Choice /> */}
      <div id="static-binary-grid" aria-hidden="true"></div>
      <ToggleChoice />
    </>
  );
};
