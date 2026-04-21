import { useGames } from "../hooks/useGames.js";
import { GameCard } from "../components/GameCard.jsx";

const PLATFORMS = ["Pop", "Rock Indie", "Electrónica"];

// Página principal: catálogo de eventos musicales.
// Inspírate en app.js (versión vanilla).

export function HomePage() {
  const { gamesByPlatform, loading, error } = useGames();

  if (loading) {
    return (
      <section className="status">
        <h2>⏳ Cargando shows...</h2>
        <p>Estamos preparando la cartelera musical 🎵</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="status">
        <h2>❌ Error al cargar eventos</h2>
        <p>{error.message}</p>
      </section>
    );
  }

  if (!gamesByPlatform || typeof gamesByPlatform !== "object") {
    return (
      <section className="status">
        <h2>⭕ Sin datos</h2>
        <p>No se recibieron eventos desde la API.</p>
      </section>
    );
  }

  return (
    <section>
      <h1>Cartelera de Conciertos</h1>
      <p>
        Reimplementación en React de la aplicación EventShow. Los datos provienen de
        la API Express.
      </p>

      {/* TODO:
          - Revisa cómo se generan en js/app.js.
          - Aquí debes replicar esa idea usando JSX y un componente especializado.
      */}
      <div className="grid-platforms">
        
      </div>
    </section>
  );
}
