'use client'
import Link from "next/link"
import { useState } from "react"
import { Menu, MenuItem, Sidebar, } from "react-pro-sidebar"
import MenuItems from "./menuItems"


const linksLoterias = [
    { nome: 'Início', href: '/' },
    { nome: 'Megasena', href: '/megasena' },
    { nome: 'Lotofácil', href: '/lotofacil' },
    { nome: 'Lotomania', href: '/lotomania' },
    { nome: 'Quina', href: '/quina' },
    { nome: 'Timemania', href: '/timemania' },
    { nome: 'Dia de Sorte', href: '/dia-de-sorte' },
    { nome: 'Mais Milionária', href: '/mais-milionaria' },
    { nome: 'Dupla Sena', href: '/dupla-sena' },
];

const SideBarPrincipal = () => {
    const [aberto, setAberto] = useState(false);

    return (
        <div style={{ width: "100%" }}>

            <header
                style={{
                    width: '100%',
                    height: '60px',
                    backgroundColor: 'brown',
                    padding: '0 16px',
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    //borderRadius: '0 0 8px 8px',
                }}
            >
                <button
                    type="button"
                    onClick={() => setAberto(true)}
                    style={{
                        backgroundColor: 'transparent',
                        color: '#D2B48C',
                        fontSize: '20px',
                        fontFamily: 'Arial',
                        fontWeight: 'bold',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                    }}
                >
                    <span>☰</span>
                    <span>Loterias Rápidas</span>
                </button>
            </header>

            {aberto && (
                <div
                    onClick={() => setAberto(false)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 998,
                    }}
                />
            )}


            <aside
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '260px',
                    height: '100dvh',
                    backgroundColor: 'brown',
                    color: '#D2B48C',
                    padding: '20px',
                    boxSizing: 'border-box',
                    zIndex: 999,
                    display: 'flex',
                    flexDirection: 'column',
                    overflowY: 'auto',
                    transform: aberto ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.25s ease-in-out',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderBottom: '1px solid #D2B48C',
                        paddingBottom: '12px',
                        marginBottom: '16px',
                    }}
                >
                    <button
                        type="button"
                        onClick={() => setAberto(false)}
                        style={{
                            display: "flex",
                            background: 'none',
                            border: 'none',
                            color: '#D2B48C',
                            fontSize: '20px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            gap: "10px"
                        }}
                    >
                        <span>X</span>
                        <span>Loterias Rápidas</span>
                    </button>
                </div>
                <div style={
                    {
                        display: "flex",
                        gap: "10px",
                        justifyContent: "space-between",
                        flexDirection: "column",
                        height: "100vh",
                        position: "sticky",
                        fontFamily: 'Arial',
                        fontWeight: 'bold',
                    }
                }
                >

                    <nav style={
                        {
                            display: 'flex',
                            flexDirection: 'column',
                            //gap: '14px'
                        }
                    }
                    >
                        {MenuItems.map((item, index) => (
                            <Link
                                key={index}
                                href={item.pathName}
                                scroll={false}
                                onClick={() => setAberto(false)}
                                style={{
                                    color: '#D2B48C',
                                    textDecoration: 'none',
                                    fontSize: '16px',
                                    //fontFamily: 'Arial',
                                    // fontWeight: 'bold',
                                    padding: '8px',
                                    borderRadius: '6px',
                                }}
                            >
                                {item.nome}
                            </Link>
                        ))}
                    </nav>
                    <footer>
                        <span>Suporte</span>
                    </footer>
                </div>
            </aside>

        </div>
    );
};
export default SideBarPrincipal;