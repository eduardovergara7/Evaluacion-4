export default function BarraBusqueda({ terminoBusqueda, alCambiarBusqueda }) {
  return (
    <div className="mb-3">
      <label htmlFor="busqueda" className="form-label">Buscar por nombre o raza</label>
      <input
        type="text"
        id="busqueda"
        className="form-control"
        placeholder="Ej: Firulais o Labrador..."
        value={terminoBusqueda}
        onChange={(evento) => alCambiarBusqueda(evento.target.value)}
      />
    </div>
  );
}
