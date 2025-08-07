import { useState } from "react";

const testimonials = [
  {
    name: "Emily Williams",
    location: "Edusity, USA",
    text: `Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.`,
    image: "./feed1.jpeg",
  },
  {
    name: "William Jackson",
    location: "Edusity, USA",
    text: `Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.`,
    image: "./fed2.webp",
  },
  {
    name: "Sophia Clark",
    location: "Edusity, Canada",
    text: `Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.`,
    image: "./feed1.jpeg",
  },
  {
    name: "Liam Johnson",
    location: "Edusity, UK",
    text: `Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.`,
    image: "./fed2.webp",
  },
];

const Feedback = () => {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 2;

  const slideForward = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= testimonials.length ? 0 : prev + 1
    );
  };

  const slideBackward = () => {
    setStartIndex((prev) =>
      prev === 0 ? testimonials.length - visibleCount : prev - 1
    );
  };

  // Slice the array to get the visible cards
  const visibleTestimonials = testimonials.slice(
    startIndex,
    startIndex + visibleCount
  );

  // If we're at the end and can't get `visibleCount`, wrap around
  if (visibleTestimonials.length < visibleCount) {
    visibleTestimonials.push(
      ...testimonials.slice(0, visibleCount - visibleTestimonials.length)
    );
  }

  return (
    <>
      <div className="Feedback-text">
        <h5>Feedbacks</h5>
        <h1>What Students Say</h1>
      </div>

      <div className="testimonial-carousel">
        <button onClick={slideBackward} className="arrow-btn left">
          &larr;
        </button>

        {visibleTestimonials.map((t, idx) => (
          <div className="testimonial-card" key={idx}>
            <div className="testimonial-header">
              <img src={t.image} alt={t.name} className="avatar" />
              <div>
                <h4 className="name">{t.name}</h4>
                <p className="location">{t.location}</p>
              </div>
            </div>
            <p className="testimonial-text">{t.text}</p>
          </div>
        ))}

        <button onClick={slideForward} className="arrow-btn right">
          &rarr;
        </button>
      </div>
    </>
  );
};

export default Feedback;
