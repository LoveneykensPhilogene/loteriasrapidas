'use client'
import Link from "next/link";
import ItemNavBar from "./navBarProps";
import { usePathname } from "next/navigation";

const NavBarPrincipal = () => {
    const pathName = usePathname();
    console.log("pathName: ", pathName);
    const menu = ItemNavBar(pathName.split("/")[1]);
    return (
        <div style={{ display: "flex", position: "sticky", width: "100%", top: "0", flexDirection: "column", alignItems: "center", justifyContent: "space-around",paddingBottom:"10px", backgroundColor: "brown" }}>

            <h1 style={{ color: "black", fontFamily: "Arial, sans-serif", fontSize: "48px", fontWeight: "bold" }}>{menu.nome}</h1>

            <nav>
                <ul style={{ display: "flex", flexDirection: "row", listStyleType: "none", margin: 0, padding: 0, fontSize: "16px", fontWeight: "bold", fontFamily: "Arial, sans-serif", }}>
                    {
                        menu.menus.map((item, index) => (
                            <li key={index} style={{ marginRight: "20px" }}>
                                <Link href={item.link} style={{ color: "#D2B48C", textDecoration: "none" }}>{item.nome}</Link>
                            </li>
                        ))
                    }
                </ul>
            </nav>
        </div>
    );

}
export default NavBarPrincipal;