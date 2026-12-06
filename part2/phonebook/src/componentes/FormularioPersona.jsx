/** Mensajes de validación: solo los usa este componente. */
const MENSAJE_ERROR_FORMATO_NOMBRE =
  "El nombre debe contener al menos 3 letras, se permiten espacios";
const MENSAJE_ERROR_FORMATO_NUMERO =
  "El número debe tener 13 dígitos con código de país 54, ej.: +54-9-4345-32-3521";

/**
 * Formulario para agregar o actualizar una persona. Es presentacional:
 * App calcula la validación y le pasa booleanos ya resueltos.
 * @param {object} props
 * @param {(event) => void} props.onAgregarPersona Se conecta al onSubmit del form.
 * @param {(event) => void} props.onCambioNombre
 * @param {(event) => void} props.onCambioNumero
 * @param {string} props.nuevoNombre Valor del input controlado.
 * @param {string} props.nuevoNumero Valor del input controlado.
 * @param {boolean} props.mostrarErrorNombre
 * @param {boolean} props.mostrarErrorNumero
 * @param {boolean} props.formularioInvalido Deshabilita el botón.
 */
const FormularioPersona = ({
  onAgregarPersona,
  onCambioNombre,
  onCambioNumero,
  nuevoNombre,
  nuevoNumero,
  mostrarErrorNombre,
  mostrarErrorNumero,
  formularioInvalido,
}) => (
  <form onSubmit={onAgregarPersona}>
    <h2>Agrega una nueva persona</h2>
    <div>
      <label>
        Nombre:
        <input value={nuevoNombre} onChange={onCambioNombre} />
      </label>
      {mostrarErrorNombre && <p>{MENSAJE_ERROR_FORMATO_NOMBRE}</p>}
    </div>

    <div>
      <label>
        Número:
        <input value={nuevoNumero} onChange={onCambioNumero} />
      </label>
      {mostrarErrorNumero && <p>{MENSAJE_ERROR_FORMATO_NUMERO}</p>}
    </div>

    <div>
      <button type="submit" disabled={formularioInvalido}>
        Añadir
      </button>
    </div>
  </form>
);

export default FormularioPersona;
