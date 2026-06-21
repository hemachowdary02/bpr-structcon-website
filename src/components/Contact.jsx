export default function Contact() {
  return (
    <section id="contact"
      style={{
        padding: "80px 20px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "40px",
          color: "#1E4E8C",
        }}
      >
        Contact Us
      </h2>

      <p>Email: info@bprstructcon.com</p>

      <p>Phone: +91 XXXXX XXXXX</p>

      <p>Address: Add company address here</p>

      <button
        style={{
          marginTop: "20px",
          background: "#1E4E8C",
          color: "white",
          border: "none",
          padding: "15px 30px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Send Inquiry
      </button>
    </section>
  );
}