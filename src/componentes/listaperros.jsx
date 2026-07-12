const BADGE_SALUD = {
  Sano: "bg-success",
  "En tratamiento": "bg-warning text-dark",
  Vacunado: "bg-info text-dark",
};

const BADGE_ADOPCION = {
  Disponible: "bg-success",
  Reservado: "bg-warning text-dark",
  Adoptado: "bg-secondary",
};

export default function ListaPerros({ perros, alEditar, alEliminar }) {
  if (perros.length === 0) {
    return (
      <div className="alert alert-info text-center" role="alert">
        No se encontraron perros registrados.
      </div>
    );
  }

  const manejarEliminar = (perro) => {
    const confirmado = window.confirm(
      `¿Está seguro de eliminar el registro de "${perro.nombre}"?`
    );
    if (confirmado) alEliminar(perro.id);
  };

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Raza</th>
            <th>Edad</th>
            <th>Peso (kg)</th>
            <th>Estado de salud</th>
            <th>Estado de adopción</th>
            <th className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {perros.map((perro) => (
            <tr key={perro.id}>
              <td>{perro.nombre}</td>
              <td>{perro.raza}</td>
              <td>{perro.edad}</td>
              <td>{perro.peso}</td>
              <td>
                <span className={`badge ${BADGE_SALUD[perro.estadoSalud] || "bg-secondary"}`}>
                  {perro.estadoSalud}
                </span>
                {perro.estadoSalud === "En tratamiento" && (
                  <div className="text-warning small mt-1">
                    ⚠️ Requiere cuidados especiales
                  </div>
                )}
              </td>
              <td>
                <span className={`badge ${BADGE_ADOPCION[perro.estadoAdopcion] || "bg-secondary"}`}>
                  {perro.estadoAdopcion}
                </span>
              </td>
              <td className="text-center">
                <div className="btn-group btn-group-sm">
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => alEditar(perro)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-outline-danger"
                    onClick={() => manejarEliminar(perro)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
