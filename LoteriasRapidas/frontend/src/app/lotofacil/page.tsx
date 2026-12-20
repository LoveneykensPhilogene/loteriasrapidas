
import ProdutoLotofacil from "@/src/componentes/lotofacil/produtoLotofacil";
import NavBarPrincipal from "@/src/componentes/navBar/navBarPrincipal";

const PageLotofacil = () => {
    return (
        <div style={
            {
                display: "flex",
                flexDirection: "column",
                fontFamily: "Arial",
                fontSize: "16px",
                width: "100%"
            }
        }>
            <title>Resultados Lotofácil Hoje</title>
            <ProdutoLotofacil />

        </div >
    )
}
export default PageLotofacil;