import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Db  from "../../Assets/Projects/db.jpg";
import hotelbooking from "../../Assets/Projects/hotelbooking.jpg";
import JWT from "../../Assets/Projects/JWT.jpeg";
import Redis from "../../Assets/Projects/Redis.jpeg";
import vegan from "../../Assets/Projects/vegan.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My <strong className="purple">Projects </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Db}
              isBlog={false}
              title="Database Integration and Persistent Storage for the REST API"
              description="Extends the REST API with a database for 
              persistent storage using ORM/ODM and migrations. Secure credentials and 
              connection pooling are implemented for efficiency and reliability."
              ghLink="https://github.com/Glenisha5/REST_API_with_DB"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={JWT}
              isBlog={false}
              title="JWT-Based Authentication & Authorization"
              description="Addition of secure authentication and authorization using JWT with hashed passwords.
               It protects routes and enforces role-based access control for different user types. "
              ghLink="https://github.com/Glenisha5/JWT_authorization_authentication"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Redis}
              isBlog={false}
              title="Caching with Redis"
              description="Integration of Redis caching to improve API performance by storing frequently 
              accessed data. It includes cache invalidation, expiration policies, and performance measurement."
              ghLink="https://github.com/Glenisha5/Redis_Caching"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hotelbooking}
              isBlog={false}
              title="Hotel Booking Platform - Backend API"
              description="Developed a backend API for a hotel booking platform with room listings, search, and reservation
               features. It ensures secure user access, database integration, and robust validation with error handling."
              ghLink="https://github.com/Glenisha5/Hotel_Booking_Backend"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={vegan}
              isBlog={false}
              title="Vegan Recipes Website"
              description="Developed a Website for Vegan Recipes which contains information about Vegan Food and easy
              recipes.Build it using Html,Css,JavaScript and React."
              ghLink="https://github.com/Glenisha5/Vegan-Recipes"

            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
