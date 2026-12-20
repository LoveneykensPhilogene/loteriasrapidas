import ProdutoLotofacil from "./produtoLotofacil";

const ResultadoLotofacil = () => {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            //gap: "16px",
            padding: "16px",
            //maxWidth: "1800px",
            width: "100%",
            //margin: "0 auto",
            boxSizing: "border-box",
            fontFamily: "Arial",
            fontSize: "16px",
            height: "100vh"
        }}>
            <p>Confira os últimos resultados da Lotofácil, uma das loterias mais populares do Brasil. A Lotofácil é conhecida por sua simplicidade e altas chances de ganhar. Os sorteios são realizados três vezes por semana, e os jogadores escolhem entre 15 e 20 números de um total de 25 disponíveis. Para ganhar o prêmio máximo, é necessário acertar todos os 15 números sorteados. Além disso, existem prêmios menores para aqueles que acertam 14, 13 ou 12 números.</p>
            <p >Fique atento aos resultados e boa sorte!</p>
            <h1 style={{ borderBottom: "1px solid black" }}>Resultado Lotofácil</h1>
            <p>Aqui você encontrará os resultados mais recentes da Lotofácil, incluindo os números sorteados, data do sorteio e informações adicionais.</p>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                <input style={{
                    marginRight: "10px",
                    width: "200px",
                    height: "25px",
                    backgroundColor: "brown", //"#D2B48C",
                    borderRadius: "5px",
                    borderColor: "black",
                    borderWidth: "1px"

                }
                }
                    type="text"
                    placeholder="Digite o número do concurso"
                />
                <button style={{
                    display: "flex",
                    height: "30px",
                    width: "100px",
                    padding: "10px",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "8px",
                    backgroundColor: "red",
                    fontFamily: "sans-serif serif",
                    fontSize: 14
                }
                }>
                    Buscar
                </button>
            </div>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-around", border: "2px solid #D2B48C", padding: "10px", borderRadius: "8px", }}>
                <div>
                    <h1>Concurso: 1234 {"( " + `${new Date().toLocaleDateString()}` + " )"}</h1>
                    <p>. Sorteio realizado Em são paulo</p>
                    <p>. Números sorteados</p>
                    <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", width: "500px" }}>
                        {['01', '02', '03', '04', '05', '06', '07',
                            '08', '09', '10', '11', '12', '13',
                            '14', '15'].map((numero, index) => (
                                <div style={{ display: "flex", fontFamily: "Arial", fontSize: "16px", width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "#D2B48C", alignItems: "center", justifyContent: "center", marginLeft: "50px", marginTop: "10px" }} key={index}>
                                    <p key={index}>
                                        {numero}
                                    </p>
                                </div>


                            ))}
                    </div>
                </div>


                <div style={{ border: "2px solid #D2B48C", padding: "5px", borderRadius: "8px" }}>
                    <p style={{ fontFamily: "Arial", color: "brown", fontSize: "16px", fontWeight: "bold", textDecoration: "underline" }}>Premiação</p>
                    <p>15 acertos: 1 ganhador - R$ 1.000.000,00</p>
                    <p>14 acertos: 10 ganhadores - R$ 10.000,00</p>
                    <p>13 acertos: 100 ganhadores - R$ 1.000,00</p>
                    <p>12 acertos: 1.000 ganhadores - R$ 100,00</p>
                    <p>11 acertos: 10.000 ganhadores - R$ 10,00</p>
                    <p>Arrecadação total: R$ 1.000.000,00</p>

                </div>
            </div>



            <div>
                <h1 style={
                    {
                        borderBottom:"2px solid brown",
                        width:"180px"
                    }
                }>Como jogar</h1>
                <p>Para jogar na Lotofácil, escolha 15 números de 1 a 25. Você pode optar por marcar todos os números ou selecionar os que deseja jogar.</p>
            </div>

        </div >
    );
};

export default ResultadoLotofacil;