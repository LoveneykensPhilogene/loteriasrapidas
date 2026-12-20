'use client'
import { useState } from "react";
import numeros from "../util/dezenas";
import Dezena from "../util/dezena";

const SimuladorMegasena = () => {
    const [clicou, setClicou] = useState<boolean>(false)
    const [numeroSelecionado, setNumeroSelecionado] = useState(" ");
    const [numerosSelecionados, setNumerosSelecionados] = useState<string[]>([]);
    //let numerosSelecionados: string[] = ["5"];
    const Selecionado = (numero: string) => {
        if (clicou === false) {
            setClicou(true)
            setNumeroSelecionado(numero)                    
        } else {
            setClicou(false)
            setNumeroSelecionado(numero);

        }

    }
   // console.log(clicou + " Numero selecionado : -" + numeroSelecionado)
    console.log("Numeros selecionados : " + numerosSelecionados)
  
    return (

        <div style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            boxSizing: "border-box",
            fontFamily: "Arial",
            fontSize: "16px",
            height: "100vh",
            alignItems: "center",
           

        }}>

            <div style={
                {
                    display: "flex",
                    width: "850px",
                    height: "850px",
                    flexDirection: "column",
                    overflowY: "scroll",
                    scrollbarWidth: "none",
                }
            }>
                <h1>
                    Simulador Lotofacil
                </h1>
                <span style={
                    {
                        display: "flex",
                        backgroundColor: "brown",
                        padding: "10px",
                        fontWeight: "bold",
                        marginTop: "30px",
                        marginBottom: "30px",
                        borderRadius: "10px"
                    }
                }>Selecione de 15 a 20 números e compare com os resultados anteriores
                </span>


                <div style={
                    {
                        display: "grid",
                        gridTemplateColumns: "repeat(10 ,50px)",
                        gap: "10px",

                    }
                }
                >
                    {numeros(100, 100).map((numero, index) => (

                        <div key={index} onClick={() => setNumeroSelecionado(numero)} style={{ display: "flex", fontFamily: "Arial", fontSize: "16px", width: "50px", height: "50px", borderRadius: "100%", backgroundColor: "", alignItems: "center", justifyContent: "center", marginLeft: "50px", marginTop: "10px" }}>

                            <Dezena numero={numero} numeroSelecionado=""/>
                        </div>


                    ))}
                </div>

                <div style={
                    {
                        display: "flex",
                        backgroundColor: "brown",
                        padding: "0 10px",
                        borderRadius: "10px",
                        fontWeight: "bold",
                        marginTop: "10px",
                        marginBottom: "10px",
                        flexDirection: "column"

                    }
                }>
                    <p>Quantidade de números selecionados :<span style={{ color: "#D2B48C", marginLeft: "10px" }}>15</span></p>
                    <p >{numerosSelecionados.map(n => (
                        <span style={
                            {
                                margin: "10px",
                                padding: "10px",
                                backgroundColor: "#D2B48C",
                                borderRadius: "50px"
                            }
                        }>{n}</span>
                    ))}</p>
                </div>
                <div style={
                    {
                        display: "flex",
                        flexDirection: "row",
                        fontFamily: "sans-serif serif",
                        fontWeight: "bold",
                    }
                }>
                    <button style={
                        {

                            width: "200px",
                            height: "30px",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: "red",
                            borderRadius: "10px",
                            marginTop: "20px",
                            // marginLeft: "20px",
                            fontSize: "16px",
                        }
                    }>Simular</button>
                    <button style={
                        {
                            width: "200px",
                            height: "30px",
                            justifyContent: "center",
                            alignItems: "center",
                            backgroundColor: "red",
                            borderRadius: "10px",
                            marginTop: "20px",
                            marginLeft: "20px",
                            fontSize: "16px",
                        }
                    }>Limpar</button>
                </div>
            </div>
        </div>
    )
}
export default SimuladorMegasena;