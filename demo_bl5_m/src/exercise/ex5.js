import { Container, Nav, Navbar, Form, Button } from 'react-bootstrap';
import fpt from "./fpt.jpg";
import banner from "./banner.png"
function Ex5() {
  return (
    <div>

    <Navbar expand="lg" className="bg-warning">
      <Container>
        <Navbar.Brand href="#home">
            <img
          src={fpt}
          alt={"dit me fpt"}
          width={120}
          
        />
        </Navbar.Brand>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">🏠 Trang chu</Nav.Link>
            <Nav.Link href="#link">ℹ️ Nganh hoc </Nav.Link>
            <Nav.Link href="#link">🛂 Tuyen sinh </Nav.Link>
            <Nav.Link href="#link">☀️ Sinh vien </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Tìm kiếm..."
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-dark" type="submit">
              Tìm
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <Container className='bg-danger'>
        <img src={banner} />
    </Container>
    </div>

    
  );
}

export default Ex5;