function Reel({ simbolo, girando }) {
  return (
    <div style={{
      width: "110px",
      height: "110px",
      fontSize: "3.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "16px",
      background: "linear-gradient(145deg, #1a1a2e, #16213e)",
      border: "2px solid #ffd700",
      boxShadow: "0 0 18px #ffd70066, inset 0 0 12px #00000088",
      animation: girando ? "spin 0.1s steps(1) infinite" : "none",
      transition: "box-shadow 0.3s",
    }}>
      {simbolo}
    </div>
  );
}

export default Reel;