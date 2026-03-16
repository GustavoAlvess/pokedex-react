import Card from "./components/Card.jsx"
import "./App.css"

function App () {
   const pokemons = [
    {
      id:1,
      nome:"Lucario",
      tipo:"Lutador",
      imagem:"/Lucario.jpeg"
    },

    { 
      id:2,
      nome:"Pikachu",
      tipo:"Elétrico",
      imagem:"/PIKACHU.png"
    },

    {
      id:3,
      nome:"Greninja",
      tipo:"Sombrio",
      imagem:"/Greninja.jpeg"
    } 
   ]
   
  return (
    <>
      <div className="CardsContainer">

      {pokemons.map((p) => 
       <Card
       key={p.id}
       nome={p.nome}
       tipo={p.tipo}
       imagem={p.imagem}
       />
       
      )}
      </div>
    </>
  )

}

export default App