import SimuladorMegasena from "@/src/componentes/megaSena/simulador";
import { Metadata } from "next";


export const metadata: Metadata = {
    title: 'Simulador Megasena',
    description: 'Simulador de apostas da Mega Sena',
    authors: [{ name: 'Loveneykens Philogene', url: 'https://www.loteriasrapidas.com/br' }],

}
const PageSimuladorMegasena = () => {
    return (
        <div style=
            {
                {
                    display: "flex",
                    height: "100vh",
                }
            }>
           
            <SimuladorMegasena />
        </div>
    )
}
export default PageSimuladorMegasena; 