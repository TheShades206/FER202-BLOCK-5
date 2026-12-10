import { Carousel } from "react-bootstrap";
import banner1 from "../data/banner1.jpg";
import banner2 from "../data/banner2.jpg";
import banner3 from "../data/banner3.jpg";

function Banner() {
  return (
    <Carousel id="home">
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner1}
          alt="Discover your movie"
          style={{ height: 420, objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>DISCOVER YOUR MOVIE</h3>
          <p>Enjoy the latest movies and exciting cinema experiences</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner2}
          alt="Special movie ticket"
          style={{ height: 420, objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>SPECIAL MOVIE TICKET</h3>
          <p>Get special offers when booking your favourite movie tickets</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner3}
          alt="Book your tickets now"
          style={{ height: 420, objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>BOOK YOUR TICKETS NOW</h3>
          <p>Choose your favourite movie and book your ticket today</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;
