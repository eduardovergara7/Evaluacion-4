export default function Paginizacion({ totalPaginas, paginaActual, alCambiarPagina }) {
  if (totalPaginas <= 1) return null;

  const paginas = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginación de registros">
      <ul className="pagination justify-content-center">
        <li className={`page-item ${paginaActual === 1 ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => alCambiarPagina(paginaActual - 1)}>
            Anterior
          </button>
        </li>

        {paginas.map((pagina) => (
          <li key={pagina} className={`page-item ${paginaActual === pagina ? "active" : ""}`}>
            <button className="page-link" onClick={() => alCambiarPagina(pagina)}>
              {pagina}
            </button>
          </li>
        ))}

        <li className={`page-item ${paginaActual === totalPaginas ? "disabled" : ""}`}>
          <button className="page-link" onClick={() => alCambiarPagina(paginaActual + 1)}>
            Siguiente
          </button>
        </li>
      </ul>
    </nav>
  );
}
