import React, { useState } from "react";
import "./contact.css";
import { assets } from "../../assets/assets/assets";

const Contact = () => {
  const [result, setResult] = useState("");

  // Consider using a try-catch block for better error handling
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "6602a119-f106-4446-90e7-dfee92ce902c");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    // Provide user feedback based on submission status
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    // Use semantic HTML for better accessibility
    <div className="contact">
      <div className="contact-col">
        <h3>
          Send us a message <img src={assets.msg_icon} alt="" />
        </h3>
        <p>
          Feel free to reach out through contact form or find our Contact
          information below.Your feedback, questions , and suggestions are
          important to us we strive to provide exceptional serice to our
          university community.
        </p>
        <ul>
          {/* Use more descriptive alt text for images */}
          <li>
            <img src={assets.mail_icon} alt="" />
            sahdev.kunalsoni@gmail.com
          </li>
          <li>
            <img src={assets.phone_icon} alt="" />
            +91 749*****12
          </li>
          <li>
            <img src={assets.location_con} alt="" />
            HARYANA,INDIA
          </li>
        </ul>
      </div>
      <div className="contact-col">
        {/* Add aria-labels for better accessibility */}
        <form onSubmit={onSubmit}>
          <label>YOUR NAME</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label>EMAIL</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />
          <label>Phone no.</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            required
          />
          <label>Write your message here </label>
          <textarea
            name="message"
            id=""
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit now <img src={assets.white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
