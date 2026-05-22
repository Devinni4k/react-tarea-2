import { useState } from "react";  //importa el hook useState
import DogBreedSearch from "./components/DogBreedSearch";

function App() { //crea un componente llamado App

  // creamos un estado llamado color
  // y su funcion para cambiarlo: setColor
  const [color, setColor] = useState("gray"); //el valor inicial es gray pero setColor lo cambiara

  return ( //esto es lo que quiero mostrar en pantalla

    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "Center",
    }}
    >

      {/* Titulo Principal */}

      <h1>Primera actividad React</h1>

      {/*div es la Caja que cambiara de color */}
      <div
        /* los estilos css se escriben dentro de un objeto JS por esos usamos style={{}} */
        style={{
          width: "200px",
          height: "200px",
          background: color, /* no lleva "" porque es la variable no el color */
          marginTop: "20px",
          border: "2px solid black",  /* agrega borde a la caja */
        }}
      ></div>

      {/* Contenedor de botones */}
      <div style={{ marginTop: "20px" }}>

        {/* Boton Rojo */}
        <button onClick={() => setColor("red")}>
          Rojo
        </button>

        {/* Boton Azul */}
        <button onClick={() => setColor("blue")}
          style={{ marginLeft: "10px" }}>
          Azul
        </button>

        {/* Boton Verde */}
        <button onClick={() => setColor("green")}
          style={{ marginLeft: "10px" }}>
          Verde
        </button>

        {/* Boton para Reiniciar */}
        <button onClick={() => setColor("gray")}
          style={{ marginLeft: "10px" }}>
            Reiniciar
          </button>
      </div>

      {/* segundo componente */}
      <DogBreedSearch />
    </div>
  );
}

export default App; //este es el componente principal que quiero usar