export default function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 50px",
        background: "#1E4E8C",
        color: "white",
      }}
    >
      <h2>BPR Structcon</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        <p>Home</p>
        <p>About</p>
        <p>Services</p>
        <p>Projects</p>
        <p>Contact</p>
      </div>
    </header>
  );
}