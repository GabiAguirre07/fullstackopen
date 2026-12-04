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
