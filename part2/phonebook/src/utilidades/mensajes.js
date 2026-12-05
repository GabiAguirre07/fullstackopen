export const MENSAJE_SIN_CONEXION =
  "Sin conexión compruebe el estado del servidor";

export const MENSAJE_404_NO_ENCONTRADO =
  "La persona ingresada no se encuentra registrada en el sistema";

export const MENSAJE_ERROR_DESCONOCIDO =
  "Error desconocido contacte al administrador o reinicie el sistema";

export const mensajeConfirmarReemplazo = (nombre) =>
  `${nombre} ya fue agregado a la agenda telefónica, ¿desea reemplazar el número de teléfono antiguo por el nuevo?`;

export const mensajeConfirmarEliminacion = (nombre) =>
  `¿Está seguro que desea eliminar a ${nombre} de la agenda?`;

export const mensajeNumeroRepetido = (numero) =>
  `${numero} ya fue agregado a la agenda telefónica`;

export const mensajeExitoAlta = (nombre) =>
  `${nombre} ha sido agregado/a con éxito!`;

export const mensajeExitoActualizacion = (numero) =>
  `El número ${numero} ha sido actualizado con éxito!`;

export const mensajeExitoEliminacion = (nombre) =>
  `${nombre} ha sido eliminado/a con éxito!`;

export const mensajeErrorAlta = (nombre) => `Error al agregar a ${nombre}`;

export const mensajeErrorActualizacion = (nombre) =>
  `Error al actualizar el número de ${nombre}`;

export const mensajeErrorEliminacion = (nombre) =>
  `Error al eliminar a ${nombre}`;

export const mensajeErrorCompleto = (operacion, causa) =>
  `${operacion}. ${causa}`;
