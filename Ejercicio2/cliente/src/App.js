import { useState } from 'react'
import './App.css';

function App() {
  const [documentoCliente, setDocumentoCliente] = useState("")
  const [nombreCliente, setNombreCliente] = useState("")
  const [apellidoCliente, setApellidoCliente] = useState("")
  const [telefonoCliente, setTelefonoCliente] = useState("")
  const [correoCliente, setCorreoCliente] = useState("")

  const mostrarDatos = () => {
    console.log("Documento: " + documentoCliente)
    console.log("Nombre: " + nombreCliente)
    console.log("Apellido: " + apellidoCliente)
    console.log("Teléfono: " + telefonoCliente)
    console.log("Correo: " + correoCliente)
  }

  return (
    <div className="App">
      <div className="datos">
        <label htmlFor="documentoCliente">
          Documento:
          <input type="text" id="documentoCliente" name="documentoCliente" value={documentoCliente} onChange={e => setDocumentoCliente(e.target.value)} />
        </label>

        <label htmlFor="nombreCliente">
          Nombre:
          <input type="text" id="nombreCliente" name="nombreCliente" value={nombreCliente} onChange={e => setNombreCliente(e.target.value)} />
        </label>

        <label htmlFor="apellidoCliente">
          Apellido:
          <input type="text" id="apellidoCliente" name="apellidoCliente" value={apellidoCliente} onChange={e => setApellidoCliente(e.target.value)} />
        </label>

        <label htmlFor="telefonoCliente">
          Telefono:
          <input type="text" id="telefonoCliente" name="telefonoCliente" value={telefonoCliente} onChange={e => setTelefonoCliente(e.target.value)} />
        </label>

        <label htmlFor="correoCliente">
          Correo:
          <input type="text" id="correoCliente" name="correoCliente" value={correoCliente} onChange={e => setCorreoCliente(e.target.value)} />
        </label>
        <button type="submit" id="btnRegistrarCliente" name="btnRegistrarCliente" onClick={mostrarDatos}>Registrar Cliente</button>
      </div>
    </div>
  );
}

export default App;
