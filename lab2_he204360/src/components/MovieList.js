import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import moviesData from "../data/movies";
import MovieCard from "./MovieCard";

function MovieList({ onBuyTicket }) {
  const [movies, setMovies] = useState(moviesData);

  const handleBuy = (id) => {
    const target = movies.find((m) => m.id === id);
    if (!target || target.availableTickets <= 0) return;

    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? {
              ...movie,
              availableTickets: movie.availableTickets - 1,
              soldTickets: movie.soldTickets + 1,
            }
          : movie
      )
    );
    if (onBuyTicket) onBuyTicket(target);
  };

  return (
    <Container className="my-4">
      <h1 className="mb-4">Now Showing</h1>
      <Row xs={1} md={3} className="g-4">
        {movies.map((movie) => (
          <Col key={movie.id}>
            <MovieCard movie={movie} onBuy={handleBuy} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MovieList;
