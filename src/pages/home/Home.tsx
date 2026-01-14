/*
  homeProps  = { titulo, texto }
*/

interface Homeprops {
  titulo: string
  texto: string
  numero_turma: number
}

function Home(props: Homeprops) {
  return (
    // lógica ts
    <div>
      <h1>{props.titulo}</h1> 
      <p>{props.texto}</p>
    </div>
  )
}

export default Home