const FiltroBusqueda = ({ filtro, onCambioFiltro }) => (
  <label>
    Filtrar búsqueda por nombre:
    <input value={filtro} onChange={onCambioFiltro} />
  </label>
);

export default FiltroBusqueda;
