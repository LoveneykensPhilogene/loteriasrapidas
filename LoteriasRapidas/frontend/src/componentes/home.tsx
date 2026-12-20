'use client'
import Link from "next/link";

const Home = () => {

  const DiasDalotoFacil: number[] = [1, 2, 3, 4];
  const DiasMegaSena = [0, 2, 4]
  const DiasDalotoMania = [1, 3, 4]

  const DestaqueDodia = (numero: number[]) => {
    const destaqueDia = new Date().getDay()
    if (numero.includes(destaqueDia)) {
      return "Hoje "
    } else {
      return "Diário"
    }
  }

  const loterias = (nome: string, botao: string, descricao: string, destaque: number[], destaqueColor?: string) => {
    return (
      <div
        style={
          {
            display: "flex",
            flexDirection: "column",
            backgroundColor: "brown",
            padding: "16px",
            width: "260px",
            height: "120px",
            margin: "20px",
            borderRadius: "8px",
            boxShadow: "0 4px 8px 4px rgba(0, 0, 0, 0.3)",
            justifyContent: "space-between",
            borderBottomWidth: "15px",
            borderBottomColor: destaqueColor,
            borderBottomStyle: "solid"
            //filter: "brightness(100%)",




          }
        }
      >
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 24, fontWeight: "bold", margin: 0 }}>{nome}</p>
          <span style={{ fontSize: 16, textAlign: "center", backgroundColor: "#D2B48C", color: "#1B1212", padding: "5px 12px", borderRadius: "12px" }}>{DestaqueDodia(destaque)}</span>
        </div>
        <p style={{ fontSize: 16, fontWeight: "bold", color: "#D2B48C", marginTop: "4px" }}>{descricao}</p>
        <Link style={{ textAlign: "right", fontSize: "16px", color: "#D2B48C", textDecoration: "none" }} href={botao}>
          Consultar resultados →
        </Link>
      </div>
    )

  }
  return (
    <main style={{ display: "flex", minHeight: "100vh", flexDirection: "column", gap: "20px" }}>
      <p style={{ fontSize: "18px", fontWeight: "bold", textAlign: "center", maxWidth: "700px", margin: "0 auto", padding: "10px", color: "#1B1212 " }}>
        Conheça os resultados das loterias mais rápidas do Brasil, incluindo a Megasena, Lotofácil, Lotomania, Quina, Timemania, Dia de Sorte, Mais Milionária e Dupla Sena. Acompanhe os números sorteados e fique por dentro das últimas novidades do mundo das loterias.
      </p>
      <div style=
        {
          {
            display: "flex",
            flexDirection: "row",
            justifyContent: "center", flexWrap: "wrap"

          }
        }
      >
        {loterias("Lotofacil", "/lotofacil", "Sorteios de segunda a sábado. Confira as 15 dezenas.", DiasDalotoFacil, "#963D97")}
        {loterias("Mega Sena", "/megasena", "Sorteios de Domingo, terça-feira e Quinta-feira", DiasMegaSena, "#228B22")}
        {loterias("Loto Mania", "/lotomania", "Sorteios de Segunda-feira, Quarta-feira e Quinta-feira", DiasDalotoMania, "#E85D04")}
      </div>

      {/* <div >
        <div style={{ maxWidth: "100%", display: "flex", flexDirection: "column", gap: "10px", margin:"10px" }}>
          <p style={{ fontWeight: "bold", fontSize: "14px", color: "brown", margin: 0 }}>
            Aviso Legal e Jogo Responsável
          </p>
          <p style={{ margin: 0 }}>
            <strong>Natureza Informativa:</strong> Este portal tem caráter estritamente informativo e estatístico. Não realizamos apostas, não vendemos bilhetes e não possuímos qualquer vínculo com a Caixa Econômica Federal.
          </p>
          <p style={{ margin: 0 }}>
            <strong>Conferência Oficial:</strong> Os resultados e simuladores servem apenas como consulta rápida. Confira sempre o seu bilhete diretamente nos canais oficiais da Caixa ou em uma Casa Lotérica antes de descartá-lo.
          </p>
          <p style={{ margin: 0 }}>
            <strong>Proibição para Menores (+18):</strong> Conforme a legislação brasileira, apostas em loterias são proibidas para menores de 18 anos.
          </p>
          <p style={{ margin: 0 }}>
            <strong>Jogo Responsável:</strong> Loterias dependem exclusivamente da sorte e não garantem retorno financeiro. Jogue com responsabilidade.
          </p>
        </div>
      </div> */}

    </main>
  );
}
export default Home;



