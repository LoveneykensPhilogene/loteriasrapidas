import NavBarPrincipal from "@/src/componentes/navBar/navBarPrincipal";

const LayoutLotoFacil = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <header style={{ position: "sticky", top: 0 }}>
                <NavBarPrincipal />
            </header>
            {children}
        </div>        
    );
};
export default LayoutLotoFacil;