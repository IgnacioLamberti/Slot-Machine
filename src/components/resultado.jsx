function Resultado({ resultado }) {
  if (resultado === null) {
    return (
      <p style={{ color: "#aaa", fontSize: "1rem", letterSpacing: "2px" }}>
        — PRESIONÁ GIRAR —
      </p>
    );
  }

  return (
    <p style={{
      fontSize: "1.8rem",
      fontWeight: "bold",
      color: resultado === "GANASTE" ? "#ffd700" : "#ff4444",
      textShadow: resultado === "GANASTE"
        ? "0 0 20px #ffd700, 0 0 40px #ffd70088"
        : "0 0 20px #ff4444",
      letterSpacing: "3px",
      animation: "fadeIn 0.4s ease",
    }}>
      {resultado === "GANASTE" ? "🏆 ¡GANASTE!" : "💀 PERDISTE"}
    </p>
  );
}

export default Resultado;