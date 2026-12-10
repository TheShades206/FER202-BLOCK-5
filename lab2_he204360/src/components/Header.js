import { useEffect, useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

function Header() {
  const [ticketCount, setTicketCount] = useState(0);

  useEffect(() => {
    const handleUpdate = (e) => setTicketCount(e.detail);
    window.addEventListener('ticketsUpdated', handleUpdate);
    return () => window.removeEventListener('ticketsUpdated', handleUpdate);
  }, []);
  return (
    // sticky='top'
    <Navbar expand="lg" className="bg-body-tertiary" >
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center gap-2">
          <FaFilm />
          <span>NHP CINEMA TICKET</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#movies">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <Nav.Link href="#my-tickets" className="justify-content-end">
          <FaTicketAlt /> My Tickets: {ticketCount}
        </Nav.Link>
      </Container>
    </Navbar>
  );
}

export default Header;