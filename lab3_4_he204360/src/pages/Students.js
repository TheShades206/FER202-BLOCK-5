import React, { useState } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import Navbars from '../components/Navbars';
import Pagination from '../components/Pagination';
import StudentCard from '../components/StudentCard';
import students from '../data/student';

const ITEMS_PER_PAGE = 4;

function Students() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState('ALL');
  const [gpaOrder, setGpaOrder] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  const majors = [...new Set(students.map((student) => student.major))];

  const keyword = searchTerm.trim().toLowerCase();
  let filteredStudents = students.filter((student) => {
    const matchesSearch =
      keyword === '' ||
      student.name.toLowerCase().includes(keyword) ||
      student.id.toLowerCase().includes(keyword);
    const matchesMajor =
      selectedMajor === 'ALL' || student.major === selectedMajor;

    return matchesSearch && matchesMajor;
  });

  if (gpaOrder === 'asc') {
    filteredStudents = [...filteredStudents].sort((a, b) => a.gpa - b.gpa);
  } else if (gpaOrder === 'desc') {
    filteredStudents = [...filteredStudents].sort((a, b) => b.gpa - a.gpa);
  }

  const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedStudents = filteredStudents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div>
      <Navbars />
      <Container className="py-5">

        <Row className="g-3 align-items-center mb-4">
          <Col xs={12} md={4}>
            <Form.Control
              type="text"
              placeholder="Search by name or ID"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </Col>

          <Col xs={6} md={3}>
            <Form.Select
              aria-label="Filter by major"
              value={selectedMajor}
              onChange={(e) => {
                setSelectedMajor(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Majors</option>
              {majors.map((major) => (
                <option key={major} value={major}>
                  {major}
                </option>
              ))}
            </Form.Select>
          </Col>

          <Col xs={6} md={3}>
            <Form.Select
              aria-label="Sort by GPA"
              value={gpaOrder}
              onChange={(e) => {
                setGpaOrder(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="default">Default</option>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </Form.Select>
          </Col>

          <Col xs={12} md={2} className="text-md-end">
            <strong>Total: {filteredStudents.length}</strong>
          </Col>
        </Row>

        {filteredStudents.length === 0 ? (
          <p className="text-muted">No students found</p>
        ) : (
          <>
            <Row className="g-3">
              {paginatedStudents.map((student) => (
                <Col key={student.id} xs={12} sm={6} md={4} lg={3}>
                  <StudentCard student={student} />
                </Col>
              ))}
            </Row>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </Container>
    </div>
  );
}

export default Students;
