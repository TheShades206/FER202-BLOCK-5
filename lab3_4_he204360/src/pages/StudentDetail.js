import React from 'react';
import { Button, Col, Container, Row, Table } from 'react-bootstrap';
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
        <Button
          as={Link}
          to="/students"
          variant="outline-secondary"
          size="sm"
          className="mb-4"
        >
          Back to Students
        </Button>

        {!student ? (
          <h3>Student not found</h3>
        ) : (
          <Row className="g-4 align-items-start">
            <Col md={4}>
              {student.image ? (
                <img
                  src={student.image}
                  alt={student.name}
                  className="w-100"
                  style={{ height: '260px', objectFit: 'cover' }}
                />
              ) : (
                <div
                  className="bg-body-secondary"
                  style={{ height: '260px' }}
                />
              )}
            </Col>

            <Col md={8}>
              <h4 className="mb-3">Student Information</h4>
              <Table bordered>
                <tbody>
                  <tr>
                    <th>Name</th>
                    <td>{student.name}</td>
                  </tr>
                  <tr>
                    <th>ID</th>
                    <td>{student.id}</td>
                  </tr>
                  <tr>
                    <th>Major</th>
                    <td>{student.major}</td>
                  </tr>
                  <tr>
                    <th>GPA</th>
                    <td>{student.gpa}</td>
                  </tr>
                </tbody>
              </Table>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
}

export default StudentDetail;
