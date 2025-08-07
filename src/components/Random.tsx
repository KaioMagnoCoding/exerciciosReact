/*6) Crie um componente "Random" que sorteia um número de 0 a 100 e mostra na tela ao clicar em um botão.
 Utilize o hook useState.
 a) Altere o componente para sortear um item em uma lista recebida por props. */

import { useState } from 'react';

interface RandomItemProps {
  lista: string[]; 
}

const Random = ({ lista }: RandomItemProps) => {
    const [itemSorteado, setItemSorteado] = useState<string | null>(null);

    const sortearItem = () => {
        if (lista.length > 0) {
            const indiceSorteado = Math.floor(Math.random() * lista.length);
            setItemSorteado(lista[indiceSorteado]);
        }
    };

    return (
        <div style={{ 
        padding: '10px', 
        border: '1px solid #e0e0e0',
        borderRadius: '30px',
        maxWidth: '400px',
        margin: '20px auto',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#000000'
        }}>
        <h2 style={{ color: '#ffffff' }}>Item Sorteado:</h2>
        <div style={{ 
            fontSize: '24px', 
            margin: '20px 0',
            minHeight: '36px',
            fontWeight: 'bold',
            color: '#9e0808'
        }}>
            {itemSorteado || 'Nenhum item sorteado ainda'}
        </div>

        <button
            onClick={sortearItem}
            style={{
            padding: '12px 24px',
            backgroundColor: '#219e08',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'background-color 0.3s',
            }}
            disabled={lista.length === 0}
        >
            {lista.length > 0 ? 'Sortear Item' : 'Lista Vazia'}
        </button>
        </div>
    );
};

export default Random;