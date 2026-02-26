import React from "react";
import styled from "styled-components";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const testimonials = [
  {
    id: 1,
    content:
      "“Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately interactive infrastructures after maintainable are”",
    rating: 5,
    quoteImg: "/assets/images/inner/testi-quote.png",
    authorImg: "/assets/images/inner/testi-inner-1.png",
    authorName: "John D. Alexon",
    authorTitle: "Traveller",
  },
  {
    id: 2,
    content:
      "“Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately interactive infrastructures after maintainable are”",
    rating: 5,
    quoteImg: "/assets/images/inner/testi-quote.png",
    authorImg: "/assets/images/inner/testi-inner-2.png",
    authorName: "Zaman D. John",
    authorTitle: "Tourist",
  },
  {
    id: 3,
    content:
      "“Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately interactive infrastructures after maintainable are”",
    rating: 5,
    quoteImg: "/assets/images/inner/testi-quote.png",
    authorImg: "/assets/images/inner/testi-inner-3.png",
    authorName: "Mukul Ansari",
    authorTitle: "Traveller",
  },
  {
    id: 4,
    content:
      "“Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately interactive infrastructures after maintainable are”",
    rating: 5,
    quoteImg: "/assets/images/inner/testi-quote.png",
    authorImg: "/assets/images/inner/testi-inner-2.png",
    authorName: "Sam T. Harris",
    authorTitle: "Explorer",
  },
  {
    id: 5,
    content:
      "“Rapidiously myocardinate cross-platform intellectual capital after marketing model. Appropriately interactive infrastructures after maintainable are”",
    rating: 5,
    quoteImg: "/assets/images/inner/testi-quote.png",
    authorImg: "/assets/images/inner/testi-inner-3.png",
    authorName: "Sarah T. Doe",
    authorTitle: "Photographer",
  },
];

const AboutTestimonialArea = () => {
  return (
    <Wrapper>
      <div className="testimonial-area inner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="section-title two">
                <h4>Eque Heritage Hotel & Resort </h4>
                <h1>clients feedback</h1>
                <h1>about services</h1>
              </div>
            </div>
          </div>
          <div className="row border-add">
            <OwlCarousel
              className="testi-list-inner owl-carousel"
              loop
              margin={10}
              nav
              dots
              autoplay
              autoplayTimeout={3000}
              autoplayHoverPause
              responsive={{
                0: {
                  items: 1, // 1 item for small screens (mobile)
                },
                600: {
                  items: 2, // 2 items for medium screens (tablets)
                },
                1000: {
                  items: 3, // 3 items for large screens (desktops)
                },
              }}
              // items={1}
            >
              {testimonials.map((testimonial) => (
                <div className="col-md-12" key={testimonial.id}>
                  <div className="single-testimonial-box">
                    <div className="testimonial-content">
                      <p style={{ textAlign: "justify" }}>
                        {testimonial.content}
                      </p>
                      <div className="testi-reating">
                        <ul>
                          {Array.from({ length: testimonial.rating }).map(
                            (_, index) => (
                              <li key={index}>
                                <i className="fas fa-star"></i>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                      <div className="testi-quote">
                        <img src={testimonial.quoteImg} alt="Quote" />
                      </div>
                    </div>
                    <div className="testi-author">
                      <div className="testi-thumb">
                        <img
                          src={testimonial.authorImg}
                          alt={testimonial.authorName}
                        />
                      </div>
                      <div className="testi-title">
                        <h4>{testimonial.authorName}</h4>
                        <p>{testimonial.authorTitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </OwlCarousel>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};
const Wrapper = styled.section`
  .owl-carousel .owl-nav button.owl-prev,
  button.owl-next {
    display: none !important;
  }
`;

export default AboutTestimonialArea;
