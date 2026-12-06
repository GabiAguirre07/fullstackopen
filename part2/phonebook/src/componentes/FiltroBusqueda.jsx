/**
 * Campo controlado para filtrar la lista por nombre. El estado del filtro
 * vive en App porque también lo necesita la lista.
 * @param {{ filtro: string, onCambioFiltro: (event) => void }} props
 */
const FiltroBusqueda = ({ filtro, onCambioFiltro }) => (
  <label>
    Filtrar búsqueda por nombre:
    <input value={filtro} onChange={onCambioFiltro} />
  </label>
);

export default FiltroBusqueda;
