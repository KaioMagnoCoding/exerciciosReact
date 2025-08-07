import Random from './components/Random';
import Countdown from './components/Countdown.tsx'
import Greeting from './components/Greeting.tsx'
import LoginForm from './components/LoginForm.tsx';

function App() {

    const palavras = ['Maçã', 'Avião', 'Porta', 'Celular', 'Computador', 'Panda'];

    return (
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#fcfcfc',
        padding: '20px',
        width: '1444px',
      }}>
        <div> <Countdown /> </div> {/*exercicio 5*/}
        <div> <Random lista={palavras} /> </div> {/*exercicio 6*/}
        <div><Greeting name='Maçaneta' age={20} /> </div>{/*exercicio 1 e 2*/}
      </div>
  );
}

export default App;


  /*const frutas = ['Maçã', 'Avião', 'Porta', 'Celular', 'Computador'];
  
    return (
      <div>
        <h1>Sorteador de Itens</h1>
        <Random lista={frutas} />
      </div>
    );*/

