export const ResultadoMegaSena = () => {
    return (
        <div style={{ display:"flex",flexDirection:"column",margin:"20px",height:"100vh",fontFamily: "Arial", fontSize: "16px" }}>
            <h2>Resultado da Mega Sena</h2>
            <p>A Mega Sena é uma das loterias mais populares do Brasil, oferecendo prêmios milionários. Os sorteios acontecem duas vezes por semana, e os jogadores escolhem seis números de um total de 60 disponíveis. Para ganhar o prêmio máximo, é necessário acertar todos os seis números sorteados. Além disso, existem prêmios menores para aqueles que acertam cinco ou quatro números. A Mega Sena é conhecida por seus grandes jackpots e pela emoção que proporciona aos participantes.</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                <input style={{ marginRight: "10px", height: "20px", backgroundColor: "#D2B48C" }} type="text" placeholder="Digite o número do concurso" />
                <button style={{ display: "flex", height: "30px", width: "100px", padding: "10px", justifyContent: "center", alignItems: "center", borderRadius: "5px", backgroundColor: "red" }}>Buscar</button>
            </div>
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-around", border: "2px solid #D2B48C", padding: "10px", borderRadius: "8px", }}>
                <div>
                    <h1>Concurso: 1234 {"( " + `${new Date().toLocaleDateString()}` + " )"}</h1>
                    <p>Sorteio realizado Em são paulo</p>
                    <p>Números sorteados</p>
                    <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", width: "800px" }}>
                        {['01', '02', '03', '04', '05', '06'].map((numero, index) => (
                            <div style={{ display: "flex", fontFamily: "Arial", fontSize: "16px", width: "50px", height: "50px", borderRadius: "50%", backgroundColor: "brown", alignItems: "center", justifyContent: "center", marginLeft: "50px", marginTop: "10px" }} key={index}>
                                <p key={index}>
                                    {numero}
                                </p>
                            </div>

                        ))}
                    </div>
                </div>


                <div style={{ border: "2px solid #D2B48C", padding: "5px", borderRadius: "8px" }}>
                    <p style={{ fontFamily: "Arial", fontSize: "16px", fontWeight: "bold", textDecoration: "underline" }}>Premiação</p>
                    <p>15 acertos: 1 ganhador - R$ 1.000.000,00</p>
                    <p>14 acertos: 10 ganhadores - R$ 10.000,00</p>
                    <p>13 acertos: 100 ganhadores - R$ 1.000,00</p>
                    <p>12 acertos: 1.000 ganhadores - R$ 100,00</p>
                    <p>11 acertos: 10.000 ganhadores - R$ 10,00</p>
                    <p>Arrecadação total: R$ 1.000.000,00</p>

                </div>
            </div>
        </div>
    );
}
export default ResultadoMegaSena;