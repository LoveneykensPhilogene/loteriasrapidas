import numeros from "../util/dezenas";

export const ProdutoMegaSena = () => {
    return (
        <div style={{ display: "flex", margin: "20px", flexDirection: "column", fontFamily: "Arial", fontSize: "16px", height: "100vh" }}>

            <p>A Mega-Sena é a maior loteria do Brasil, oferecendo prêmios milionários e sorteios realizados duas vezes por semana. Os jogadores escolhem seis números de um total de 60 disponíveis, e para ganhar o prêmio máximo, é necessário acertar todos os seis números sorteados. Além disso, existem prêmios menores para aqueles que acertam cinco ou quatro números. A Mega-Sena é conhecida por seus grandes jackpots e pela emoção que proporciona aos participantes.</p>
            <div style={{ backgroundColor: "brown", borderRadius: 5, padding: "20px" }}>
                <h1 style={{ textAlign: "center" }}>
                    Concurso n°1235
                </h1>
                <section style={{ display: "flex", backgroundColor: "#D2B48C", borderRadius: "5px", justifyContent: "space-around", alignItems: "center" }}>
                    <p>Encerramento da lotofácil : {new Date().toLocaleDateString()} às 20h00</p>
                    <p>Sorteio começa {new Date().toLocaleDateString()} às 21h00</p>
                    <p>Estimativa de prêmio : R$ 5.000.000,00</p>
                </section>

                <p style={
                    {
                        backgroundColor: "#D2B48C",
                        fontWeight: "bold",
                        padding: "8px",
                        borderRadius: "5px",
                        textAlign: "center"
                    }
                }>
                    Proxímo concurso da Mega Sena começará no dia {new Date().toLocaleDateString()}
                </p>

            </div>
            <div>
                <h1>Resultados de hoje, dia {new Date().toLocaleDateString()}</h1>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <p style={
                        {
                            fontSize: 18,
                            fontWeight: "bold"
                        }
                    }>Concurso: 1234</p>
                    <div style={{ display: "flex", flexDirection: "row" }}>
                        {numeros(6, 100).map((numero, index) => (
                            <div style={{ display: "flex", fontFamily: "Arial", fontWeight: "bold", fontSize: "16px", width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "brown", alignItems: "center", justifyContent: "center", margin: "20px" }} key={index}>
                                <p key={index}>
                                    {numero}
                                </p>
                            </div>

                        ))}
                    </div>
                </div>
                <div style={
                    {
                        fontSize: "14px",
                        backgroundColor: "#D2B48C",
                        padding: "30px",
                        borderRadius: "10px",
                        display: "flex",
                        flexDirection: "column"
                    }
                }>
                    <p style={
                        {
                            borderBottom: "2px solid brown",
                            fontSize: 18
                        }
                    }>Premiação</p>
                    <div>
                        <div>
                            <span style={
                                {
                                    color: "brown"
                                }
                            }>. 6 acertos</span>
                            <p>Não houve acertador</p>
                        </div>
                        <div>
                            <span style={
                                {
                                    color: "brown"
                                }
                            }>. 5 acertos</span>
                            <p>Não houve acertador</p>
                        </div>
                        <div>
                            <span style={
                                {
                                    color: "brown"
                                }
                            }>. 4 acertos</span>
                            <p>Não houve acertador</p>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProdutoMegaSena;