const MENSAJE_ERROR_FORMATO_NOMBRE =
  "El nombre debe contener al menos 3 letras, se permiten espacios";
const MENSAJE_ERROR_FORMATO_NUMERO =
  "El número debe contener 10 dígitos, código de área sin 0 ni 15";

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
