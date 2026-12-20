import { ItemNavBarDuplaSena } from "./menuDuplaSena";
import { ItemNavBarLotofacil } from "./menuLotofacil";
import { ItemNavBarLotoMania } from "./menuLotoMania";
import { ItemNavBarMaisMilionaria } from "./menuMaisMilionaria";
import { ItemNavBarMegasena } from "./menuMegaSena";
import { ItemNavBarQuina } from "./menuQuina";
import { ItemNavBarTimeMania } from "./menuTimemania";

export type NavBarPrincipalProps = {
    nome: string;
    menus: Array<{
        nome: string;
        link: string;
    }>;
};


const ItemNavBar = (nome: string): NavBarPrincipalProps => {
    switch (nome) {
        case "lotofacil":
            return ItemNavBarLotofacil;
        case "megasena":
            return ItemNavBarMegasena;
        case "quina":
            return ItemNavBarQuina;
        case "timemania":
            return ItemNavBarTimeMania;
        case "lotomania":
            return ItemNavBarLotoMania;
        case "mais-milionaria":
            return ItemNavBarMaisMilionaria;
            case "dupla-sena":
            return ItemNavBarDuplaSena;        
            case "dia-de-sorte":
            return ItemNavBarDuplaSena;        
        default:
            throw new Error(`Menu not found for ${nome}`);
    }
    // if (nome === "lotofacil") {
    //     return ItemNavBarLotofacil;
    // } else if (nome === "megasena") {
    //     return ItemNavBarMegasena;
    // } else {
    //     throw new Error(`Menu not found for ${nome}`);
    // }
};
export default ItemNavBar;
