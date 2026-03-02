import { useState } from "react";
import "./App.css";

function App() {
  const [modalAberto, setModalAberto] = useState(null);

  return (
    <div className="container">
      <h1>🎉 Você Está Convidado! 🎉</h1>
      <h2>Aniversário do Rosana</h2>

      <div className="card">
        <p><strong>📅 Data:</strong> 21 de julho</p>
        <p><strong>⏰ Horário:</strong> 19:00</p>
        <p><strong>📍 Endereço:</strong> R. Baldicero Filomeno, 16603 - Caeira</p>

        <a
          className="button"
          href="https://www.google.com/maps/place/Rod.+Baldicero+Filomeno,+16603+-+Ribeir%C3%A3o+da+Ilha,+Florian%C3%B3polis+-+SC,+88064-754/@-27.7884458,-48.564059,18z/data=!4m9!1m2!2m1!1sRod.+Baldicero+Filomeno+-16603+-+Ribeir%C3%A3o+da+Ilha!3m5!1s0x95272f5e2f0cb80b:0xf1100e0cc78c31f5!8m2!3d-27.788408!4d-48.5617963!16s%2Fg%2F11v12_3xg_?entry=ttu&g_ep=EgoyMDI2MDIyNS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener naoreferrer"
        >
          📍 Ver no Google Maps
        </a>

        <button
          className="button secondary"
          onClick={() => setModalAberto("presente")}
        >
          🎁 Sugestão de Presente
        </button>

        <button
          className="button secondary"
          onClick={() => setModalAberto("roupa")}
        >
          👕 Sugestão de Roupas
        </button>
      </div>

      {/* Modal Presente */}
      {modalAberto === "presente" && (
        <div className="modalOverlay">
          <div className="modal">
            <h3>🎁 Sugestão de Presente</h3>
            <p>Pix: 000.000.000-00</p>
            <p>Ou presente à sua escolha 😊</p>

            <button
              className="button close"
              onClick={() => setModalAberto(null)}
            >
              ❌ Fechar
            </button>
          </div>
        </div>
      )}

      {/* Modal Roupa */}
      {modalAberto === "roupa" && (
        <div className="modalOverlay">
          <div className="modal">
            <h3>👕 Sugestão de Roupas</h3>
            <p>Traje: Esporte Fino</p>
            <p>Cores sugeridas: Branco ou Azul</p>

            <button
              className="button close"
              onClick={() => setModalAberto(null)}
            >
              ❌ Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;