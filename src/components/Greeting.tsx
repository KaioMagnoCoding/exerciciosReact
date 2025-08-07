/*1) Crie um componente funcional chamado "Greeting" que renderiza uma mensagem de saudação. Adicione uma
 estilização básica do componente, com style.
 a) Utilizando uma function
 b) Utilizando uma arrow function*/

//a)
import React from 'react';

/*function Greeting(){
    const styles = {
        container: {
            padding: '20px',
            backgroundColor: '#f0f',
            border: '1px solid #ccc',
            borderRadius: '5px',
            textAlign: 'center',
            maxWidth: '300px',
            margin: '20px auto'
        },
        text: {
            color: '#333',
            fontSize: '18px',
            fontWeight: 'bold'
        }
    };

    return (
        <div style={styles.container}>
            <p style={styles.text}>Olá, pessoal!</p>
        </div>
    );
}

export default Greeting;*/


//b) usando arrow function
/*
const Greeting = () => {
    const styles = {
        container: {
            padding: '20px',
            backgroundColor: '#f0f',
            border: '1px solid #ccc',
            borderRadius: '5px',
            textAlign: 'center',
            maxWidth: '300px',
            margin: '20px auto'
        },
        text: {
            color: '#333',
            fontSize: '18px',
            fontWeight: 'bold'
        }
    };

    return (
        <div style={styles.container}>
            <p style={styles.text}>Olá, pessoal!</p>
        </div>
    );
};*/


/* 2) Modifique o componente "Greeting" para aceitar as props name e age e exibí-las junto com a mensagem.
 Lembre-se de adicionar o tipo GreetingProps*/
interface GreetingProps{
    name: string;
    age: number;
};

const Greeting = ({name, age}: GreetingProps) => {
    const styles = {
        container: {
            padding: '10px',
            backgroundColor: '#0603c2',
            border: '1px solid #ccc',
            borderRadius: '25px',
            textAlign: 'center',
            maxWidth: '150px',
            margin: '20px auto'
        },
        text: {
            color: '#ffffff',
            fontSize: '18px',
            fontWeight: 'bold'
        }
    };

    return (
        <div style={styles.container}>
            <p style={styles.text}>
                Olá, pessoal! Nome:{name} - Idade:{age}
            </p>
        </div>
    );
};

export default Greeting;