import React from "react";

const Home = () => (
  <div
    style={{
      minHeight: "100vh",
      padding: "60px 20px 40px",
      backgroundColor: "#044602cc",
      backgroundImage: "url('/jomo2.jpeg')", // Ensure this image is placed in /public or src with correct path
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundBlendMode: "overlay",
      color: "white",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
      Welcome to Jomo Kenyatta Primary School
    </h2>
    <p style={{ fontSize: "1.2rem", maxWidth: "700px", marginBottom: "30px" }}>
      We nurture academic excellence and character in every pupil. Explore our
      website to learn more about our school, mission, and community.
    </p>

    <div
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        padding: "20px",
        borderRadius: "12px",
        maxWidth: "800px",
        lineHeight: "1.8",
        fontSize: "1.1rem",
      }}
    >
      <h3 style={{ fontSize: "1.6rem", marginBottom: "10px" }}>
        School Details
      </h3>
      <p><strong>Type:</strong> Public – Primary School</p>
      <p><strong>Location:</strong> Juja, near Kalimoni Town, Juja Constituency, Kiambu County, Kenya</p>
      <p><strong>Postal Address:</strong> P.O. Box 60 – 01001 Kalimoni, Kenya</p>
      <p><strong>Telephone:</strong> Not Available</p>
      <p><strong>Email:</strong> Not Available</p>
      <p><strong>Website:</strong> Currently under development</p>
      <p><strong>KCPE Results:</strong> Jomo Kenyatta Primary School has consistently posted commendable KCPE results, reflecting the high academic standards upheld by its dedicated staff and learners.</p>
    </div>
  </div>
);

export default Home;
