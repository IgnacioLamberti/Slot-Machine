import SlotMachine from "./components/SlotMachine";

function App() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Segoe UI', sans-serif",
      background: `
        radial-gradient(ellipse at 20% 50%, #1a0033 0%, transparent 50%),
        radial-gradient(ellipse at 80% 50%, #001a33 0%, transparent 50%),
        radial-gradient(ellipse at 50% 100%, #0d0d0d 0%, transparent 60%),
        linear-gradient(180deg, #0a0010 0%, #050008 50%, #000005 100%)
      `,
    }}>

      {/* ── CAPA 1: patrón de fieltro tipo mesa de casino ── */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          repeating-linear-gradient(
            45deg,
            transparent,
            transparent 40px,
            rgba(0, 80, 0, 0.03) 40px,
            rgba(0, 80, 0, 0.03) 80px
          ),
          repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            rgba(0, 60, 0, 0.03) 40px,
            rgba(0, 60, 0, 0.03) 80px
          )
        `,
        zIndex: 0,
      }} />

      {/* ── CAPA 2: luz giratoria grande (arriba izquierda) ── */}
      <div style={{
        position: "absolute",
        top: "-300px",
        left: "-300px",
        width: "700px",
        height: "700px",
        borderRadius: "50%",
        background: "conic-gradient(from 0deg, transparent 0deg, rgba(255, 100, 0, 0.06) 30deg, transparent 60deg)",
        animation: "rotar 8s linear infinite",
        zIndex: 0,
      }} />

      {/* ── CAPA 3: luz giratoria grande (abajo derecha) ── */}
      <div style={{
        position: "absolute",
        bottom: "-300px",
        right: "-300px",
        width: "700px",
        height: "700px",
        borderRadius: "50%",
        background: "conic-gradient(from 180deg, transparent 0deg, rgba(120, 0, 255, 0.07) 30deg, transparent 60deg)",
        animation: "rotar 12s linear infinite reverse",
        zIndex: 0,
      }} />

      {/* ── CAPA 4: neón rojo izquierda ── */}
      <div style={{
        position: "absolute",
        left: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: "3px",
        height: "60vh",
        background: "linear-gradient(180deg, transparent, #ff0040, transparent)",
        boxShadow: "0 0 30px 10px #ff004088",
        animation: "pulso 3s ease-in-out infinite",
        zIndex: 0,
      }} />

      {/* ── CAPA 5: neón azul derecha ── */}
      <div style={{
        position: "absolute",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        width: "3px",
        height: "60vh",
        background: "linear-gradient(180deg, transparent, #0088ff, transparent)",
        boxShadow: "0 0 30px 10px #0088ff88",
        animation: "pulso 3s ease-in-out infinite 1.5s",
        zIndex: 0,
      }} />

      {/* ── CAPA 6: luces de techo (puntitos dorados arriba) ── */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          top: `${8 + (i % 3) * 6}%`,
          left: `${5 + i * 8}%`,
          width: "4px",
          height: "4px",
          borderRadius: "50%",
          background: i % 3 === 0 ? "#ffd700" : i % 3 === 1 ? "#ff4444" : "#44aaff",
          boxShadow: i % 3 === 0
            ? "0 0 10px 4px #ffd70099"
            : i % 3 === 1
            ? "0 0 10px 4px #ff444499"
            : "0 0 10px 4px #44aaff99",
          animation: `parpadeo ${1.5 + (i * 0.3)}s ease-in-out infinite`,
          zIndex: 0,
        }} />
      ))}

      {/* ── CAPA 7: neón dorado arriba (marquesina) ── */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "10%",
        right: "10%",
        height: "2px",
        background: "linear-gradient(90deg, transparent, #ffd700, #ff8c00, #ffd700, transparent)",
        boxShadow: "0 0 20px 6px #ffd70066",
        animation: "pulso 2s ease-in-out infinite",
        zIndex: 0,
      }} />

      {/* ── CAPA 8: neón dorado abajo ── */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "10%",
        right: "10%",
        height: "2px",
        background: "linear-gradient(90deg, transparent, #ffd700, #ff8c00, #ffd700, transparent)",
        boxShadow: "0 0 20px 6px #ffd70066",
        animation: "pulso 2s ease-in-out infinite 1s",
        zIndex: 0,
      }} />

      {/* ── CAPA 9: texto ambiental decorativo ── */}
      <div style={{
        position: "absolute",
        top: "12%",
        left: "50%",
        transform: "translateX(-50%)",
        color: "rgba(255, 215, 0, 0.08)",
        fontSize: "8rem",
        fontWeight: "bold",
        fontFamily: "Georgia, serif",
        letterSpacing: "20px",
        userSelect: "none",
        whiteSpace: "nowrap",
        zIndex: 0,
      }}>
        CASINO
      </div>

      {/* ── CONTENIDO PRINCIPAL: la slot machine ── */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <SlotMachine />
      </div>

    </div>
  );
}

export default App;