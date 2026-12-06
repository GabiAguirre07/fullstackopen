/**
 * Mensaje temporal de éxito o error. Si no hay notificación no renderiza
 * nada; recién después del guard clause lee tipo y mensaje.
 * Clases CSS: base "notificacion" + variante "exito" o "error".
 * @param {{ notificacion: { tipo: "exito" | "error", mensaje: string } | null }} props
 */
const Notificacion = ({ notificacion }) => {
  if (notificacion === null) {
    return null;
  }

  const { tipo, mensaje } = notificacion;

  return (
    <div className={`notificacion ${tipo === "exito" ? "exito" : "error"}`}>
      {mensaje}
    </div>
  );
};

export default Notificacion;
