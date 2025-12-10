import { use, useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Boton from "./components/Boton.jsx";
import { useMemo } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [Title, setTitle] = useState("Eliminar");
  const [Name, setName] = useState("Harold");
  const [LastName, setLastName] = useState("Diaz");

  function ChangeTitle(count) {
    return useMemo(() => {
      return count % 2 === 0 ? "Editar" : "Crear";
    }, [count]);
  }

  useEffect(() => {
    if (Title === "Crear") {
      console.log(`HOla mi nombre es ${Name}`);
    } else if (Title === "Editar") {
      console.log(`HOla mi apellido es ${LastName}`);
    } else {
      console.log(`HOla mi Apellido es ${LastName}`);
    }
  }, [Title]);
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button
          onClick={() => {
            //callback
            setCount((count) => {
              const newCount = count + 1;
              setTitle(newCount % 2 === 0 ? "Editar" : "Crear");
              return newCount;
            });
            //Hook useMemo

            //propuesto
            //setCount((count) => { count + 1;
            // if (count % 2 == 0) {
            //   setTitle("Editar");
            // } else if (count2 % 2 !== 0) {
            //   setTitle("Crear");
            //
          }}
        >
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Boton title={ChangeTitle(count)}></Boton>
    </>
  );
}

export default App;
