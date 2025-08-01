import React from "react";

const About = () => (
  <div
    style={{
      backgroundColor: "#008000",
      color: "black",
      padding: "40px 20px",
      minHeight: "100vh",
    }}
  >
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h2
        style={{
          color: "#fff",
          display: "inline-block",
          padding: "5px 10px",
          borderRadius: "4px",
          textDecoration: "underline",
          fontWeight: "bold", // 🔽 Added bold
        }}
      >
        About Us
      </h2>

      <section>
        <h3 style={{ color: "#fef08a" }}>Our History</h3>
        <p>
          Jomo Kenyatta Primary School was founded to provide quality
          education...
        </p>
      </section>

      <section>
        <h3 style={{ color: "#fef08a" }}>Mission</h3>
        <p>To provide a holistic, inclusive, and high-quality education...</p>
      </section>

      <section>
        <h3 style={{ color: "#fef08a" }}>Vision</h3>
        <p>
          To be a leading public primary school recognized for academic
          excellence...
        </p>
      </section>

      <section>
        <h3 style={{ color: "#fef08a" }}>Motto</h3>
        <p>
          <em>“Nurturing My Competency”</em>
        </p>
      </section>

      <section>
        <h3 style={{ color: "#fef08a" }}>Headteacher's Message</h3>
        <p>Welcome to Jomo Kenyatta Primary School. As the Headteacher...</p>
      </section>
    </div>
  </div>
);

export default About;
