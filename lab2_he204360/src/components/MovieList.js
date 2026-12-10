import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import moviesData from "../data/movies";
import MovieCard from "./MovieCard";
import MyTickets from "./MyTickets";

function MovieList() {
  const [movies, setMovies] = useState(moviesData);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const total = tickets.reduce((sum, item) => sum + item.quantity, 0);
    window.dispatchEvent(new CustomEvent("ticketsUpdated", { detail: total }));
  }, [tickets]);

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

    setTickets((prev) => {
      const existing = prev.find((item) => item.id === target.id);
      if (existing) {
        return prev.map((item) =>
          item.id === target.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        { id: target.id, name: target.name, price: target.price, quantity: 1 },
      ];
    });
  };

  return (
    <>
      <Container id="movies" className="my-4">
        <h1 className="mb-4">Now Showing</h1>
        <Row xs={1} md={2} className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id}>
              <MovieCard movie={movie} onBuy={handleBuy} />
            </Col>
          ))}
        </Row>
      </Container>
      <MyTickets tickets={tickets} />
    </>
  );
}

export default MovieList;
