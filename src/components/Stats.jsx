export default function Stats() {
  return (
    <section
      style={{
        background: "#f5f8fc",
        padding: "60px 20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#1E4E8C",
          fontSize: "40px",
          marginBottom: "50px",
        }}
      >
        Company Highlights
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        <div style={box}>
          <h1>15+</h1>
          <p>Years Experience</p>
        </div>

        <div style={box}>
          <h1>120+</h1>
          <p>Projects Completed</p>
        </div>

        <div style={box}>
          <h1>50+</h1>
          <p>Engineers</p>
        </div>

        <div style={box}>
          <h1>98%</h1>
          <p>Client Satisfaction</p>
        </div>
      </div>
    </section>
  );
}

const box = {
  width: "220px",
  background: "#ffffff",
  padding: "30px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow:"0 8px 20px rgba(0,0,0,0.08)",
};