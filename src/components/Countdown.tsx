/* 5) Crie um componente "Countdown" que decrementa um valor de 10 a 0 a cada clique em um botão.
 Toda vez que o usário clicar, deve aparecer uma mensagem no console. Utilize useState e useEffect.
 a) Faça com que o botão seja desativado quando o valor chegar a 0.*/
import { useState, useEffect } from 'react';

/*fiquei bastante confuso em relação a tipagem dos styles. tive muitos problemas em relação a versoes de pacotes, 
mas consegui resolver*/
interface EstilosType {
    container: React.CSSProperties;
    text: React.CSSProperties;
    button: React.CSSProperties;
    disabledButton: React.CSSProperties;
}

const Countdown = () => {
    const [contagem, setContagem] = useState(10);
    const [desativado, setDesativado] = useState(false);

    const styles: EstilosType = {
        container: {
            padding: '10px',
            backgroundColor: '#b03',
            border: '1px solid #bcb',
            borderRadius: '25px',
            textAlign: 'center',
            maxWidth: '300px',
            margin: '20px auto'
        },
        text: {
            color: '#222',
            fontSize: '18px',
            fontWeight: 'bold'
        },
        button: {
            padding: '8px 16px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            marginTop: '5px'
        },
        disabledButton: {
            backgroundColor: '#cccccc',
            cursor: 'not-allowed'
        }
    };

    useEffect(() => {
        console.log(`Valor atual: ${contagem}`);
        if (contagem === 0) {
            setDesativado(true);
            console.log("Contagem finalizada!");
        }
    }, [contagem]);

    const handleDecrement = (): void => {
        if (contagem > 0) {
            setContagem(contagem - 1);
        }
    };

    return (
        <div style={styles.container}>
            <h3>Contador regressivo</h3>
            <h2 style={styles.text}>Contagem: {contagem}</h2> 
            <button onClick={handleDecrement} style={desativado ? { ...styles.button, ...styles.disabledButton } : styles.button} disabled={desativado}> Decrementar </button>
            {desativado && ( <p style={{ color: 'white', marginTop: '10px' }}> Contagem finalizada! </p> )}
        </div>
    );
};

export default Countdown;