import { useState } from "react";

/*10) Crie um componente "LoginForm" com campos de entrada para usuário e senha e um botão para enviar.
Ao clicar no botão, utilize a função "alert" para mostrar o usuário e senha <digitados className=""></digitados>*/
interface EstilosType {
    container: React.CSSProperties;
    text: React.CSSProperties;
    button: React.CSSProperties;
    disabledButton: React.CSSProperties;
}

const LoginForm = () => {
    const [name, setName] = useState('');
    const [password, setPassWord] = useState('');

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



}

export default LoginForm;