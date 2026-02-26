import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const AboutTeamArea = () => {
  return (
    <Wrapper>
      <div className="team-area">
        <div className="container">
          <div className="row">
            <div className="col-md-12 text-center">
              <div className="section-title center inner">
                <div className="section-thumb">
                  <img src="/assets/images/home-1/section-shape1.png" alt="" />
                </div>
                <h1>Meet Our Expert Members</h1>
                <p className="section-desc-1">
                  Proactively morph optimal infomediaries rather than accurate
                  expertise. Intrinsicly progressive resources rather than
                  resource-leveling
                </p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="single-team-box">
                <div className="team-thumb">
                  <img src="/assets/images/team/team-1.jpg" alt="" />
                </div>
                <div className="team-content">
                  <h4>Valentina Kerry</h4>
                  <p>General Manager</p>
                </div>
                <div className="team-contact-info">
                  <div className="team-social-info">
                    <ul>
                      <li>
                        <Link to="">
                          <i className="fab fa-facebook-f"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-twitter"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-linkedin-in"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-pinterest-p"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <span>example@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="single-team-box">
                <div className="team-thumb">
                  <img src="/assets/images/team/team-2.jpg" alt="" />
                </div>
                <div className="team-content">
                  <h4>Dhola Gai</h4>
                  <p>General Manager</p>
                </div>
                <div className="team-contact-info">
                  <div className="team-social-info">
                    <ul>
                      <li>
                        <Link to="">
                          <i className="fab fa-facebook-f"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-twitter"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-linkedin-in"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-pinterest-p"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <span>example@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="single-team-box">
                <div className="team-thumb">
                  <img src="/assets/images/team/team-3.jpg" alt="" />
                </div>
                <div className="team-content">
                  <h4>Samantha Shen</h4>
                  <p>General Manager</p>
                </div>
                <div className="team-contact-info">
                  <div className="team-social-info">
                    <ul>
                      <li>
                        <Link to="">
                          <i className="fab fa-facebook-f"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-twitter"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-linkedin-in"></i>
                        </Link>
                      </li>
                      <li>
                        <Link to="">
                          <i className="fab fa-pinterest-p"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <span>example@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="section-title two">
                <h4>Full Team</h4>
                <h1 className="fs-3">Enjoy Complete & Best</h1>
                <h1 className="fs-3">Quality Facilities</h1>
                <h1 className="fs-3">with our full team</h1>
              </div>
            </div>

            <div className="col-lg-6 col-md-12 text-end">
              <div className="luxury-button">
                <Link to="/team">View Full Team</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  .luxury-button:before {
    height: 0px !important;
  }
`;

export default AboutTeamArea;
