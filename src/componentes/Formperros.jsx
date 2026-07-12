import { useState, useEffect } from "react";
import { ESTADOS_SALUD, ESTADOS_ADOPCION, FORM_INICIAL } from "../constants";

export default function FormPerros({ alGuardar, perroEditando, alCancelarEdicion }) {
  const [formulario, setFormulario] = useState(FORM_INICIAL);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (perroEditando) {
      setFormulario({
        nombre: perroEditando.nombre,
        raza: perroEditando.raza,
        edad: perroEditando.edad,
        peso: perroEditando.peso,
        estadoSalud: perroEditando.estadoSalud,
        estadoAdopcion: perroEditando.estadoAdopcion,
      });
      setErrores({});
    }
  }, [perroEditando]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setFormulario((anterior) => ({ ...anterior, [name]: value }));
  };

  const validar = () => {
    const nuevosErrores = {};

    if (!formulario.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!formulario.raza.trim()) nuevosErrores.raza = "La raza es obligatoria.";

    if (formulario.edad === "" || formulario.edad === null) {
      nuevosErrores.edad = "La edad es obligatoria.";
    } else if (Number(formulario.edad) <= 0) {
      nuevosErrores.edad = "La edad debe ser mayor que 0.";
    }

    if (formulario.peso === "" || formulario.peso === null) {
      nuevosErrores.peso = "El peso es obligatorio.";
    } else if (Number(formulario.peso) <= 0) {
      nuevosErrores.peso = "El peso debe ser mayor que 0.";
    }

    if (!formulario.estadoSalud) nuevosErrores.estadoSalud = "El estado de salud es obligatorio.";
    if (!formulario.estadoAdopcion) nuevosErrores.estadoAdopcion = "El estado de adopción es obligatorio.";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();
    if (!validar()) return;

    alGuardar({
      ...formulario,
      edad: Number(formulario.edad),
      peso: Number(formulario.peso),
    });

    setFormulario(FORM_INICIAL);
    setErrores({});
  };

  const manejarCancelar = () => {
    setFormulario(FORM_INICIAL);
    setErrores({});
    alCancelarEdicion();
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">
          {perroEditando ? "Editar perro" : "Registrar nuevo perro"}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={manejarEnvio} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="nombre" className="form-label">Nombre del perro</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
                value={formulario.nombre}
                onChange={manejarCambio}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="raza" className="form-label">Raza</label>
              <input
                type="text"
                id="raza"
                name="raza"
                className={`form-control ${errores.raza ? "is-invalid" : ""}`}
                value={formulario.raza}
                onChange={manejarCambio}
              />
              {errores.raza && <div className="invalid-feedback">{errores.raza}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="edad" className="form-label">Edad (años)</label>
              <input
                type="number"
                id="edad"
                name="edad"
                className={`form-control ${errores.edad ? "is-invalid" : ""}`}
                value={formulario.edad}
                onChange={manejarCambio}
                min="0"
                step="1"
              />
              {errores.edad && <div className="invalid-feedback">{errores.edad}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="peso" className="form-label">Peso (kg)</label>
              <input
                type="number"
                id="peso"
                name="peso"
                className={`form-control ${errores.peso ? "is-invalid" : ""}`}
                value={formulario.peso}
                onChange={manejarCambio}
                min="0"
                step="0.1"
              />
              {errores.peso && <div className="invalid-feedback">{errores.peso}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="estadoSalud" className="form-label">Estado de salud</label>
              <select
                id="estadoSalud"
                name="estadoSalud"
                className={`form-select ${errores.estadoSalud ? "is-invalid" : ""}`}
                value={formulario.estadoSalud}
                onChange={manejarCambio}
              >
                <option value="">Seleccione...</option>
                {ESTADOS_SALUD.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
              {errores.estadoSalud && <div className="invalid-feedback">{errores.estadoSalud}</div>}
            </div>

            <div className="col-md-3">
              <label htmlFor="estadoAdopcion" className="form-label">Estado de adopción</label>
              <select
                id="estadoAdopcion"
                name="estadoAdopcion"
                className={`form-select ${errores.estadoAdopcion ? "is-invalid" : ""}`}
                value={formulario.estadoAdopcion}
                onChange={manejarCambio}
              >
                <option value="">Seleccione...</option>
                {ESTADOS_ADOPCION.map((estado) => (
                  <option key={estado} value={estado}>{estado}</option>
                ))}
              </select>
              {errores.estadoAdopcion && <div className="invalid-feedback">{errores.estadoAdopcion}</div>}
            </div>
          </div>

          {formulario.estadoSalud === "En tratamiento" && (
            <div className="alert alert-warning d-flex align-items-center mt-3 mb-0" role="alert">
              <div className="me-2">⚠️</div>
              <div>Este animal requiere cuidados especiales.</div>
            </div>
          )}

          <div className="mt-4 d-flex gap-2">
            <button type="submit" className="btn btn-success">
              {perroEditando ? "Guardar cambios" : "Agregar perro"}
            </button>
            {perroEditando && (
              <button type="button" className="btn btn-outline-secondary" onClick={manejarCancelar}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
