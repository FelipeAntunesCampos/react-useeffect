import { Exercicio1 } from './Exercicio1'
import { Exercicio2 } from './Exercicio2'
import { Exercicio3 } from './Exercicio3'
import './App.css'

function App() {
  return (
    <main style={{ 
      padding: '2rem',
      display: 'flex', 
      flexDirection: 'column',
      gap: '2rem',
      alignItems: 'center',
      backgroundColor: '#242424',
      minHeight: '100vh',
      color: 'white'
    }}>
      <h1>Meus Exercícios React</h1>

      {/* Seção Exercício 1 */}
      <section className="card-exercicio">
        <h2>Exercício 1: Contador de Título</h2>
        <Exercicio1 />
      </section>

      {/* Seção Exercício 2 */}
      <section className="card-exercicio">
        <h2>Exercício 2: [Nome do Ex 2]</h2>
        <Exercicio2 />
      </section>

      {/* Seção Exercício 3 */}
      <section className="card-exercicio">
        <h2>Exercício 3: [Nome do Ex 3]</h2>
        <Exercicio3 />
      </section>

    </main>
  )
}

export default App