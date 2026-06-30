import { useState } from "react";
import Reel from "./Reel";
import Resultado from "./Resultado";

function SlotMachine() {
  const SIMBOLOS = ["🍒", "🍋", "⭐", "🍇", "🔔", "💎", "7️⃣"];

  const [reels, setReels] = useState(["🍒", "🍋", "⭐"]);
  const [resultado, setResultado] = useState(null);
  const [girando, setGirando] = useState(false);
  const [jugadas, setJugadas] = useState(0);
  const [victorias, setVictorias] = useState(0);

  function girar() {
    if (girando) return;

    setGirando(true);
    setResultado(null);

    const duraciones = [600, 900, 1200];

    const r1 = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
    const r2 = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
    const r3 = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];

    const intervalos = reels.map((_, i) => {
      return setInterval(() => {
        setReels(prev => {
          const nuevo = [...prev];
          nuevo[i] = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
          return nuevo;
        });
      }, 80);
    });

    setTimeout(() => {
      clearInterval(intervalos[0]);
      setReels(prev => { const n = [...prev]; n[0] = r1; return n; });
    }, duraciones[0]);

    setTimeout(() => {
      clearInterval(intervalos[1]);
      setReels(prev => { const n = [...prev]; n[1] = r2; return n; });
    }, duraciones[1]);

    setTimeout(() => {
      clearInterval(intervalos[2]);
      setReels(prev => { const n = [...prev]; n[2] = r3; return n; });

      setJugadas(prev => prev + 1);

      if (r1 === r2 && r2 === r3) {
        setResultado("GANASTE");
        setVictorias(prev => prev + 1);
      } else {
        setResultado("PERDISTE");
      }

      setGirando(false);
    }, duraciones[2]);
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "24px",
      padding: "2.5rem 2rem",
      background: "linear-gradient(160deg, #0f0c29, #302b63, #24243e)",
      borderRadius: "24px",
      border: "2px solid #ffd70055",
      boxShadow: "0 0 60px #ffd70022, 0 0 120px #7b2ff722",
      minWidth: "360px",
      position: "relative",
      overflow: "hidden",
    }}>

      <h1 style={{
        color: "#ffd700",
        fontSize: "2.2rem",
        letterSpacing: "6px",
        textShadow: "0 0 20px #ffd700, 0 0 40px #ffd70066",
        margin: 0,
        fontFamily: "Georgia, serif",
        textTransform: "uppercase",
      }}>
        🎰 Casino
      </h1>

      <div style={{
        display: "flex",
        gap: "16px",
        padding: "20px",
        background: "#00000055",
        borderRadius: "16px",
        border: "1px solid #ffd70033",
      }}>
        <Reel simbolo={reels[0]} girando={girando} />
        <Reel simbolo={reels[1]} girando={girando} />
        <Reel simbolo={reels[2]} girando={girando} />
      </div>

      <Resultado resultado={resultado} />

      <button
        onClick={girar}
        disabled={girando}
        style={{
          padding: "14px 48px",
          fontSize: "1.1rem",
          fontWeight: "bold",
          letterSpacing: "3px",
          background: girando
            ? "#555"
            : "linear-gradient(135deg, #ffd700, #ff8c00)",
          color: girando ? "#aaa" : "#1a1a1a",
          border: "none",
          borderRadius: "50px",
          cursor: girando ? "not-allowed" : "pointer",
          boxShadow: girando ? "none" : "0 0 20px #ffd70088",
          transition: "all 0.3s",
          textTransform: "uppercase",
        }}
      >
        {girando ? "Girando..." : "⟳ Girar"}
      </button>

      <div style={{
        display: "flex",
        gap: "32px",
        fontSize: "0.85rem",
        color: "#aaa",
        letterSpacing: "2px",
      }}>
        <span>JUGADAS: <strong style={{ color: "#fff" }}>{jugadas}</strong></span>
        <span>VICTORIAS: <strong style={{ color: "#ffd700" }}>{victorias}</strong></span>
      </div>
    </div>
  );
}

export default SlotMachine;