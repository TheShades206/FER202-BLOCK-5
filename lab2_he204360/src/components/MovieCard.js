import { Button, Card } from "react-bootstrap";
import movies from "../data/movies.png";

function MovieCard({ movie, onBuy }) {
  const { id, name, genre, price, availableTickets, status } = movie;
  const isOutOfStock = availableTickets <= 0;

  return (
    <Card className="">
      <Card.Img
        variant="top"
        src={movies}
        alt={name}
        style={{ height: 200, objectFit: "cover" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{name}</Card.Title>
        <Card.Text className="">Genre: {genre}</Card.Text>
        <Card.Text className="">
          Price: {price} VND
        </Card.Text>
        <Card.Text className="">
          Available Tickets: {isOutOfStock ? "Out of Stock" : <strong>{availableTickets}</strong>}
        </Card.Text>
        <Card.Text className="">
          Status: {status}
        </Card.Text>
        <Button
          variant={isOutOfStock ? "secondary" : "primary"}
          disabled={isOutOfStock}
          onClick={() => onBuy(id)}
        >
          {isOutOfStock ? "OUT OF STOCK" : "BUY TICKET"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
