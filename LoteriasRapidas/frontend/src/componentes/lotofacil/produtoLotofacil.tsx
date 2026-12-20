
const ProdutoLotofacil = () => {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            //gap: "16px",
            padding: "16px",
            // maxWidth: "1800px",
            width: "100%",
            // margin: "0 auto",
            boxSizing: "border-box",
            fontFamily: "Arial",
            fontSize: "16px"
        }}>
            <p>A Lotofácil é uma das loterias mais populares do Brasil, conhecida por sua simplicidade e altas chances de ganhar. Com sorteios realizados três vezes por semana, os jogadores escolhem entre 15 e 20 números de um total de 25 disponíveis. Para ganhar o prêmio máximo, é necessário acertar todos os 15 números sorteados. Além disso, existem prêmios menores para aqueles que acertam 14, 13 ou 12 números. A Lotofácil oferece uma excelente oportunidade para quem deseja tentar a sorte e conquistar prêmios significativos.</p>
            <div style={{ backgroundColor: "brown", borderRadius: 5, padding: "20px" }}>
                <h1 style={{ textAlign: "center" }}>
                    Concurso n°3578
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
                    Proxímo concurso da lotofácil começará no dia {new Date().toLocaleDateString()}
                </p>

            </div>

            <div style={
                {
                    display: "flex",
                    flexDirection: "column",
                    backgroundColor: "brown",
                    borderRadius: 5,
                    marginTop: 10,
                    paddingLeft: 20,
                    paddingBottom: 20,
                    fontSize: 20,
                    fontWeight: "bold"
                }
            }>
                <h1>Resultados de hoje, dia {new Date().toLocaleDateString()}</h1>
                <p>Concurso: 1234</p>
                <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", width: "100%", justifyContent: "space-around" }}>
                    <div style={
                        {
                            display: "grid",
                            gridTemplateColumns: "repeat(5,50px)",
                            gap: "20px"
                        }
                    }>
                        {['01', '02', '03', '04', '05', '06', '07',
                            '08', '09', '10', '11', '12', '13',
                            '14', '15'].map((numero, index) => (
                                <div style={{ display: "flex", fontFamily: "Arial", fontSize: "16px", borderRadius: "50%", width: "50px", height: "50px", backgroundColor: "#D2B48C", alignItems: "center", justifyContent: "center" }} key={index}>
                                    <p key={index}>
                                        {numero}
                                    </p>
                                </div>

                            ))}
                    </div>
                    <div style={
                        {
                            fontSize: "14px",
                            backgroundColor: "#D2B48C",
                            padding: "30px",
                            borderRadius: "10px",
                            display:"flex",
                            flexDirection:"column"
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
                                }>. 15 acertos</span>
                                <p>Não houve acertador</p>
                            </div>
                            <div>
                                <span style={
                                    {
                                        color: "brown"
                                    }
                                }>. 14 acertos</span>
                                <p>Não houve acertador</p>
                            </div>
                            <div>
                                <span style={
                                    {
                                        color: "brown"
                                    }
                                }>. 13 acertos</span>
                                <p>Não houve acertador</p>
                            </div>
                            <div>
                                <span style={
                                    {
                                        color: "brown"
                                    }
                                }>. 12 acertos</span>
                                <p>Não houve acertador</p>
                            </div>
                            <div>
                                <span style={
                                    {
                                        color: "brown"
                                    }
                                }>. 11 acertos</span>
                                <p>Não houve acertador</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div >

        </div >
    )
}
export default ProdutoLotofacil;

