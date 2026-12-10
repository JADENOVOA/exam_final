import { useState, useEffect } from "react";

const API_URL = "/api-universidades";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [universidades, setUniversidades] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    // Pequeña espera (debounce) para no consultar en cada letra
    const temporizador = setTimeout(async () => {
      try {
        setCargando(true);
        setError(null);

        const url = `${API_URL}?country=Peru&name=${encodeURIComponent(busqueda)}`;
        const respuesta = await fetch(url, { signal: controller.signal });

        if (!respuesta.ok) {
          throw new Error(`Error del servidor: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        const lista = datos.map((u) => ({
          nombre: u.name,
          pais: u.country,
          dominio: u.domains[0] || "No disponible",
          web: u.web_pages[0] || "",
        }));

        setUniversidades(lista);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("No se pudo obtener la información. Intente nuevamente.");
          setUniversidades([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(temporizador);
      controller.abort();
    };
  }, [busqueda]);
  return (
    <div style={{ maxWidth: 700, margin: "30px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Universidades del Perú</h1>
      <input
        type="text"
        placeholder="Buscar universidad por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ width: "100%", padding: 10, boxSizing: "border-box" }}
      />
      {cargando && <p>Cargando...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!cargando && !error && universidades.length === 0 && (
        <p>No se encontraron resultados.</p>
      )}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {universidades.map((uni) => (
          <li
            key={uni.nombre + uni.web}
            style={{ border: "1px solid #ccc", borderRadius: 6, padding: 12, marginTop: 10 }}
          >
            <h3 style={{ margin: "0 0 6px" }}>{uni.nombre}</h3>
            <p style={{ margin: 0 }}>País: {uni.pais}</p>
            <p style={{ margin: 0 }}>Dominio: {uni.dominio}</p>
            {uni.web && (
              <a href={uni.web} target="_blank" rel="noreferrer">
                {uni.web}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
