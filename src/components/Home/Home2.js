import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.png";
import Tilt from "react-parallax-tilt";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I am a Computer Science student with a strong foundation in{" "}
              <b className="purple">C, Java, and JavaScript</b>. My interests
              lie in <b className="purple">web technologies, backend development,</b>{" "}
              and <b className="purple">blockchain applications</b>.
              <br />
              <br />
              I have hands-on experience in developing applications using{" "}
              <b className="purple">
                Node.js, Express.js, React.js, Next.js, and MongoDB
              </b>
              , along with skills in{" "}
              <b className="purple">
                authentication, authorization, and caching mechanisms
              </b>.
              <br />
              <br />
              Through academic projects and internships, I have worked on
              building <b className="purple">secure and scalable APIs</b>,{" "}
              <b className="purple">responsive web applications</b>, and{" "}
              <b className="purple">automation systems</b>. I also have
              experience with <b className="purple">UI/UX design using Figma</b>.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Glenisha5"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/glenisha-dsouza-b8a1032a7/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
