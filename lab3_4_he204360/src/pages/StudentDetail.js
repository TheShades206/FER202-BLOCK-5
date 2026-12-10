import React from 'react';
import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import Navbars from '../components/Navbars';
import students from '../data/student';

function StudentDetail() {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);

  return (
    <div>
      <Navbars />
      <Container className="py-5">
        <div className="mx-auto" style={{ maxWidth: '680px' }}>
          <Button
            as={Link}
            to="/students"
            variant="outline-secondary"
            size="sm"
            className="mb-3"
          >
            Back to Students
          </Button>

          {!student ? (
            <Card>
              <Card.Body className="text-center">
                <h3>Student not found</h3>
              </Card.Body>
            </Card>
          ) : (
            <Card className="overflow-hidden">
              <Row className="g-0">
                <Col md={5}>
                  {student.image ? (
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-100 h-100"
                      style={{ objectFit: 'cover', minHeight: '240px' }}
                    />
                  ) : (
                    <div
                      className="bg-body-secondary h-100"
                      style={{ minHeight: '240px' }}
                    />
                  )}
                </Col>

                <Col md={7}>
                  <Card.Body>
                    <Card.Title className="mb-3">{student.name}</Card.Title>
                    <div className="mb-2">ID: {student.id}</div>
                    <div className="mb-2">Major: {student.major}</div>
                    <div>GPA: {student.gpa}</div>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          )}
        </div>
      </Container>
    </div>
  );
}

export default StudentDetail;
