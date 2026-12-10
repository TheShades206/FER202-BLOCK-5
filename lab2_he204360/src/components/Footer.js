import { Col, Container, Row } from "react-bootstrap";
import { FaFilm } from "react-icons/fa";

function Footer() {
  return (
    <footer className=" border-top py-4 mt-5">
      <Container>
        <Row className="align-items-center gy-3">
          <Col md={6}>
            <h5 className="d-flex align-items-center gap-2 mb-1">
              <FaFilm />
              <span>NHP CINEMA TICKET</span>
            </h5>
            <p className="text-muted mb-0">
              Class Name : FER202 
            </p>
            <p className="text-muted mb-0">
               Copyright no shit
            </p>
          </Col>

          <Col md={6} className="text-md-end">
            <p className="mb-1 fw-semibold">Nguyen Huu Phong — HE204360</p>
            <p className="mb-0 text-muted">
              Email:{" "}
                    shadowphongnguyen@gmail.com
              
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
