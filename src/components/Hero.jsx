import logo from "../assets/logo.jpeg";

export default function Hero() {
  return (
    <section id="home"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",

        background:
          "linear-gradient(135deg,#ffffff,#eef5fb,#dfeeff)",

        padding: "50px 20px",
      }}
    >
      <img
        src={logo}
        alt="logo"
        style={{
          width: "220px",
          marginBottom: "30px",
        }}
      />

      <h1
        style={{
          fontSize: "48px",
          color: "#1E4E8C",
          marginBottom: "20px",
        }}
      >
        Building Dreams,
        <br />
        Holding Trust
      </h1>

      <p
        style={{
          maxWidth: "800px",
          fontSize: "20px",
          lineHeight: "1.8",
        }}
      >
        BPR Structcon Infra Private Limited delivers premium infrastructure,
        construction and engineering solutions for residential, commercial and
        industrial projects.
      </p>
    </section>
  );
}