import React from "react";

const Contact = () => (
  <div
    style={{
      padding: "40px 20px",
      backgroundColor: "green",
      minHeight: "100vh",
    }}
  >
    <h2 style={{ color: "white", marginBottom: "30px" }}>Contact Us</h2>

    <div className="row">
      {/* Left Side - Contact Info */}
      <div className="col-md-6" style={{ color: "white" }}>
        <p>
          <strong>Address:</strong> Jomo Kenyatta University, Juja, Kiambu
          County, Kenya
        </p>
        <p>
          <strong>Phone:</strong> +254 712 345 678
        </p>
        <p>
          <strong>Email:</strong> info@jomokenyattaprimary.ac.ke
        </p>
      </div>

      {/* Right Side - Contact Form */}
      <div className="col-md-6">
        <br />
        <h5 className="text-center text-light bg-dark p-2">
          Send Us a Message
        </h5>
        <form action="https://formsubmit.co/vadckomach@gmail.com" method="POST">
          <fieldset>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="form-control"
              required
            />
            <br />
            <br />
            <textarea
              name="message"
              rows="7"
              placeholder="Leave a comment"
              className="form-control"
              required
            ></textarea>
            <br />
            <input
              className="btn btn-success w-100"
              type="submit"
              value="Send Message"
            />
          </fieldset>
        </form>
      </div>
    </div>
  </div>
);

export default Contact;
