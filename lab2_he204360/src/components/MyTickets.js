import { Container, Table } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";

function MyTickets({ tickets = [] }) {
  const grandTotal = tickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Container id="my-tickets" className="my-4">
        
      <h2 className="mb-3"><FaTicketAlt/>My Tickets</h2>
      {tickets.length === 0 ? (
        <p className="text-muted">No tickets purchased yet.</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>No.</th>
              <th>Movie Name</th>
              <th>Quantity</th>
              <th>Ticket Price</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket, index) => (
              <tr key={ticket.id}>
                <td>{index + 1}</td>
                <td>{ticket.name}</td>
                <td>{ticket.quantity}</td>
                <td>{ticket.price.toLocaleString("vi-VN")} VND</td>
                <td>
                  {(ticket.price * ticket.quantity).toLocaleString("vi-VN")} VND
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan={4} className="text-end fw-bold">
                Grand Total
              </td>
              <td className="fw-bold">
                {grandTotal.toLocaleString("vi-VN")} VND
              </td>
            </tr>
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default MyTickets;
