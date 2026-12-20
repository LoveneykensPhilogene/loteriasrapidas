
'use cliente'
import { useState } from "react"


type DezenaType = {
    numero: string,
    numeroSelecionado: string
    clicado?: (valor: string) => void
}

const Dezena = (dezena: DezenaType) => {
    // const [clic, setClick] = useState(false)
    // const [color, setColor] = useState("#D2B48C")
    // const [dezenas, setDezenas] = useState<string[]>([])
    // const [dezenasSelecionadas, setDezenasSelecionadas] = useState<string[]>([])

    return (

        <div
            onClick={() => {
                dezena.clicado?.(dezena.numero)
            }}
        >

            <p style={
                {
                   // backgroundColor: "red",
                    // backgroundColor: dezenasSelecionadas.includes(dezena)
                    //     ? "black" : "#D2B48C",
                    //  color: dezenasSelecionadas.includes(dezena) ? "#D2B48C" : "black",
                    //color: "black",
                    borderRadius: "50%",
                    width: "50px",
                    height: "50px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontWeight: "bold",
                    fontSize: "16px"
                }
            }>
                {dezena.numero}
            </p>


        </div >
    )
}
export default Dezena;

// 'use client'

// type DezenaType = {
//     numero: string
//     selecionada: boolean
//     clicado?: (valor: string) => void
// }

// const Dezena = ({ numero, selecionada, clicado }: DezenaType) => {
//     return (
//         <div
//             onClick={() => clicado?.(numero)}
//             style={{
//                 backgroundColor: selecionada ? "black" : "#D2B48C",
//                 color: selecionada ? "#D2B48C" : "black",
//                 borderRadius: "50%",
//                 width: "50px",
//                 height: "50px",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 fontWeight: "bold",
//                 fontSize: "16px",
//                 cursor: "pointer",
//                 userSelect: "none"
//             }}
//         >
//             {numero}
//         </div>
//     )
// }

// export default Dezena