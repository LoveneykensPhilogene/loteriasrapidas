import NavBarPrincipal from "@/src/componentes/navBar/navBarPrincipal";

const LayoutMegaSena = ({ children }: { children: React.ReactNode }) => {
  return (
    // <html lang="pt-BR">
    //   <body
    //     style=
    //     {
    //       {
    //         margin: "0 auto",
    //         backgroundColor: "#D2B48C",
    //       }
    //     }
    //   >
    //     <header style={{ position: "sticky",top: 0 }}>
    //       <NavBarPrincipal />
    //     </header>       
    //       {children}       
    //   </body>

    // </html>
    <div>
      <header style={{ position: "sticky", top: 0 }}>
        <NavBarPrincipal />
      </header>
      {children}
    </div>
  );
};
export default LayoutMegaSena;