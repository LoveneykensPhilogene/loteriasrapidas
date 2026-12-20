

import Consentimento from '../componentes/cookies/consentimento';
import Footer from '../componentes/footer/footer';
import SideBarPrincipal from '../componentes/sideBar/sideBarPrincipal';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
    >
      <body style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "#D2B48C",
        width: "100%",
        minHeight: "100dvh",
        maxWidth: "100vw",
        margin: "0 auto",
        padding: "0  auto",
        //padding:"50px",
        boxSizing: "border-box",
        // overflow: "hidden"
      }
      }>
        <SideBarPrincipal />
        < main style={{
          width: "100%",
          flexDirection: "column",
          boxSizing: "border-box",
        }}>
          {children}
          <Consentimento />
        </main>
        
        <Footer />
      </body>

    </html>
  );
}
