import React from "react";

const Footer = () => (
  <footer
    style={{
      backgroundColor: "#004c08ff",
      color: "white",
      textAlign: "center",
      padding: "20px",
      marginTop: "40px",
    }}
  >
    {/* Embedded Google Map */}
    <div
      style={{
        maxWidth: "100%",
        margin: "0 auto 20px",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
      }}
    >
      <iframe
        title="School Location"
        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3490.4551955501493!2d37.00729245985044!3d-1.093542748891338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sjomo%20kenyatta%20primary%20school%20juja!5e1!3m2!1sen!2ske!4v1753869336994!5m2!1sen!2ske"
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>

    <div>
      &copy; {new Date().getFullYear()} Jomo Kenyatta Primary School. All rights reserved.
    </div>
  </footer>
);

export default Footer;
