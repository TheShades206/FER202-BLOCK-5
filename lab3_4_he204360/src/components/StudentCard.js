import React from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useStudentContext } from "../context/ContextProvider";

function StudentCard({ student }) {
  const { toggleFavorite, isFavorite } = useStudentContext();
  const favorited = isFavorite(student.id);

  return (
    <Card>
      <Card.Img
        variant="top"
        src={student.image}
        alt={student.name}
        style={{ height: "180px", objectFit: "cover" }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{student.name}</Card.Title>
        <div className="">ID: {student.id}</div>
        <div className="">Major: {student.major}</div>
        <div className="">GPA: {student.gpa}</div>
        <div className="mt-auto d-flex gap-2">
          <Button as={Link} to={`/students/${student.id}`}>
            Details
          </Button>
          <Button type="button" onClick={() => toggleFavorite(student.id)}>
            {favorited ? "⭐Favorited" : "⭐Favorite"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default StudentCard;
