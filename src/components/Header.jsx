export default function Header() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    cursor: "pointer",
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 50px",
        background: "#1E4E8C",
        color: "white",
        position: "sticky",
        top: "0",
        zIndex: "1000",
      }}
    >
      <h2>BPR Structcon</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        <a href="#home" style={linkStyle}>
          Home
        </a>

        <a href="#about" style={linkStyle}>
          About
        </a>

        <a href="#services" style={linkStyle}>
          Services
        </a>

        <a href="#projects" style={linkStyle}>
          Projects
        </a>

        <a href="#contact" style={linkStyle}>
          Contact
        </a>
      </div>
    </header>
  );
}