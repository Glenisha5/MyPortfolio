import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import resumeWithImg from "./../../Assets/Glenisha_Resume.pdf";
import resumeWithoutImg from "../../Assets/GlenishaDsouza_Resume.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const [selectedResume, setSelectedResume] = useState(resumeWithImg);

  useEffect(() => {
    setWidth(window.innerWidth);
  }, []);

  return (
    <div>
      <Container fluid className="resume-section">
        <Particle />

        {/* Buttons for choosing resumes */}
        <Row style={{ justifyContent: "center", position: "relative", gap: "15px" }}>
          <Button
            variant={selectedResume === resumeWithImg ? "primary" : "outline-primary"}
            onClick={() => setSelectedResume(resumeWithImg)}
            style={{ maxWidth: "250px" }}
          >
            <AiOutlineDownload />
            &nbsp; Resume (With Image)
          </Button>

          <Button
            variant={selectedResume === resumeWithoutImg ? "primary" : "outline-primary"}
            onClick={() => setSelectedResume(resumeWithoutImg)}
            style={{ maxWidth: "250px" }}
          >
            <AiOutlineDownload />
            &nbsp; Resume (Without Image)
          </Button>
        </Row>

        {/* PDF Preview */}
        <Row className="resume">
          <Document file={selectedResume} className="d-flex justify-content-center">
            <Page pageNumber={1} scale={width > 786 ? 1.7 : 0.6} />
          </Document>
        </Row>

        {/* Download Button */}
        <Row style={{ justifyContent: "center", position: "relative" }}>
          <Button
            variant="success"
            href={selectedResume}
            target="_blank"
            style={{ maxWidth: "250px" }}
          >
            <AiOutlineDownload />
            &nbsp; Download Selected Resume
          </Button>
        </Row>
      </Container>
    </div>
  );
}

export default ResumeNew;
