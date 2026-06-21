export default function Services() {
  const services = [
    "Building Construction",
    "Road Construction",
    "Infrastructure Development",
    "Structural Engineering",
    "Commercial Projects",
    "Residential Projects",
  ];

  return (
    <section id="services"
      style={{
        padding: "80px 20px",
        background: "#ffffff",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          color: "#1E4E8C",
          marginBottom: "50px",
        }}
      >
        Our Services
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {services.map((service) => (
          <div
            key={service}
            style={{
              background: "#f5f8fc",
              padding: "30px",
              borderRadius: "15px",
              boxShadow:"0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#1E4E8C" }}>{service}</h3>

            <p style={{ lineHeight: "1.7" }}>
              Premium infrastructure and engineering solutions
              delivered with quality and safety.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}