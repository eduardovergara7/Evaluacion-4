import { useState, useEffect } from "react";
import { useLocalstorage } from "./hooks/localstorage";
import FormPerros from "./componentes/Formperros";
import ListaPerros from "./componentes/listaperros";
import BarraBusqueda from "./componentes/barraBusqueda";
import Paginizacion from "./componentes/paginizacion";
import { REGISTROS_POR_PAGINA } from "./constants";

function generarId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [perros, setPerros] = useLocalstorage("dogs", []);
  const [perroEditando, setPerroEditando] = useState(null);
  const [terminoBusqueda, setTerminoBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);


  const manejarGuardar = (datosPerro) => {
    if (perroEditando) {
      setPerros((anterior) =>
        anterior.map((perro) => (perro.id === perroEditando.id ? { ...perro, ...datosPerro } : perro))
      );
      setPerroEditando(null);
    } else {
      setPerros((anterior) => [...anterior, { id: generarId(), ...datosPerro }]);
    }
  };

  const manejarEditar = (perro) => {
    setPerroEditando(perro);
  };

  const manejarCancelarEdicion = () => setPerroEditando(null);

  const manejarEliminar = (id) => {
    setPerros((anterior) => anterior.filter((perro) => perro.id !== id));
  };

const termino = terminoBusqueda.trim().toLowerCase();
const perrosFiltrados = perros.filter((perro) => {
  if (!termino) return true;
  return (
    perro.nombre.toLowerCase().includes(termino) ||
    perro.raza.toLowerCase().includes(termino)
  );
});

  useEffect(() => {
    setPaginaActual(1);
  }, [terminoBusqueda]);

  const totalPaginas = Math.max(1, Math.ceil(perrosFiltrados.length / REGISTROS_POR_PAGINA));

const inicio = (paginaActual - 1) * REGISTROS_POR_PAGINA;
const perrosPaginados = perrosFiltrados.slice(inicio, inicio + REGISTROS_POR_PAGINA);

  return (
    <div className="min-vh-100 bg-secondary">
      <nav className="navbar navbar-dark bg-success mb-4 shadow-sm">
        <div className="container">
          <div className="navbar-brand mb-0 h1">
            🐕 Gestión de Adopción de Perros
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <FormPerros
          alGuardar={manejarGuardar}
          perroEditando={perroEditando}
          alCancelarEdicion={manejarCancelarEdicion}
        />

        <div className="card shadow-sm">
          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Perros registrados</h5>
            <div className="badge bg-light text-dark">{perrosFiltrados.length} en total</div>
          </div>
          <div className="card-body">
            <BarraBusqueda terminoBusqueda={terminoBusqueda} alCambiarBusqueda={setTerminoBusqueda} />
            <ListaPerros perros={perrosPaginados} alEditar={manejarEditar} alEliminar={manejarEliminar} />
            <Paginizacion
              totalPaginas={totalPaginas}
              paginaActual={paginaActual}
              alCambiarPagina={setPaginaActual}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
