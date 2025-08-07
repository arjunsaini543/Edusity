import React from "react";
const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "93c86881-6e00-4147-b695-83ab7288c1bd");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div class="contact-section">
      <div class="contact-container">
        <div class="contact-info">
          <h6>CONTACT US</h6>
          <h1>Get in Touch</h1>
          <h3>Send us a message 📩</h3>
          <p>
            Feel free to reach out through contact form or find our contact
            information below. Your feedback, questions, and suggestions are
            important to us as we strive to provide exceptional service to our
            university community.
          </p>
          <p>
            <i class="fa-solid fa-envelope"></i> Arjunzee2003@gmail.com
          </p>
          <p>
            <i class="fa-solid fa-phone"></i> 9812742096
          </p>
          <p>
            <i class="fa-solid fa-location-dot"></i>
            Haryana,karnal (gharaunda)
            <br />
            near Devi mandir,Railway road
          </p>
        </div>

        <div class="contact-form">
          <form onSubmit={onSubmit}>
            <label>Your name</label>
            <input type="text" placeholder="Enter your name" />

            <label>Phone Number</label>
            <input type="text" placeholder="Enter your mobile number" />

            <label>Write your messages here</label>
            <textarea rows="4" placeholder="Enter your message"></textarea>

            <button type="submit">
              Submit now <i class="fa-solid fa-arrow-right"></i>
            </button>
          </form>
          <span className="contact-send-message">{result}</span>
        </div>
      </div>
    </div>
  );
};
export default Contact;
 