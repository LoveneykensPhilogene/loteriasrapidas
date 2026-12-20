'use client'
import { useRef, useState } from "react";
import Dezena from "../util/dezena";
import numeros from "../util/dezenas";



const SimuladorLotofacil = () => {
    const [clicou, setClicou] = useState<boolean>(false)
    const [color, setColor] = useState("#D2B48C")
    const [numeroSelecionado, setNumeroSelecionado] = useState(" ");
    const [numerosSelecionados, setNumerosSelecionados] = useState<string[]>([]);

    const Selecionado = (numero: string) => {
        setClicou(!clicou)
        setNumeroSelecionado(numero)
        setNumerosSelecionados(
            (novoArray) => {
                if (novoArray.includes(numero)) {                   
                    return novoArray.filter((elemento) => elemento !== numero)
                } else {
                    if (novoArray.length >= 20) return novoArray;
                    return [...novoArray, numero];
                }

            }

        )

      
        //const valor = numerosSelecionados.splice(0)
        console.log(clicou + " Numero selecionado : " + numeroSelecionado + "---" + numerosSelecionados)
       
    }

    console.log(clicou + " Numero selecionado : " + numeroSelecionado + "---" + numerosSelecionados)
    return (

        <div style={{
            display: "flex",
            flexDirection: "column",
            // padding: "16px",
            //maxWidth: "1800px",
            width: "100%",
            //margin: "0 auto",
            boxSizing: "border-box",
            fontFamily: "Arial",
            fontSize: "16px",
            height: "100vh",
            alignItems: "center",

        }}>

            <p>Em breve, você poderá simular suas apostas na Lotofácil e verificar suas chances de ganhar. Fique atento para mais informações!</p>
            <aside>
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
                        gridTemplateColumns: "repeat(5 ,50px)",
                        gap: "20px",

                    }
                }
                >
                    {numeros(25, 0).map((numero, index) => (

                        <div key={index} style={{
                            display: "flex", fontFamily: "Arial",
                            fontSize: "16px", width: "50px",
                            height: "50px",
                            borderRadius: "100%",
                            backgroundColor: numerosSelecionados.includes(numero)?"black":color,
                            alignItems: "center",
                            justifyContent: "center",
                            marginLeft: "50px",
                            marginTop: "10px", 
                            color: numerosSelecionados.includes(numero)?color:"black"
                        }}>

                            <Dezena numero={numero} clicado={() => Selecionado(numero)} numeroSelecionado={numeroSelecionado} />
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
                    <p>Quantidade de números selecionados :<span style={{ color: "#D2B48C", marginLeft: "10px" }}>{numerosSelecionados.length}</span></p>
                    <p >{numerosSelecionados.map(n => (
                        <span key={n.toString()} style={
                            {
                                margin: "10px",
                                padding: "10px",
                                backgroundColor: "#D2B48C",
                                borderRadius: "50px"
                            }
                        }>{n}</span>
                    ))}</p>
                </div>
                <section style={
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

                    }

                        onClick={() => { setNumerosSelecionados([]) }}
                    >Limpar</button>
                </section>
            </aside>
            {/* <div style={
                {
                    zIndex:1,
                    position:"fixed",
                    display:"flex",
                    width:"850px",
                    backgroundColor:"red",
                    //height:"100%",
                    justifyContent:"center",
                   // marginLeft:"20px"
                }
            }>
                <div style={
                    {
                        display:"flex",
                        flexDirection:"row",
                        justifyContent:"space-between",
                        width:"100%",
                        //height:"10px"
                    }
                }>
                <p>resusltado</p>
                <button>Fechar</button>
                </div>
            </div> */}
        </div>
    )
}
export default SimuladorLotofacil;