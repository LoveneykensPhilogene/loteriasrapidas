'use client';
import { useEffect, useState } from "react";

const Consentimento = () => {
    const [mostrarBanner, setMostrarBanner] = useState(true);

    useEffect(() => {
        const consentimento = localStorage.getItem('consentimento');
        if (consentimento === 'true') {
            setMostrarBanner(false);
        }
    }, []);

    const aceitarCookies = () => {
        localStorage.setItem('consentimento', 'true');
        setMostrarBanner(false);
    };

    if (!mostrarBanner) {
        return null;
    }

    return (
        <div style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            color: "#D2B48C",
            backgroundColor: "#000",
            padding: "10px",
            textAlign: "center",
            zIndex: 1000,
        }}>
            <p>
                Este site utiliza cookies para melhorar a experiência do usuário. Ao continuar navegando, você concorda com o uso de cookies.
            </p>
            <button style={{ backgroundColor: "red", width: "120px", borderRadius: "5px" }} onClick={aceitarCookies}>Aceitar</button>
        </div>
    );
};

export default Consentimento;