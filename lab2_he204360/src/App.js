import { useState } from 'react';
import './App.css';
import Banner from './components/Banner';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';

function App() {
  const [tickets, setTickets] = useState([]);

  const handleBuyTicket = (movie) => {
    setTickets((prev) => {
      const existing = prev.find((item) => item.id === movie.id);
      if (existing) {
        return prev.map((item) =>
          item.id === movie.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        { id: movie.id, name: movie.name, price: movie.price, quantity: 1 },
      ];
    });
  };

  const ticketCount = tickets.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <Header ticketCount={ticketCount} />
      <Banner />
      <MovieList onBuyTicket={handleBuyTicket} />
      <MyTickets tickets={tickets} />
      <Footer></Footer>
    </div>
  );
}

export default App;
