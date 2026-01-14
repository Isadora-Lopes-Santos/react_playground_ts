import { useEffect, useState } from "react";

function Tarefa() {
  //Variáveis de estado
    const [logado, setlogado] = useState(false);
    const [tarefa, setTarefa] = useState('');

    useEffect(() => {
        if (logado == true) {
            setTarefa('Carregando feed...'); // Parecida com Arrow function
        }
    }, [logado]); // Variavel q recebe a atualização. No Array, observa as alterações nas Variaveis de Estado

    return (
        <div>
            <h2>Faça o seu Login</h2>
            <h3>{tarefa}</h3>
            <p>Conclua o seu login</p>
            <button onClick={() => setlogado(true)}>Logar</button>
        </div>
    )
}

export default Tarefa