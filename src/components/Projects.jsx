export default function Projects() {
  const projects = [
    "Residential Apartments",
    "Commercial Buildings",
    "Road Infrastructure",
    "Industrial Projects",
  ];

  return (
    <section id="projects"
      style={{
        padding: "80px 20px",
        background: "#f5f8fc",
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
        Featured Projects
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
        {projects.map((project) => (
          <div
            key={project}
            style={{
              background: "#ffffff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow:"0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#1E4E8C" }}>{project}</h3>

            <p>
              High quality infrastructure and engineering
              projects delivered with excellence.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}