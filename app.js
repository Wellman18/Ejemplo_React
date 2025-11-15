// import { useState } from "react";

const { useState } = React;

function App() {
    const [mostrarCampo, setMostrarCampo] = useState(false);
    const [nombre, setNombre] = useState("");


    return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <button onClick={() => setMostrarCampo(true)}>Ingresar nombre</button>

        {mostrarCampo && (
            <input
            type="text"
            placeholder="Escribe tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            label="Ingresa tu nombre"
            />
        )}
    </div>
    );
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);