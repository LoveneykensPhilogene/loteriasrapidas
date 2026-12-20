import Link from "next/link";

const Footer = () => {
    return (
        <footer style={{display:"flex",paddingBottom:"10px",width:"100%", position: "sticky", backgroundColor: "black", flexDirection: "column", color: "#D2B48C", textAlign: "center" }}>

            <div style={{ display: "flex", flexDirection: "row", justifyContent: "center",gap:"10px" }}>
                <Link href="/privacidades/politicas-de-privacidades" style={{ color: "#D2B48C", textDecoration: "underline" }}>Privacidades</Link>
                <Link href="/privacidades/termos-de-uso" style={{ color: "#D2B48C", textDecoration: "underline" }}>Termos de Uso</Link>
            </div>
            <p>© 2024 Loterias Rápidas. Todos os direitos reservados.</p>
        </footer>
    );
};
export default Footer;