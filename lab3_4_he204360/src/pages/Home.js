import React from 'react';
import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Navbars from '../components/Navbars';
import students from '../data/student';

function Home() {
  const stats = [
    { label: 'Total Students', value: students.length },
    { label: 'SE', value: students.filter((s) => s.major === 'SE').length },
    { label: 'BA', value: students.filter((s) => s.major === 'BA').length },
    { label: 'MC', value: students.filter((s) => s.major === 'MC').length },
  ];

  return (
    <div>
      <Navbars />
      <Container className="py-5">
        <div className="text-center mb-4">
          <h2>Student Management System</h2>
          <p className="text-muted">
            Manage and explore student information easily
          </p>
        </div>

        <Row className="g-3 mb-4">
          {stats.map((item) => (
            <Col key={item.label} xs={12} sm={6} md={3}>
              <Card className="h-100 text-center">
                <Card.Body>
                  <div className="text-muted mb-2">{item.label}</div>
                  <h2>{item.value}</h2>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center">
          <Button as={Link} to="/students" variant="primary">
            ℹ️ View Student List
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default Home;
