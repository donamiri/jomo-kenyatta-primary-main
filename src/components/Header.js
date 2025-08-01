import React from "react";

const Header = () => (
  <header
    style={{
      // 80% opacity (cc in hex)
      color: "white",
      padding: "20px",
      textAlign: "center",
      backgroundImage: "url('/jomo1.jpeg')", // Correct path to image in public folder
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundBlendMode: "overlay", // blend image with backgroundColor
    }}
  >
    <h1>Jomo Kenyatta Primary School</h1>
    <p>“Education for a Brighter Tomorrow”</p>
  </header>
);

export default Header;
