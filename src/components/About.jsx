export default function About() {
  return (
    <section id="about"
      style={{
        padding: "80px 20px",
        background: "#ffffff",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "#1E4E8C",
          fontSize: "40px",
          marginBottom: "30px",
        }}
      >
        About Us
      </h2>

      <p
        style={{
          maxWidth: "900px",
          margin: "auto",
          lineHeight: "1.8",
          fontSize: "20px",
        }}
      >
        BPR Structcon Infra Private Limited specializes in
        infrastructure, construction and engineering projects.
        We deliver high-quality residential, commercial and
        industrial developments with safety, innovation and
        customer satisfaction as our top priorities.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginTop: "50px",
        }}
      >
        <div style={card}>Quality</div>
        <div style={card}>Safety</div>
        <div style={card}>Innovation</div>
        <div style={card}>Integrity</div>
        <div style={card}>Sustainability</div>
      </div>
    </section>
  );
}

const card = {
  background: "#1E4E8C",
  color: "white",
  padding: "20px 30px",
  borderRadius: "10px",
  fontSize: "20px",
};