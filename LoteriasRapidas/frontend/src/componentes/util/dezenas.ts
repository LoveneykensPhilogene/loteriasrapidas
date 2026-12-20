

const numeros = (numero: number, remove: number): string[] => {
    const valores = new Array<string>()
    const novoValores = new Array<string>();
   // let valorFormatado = "";
    for (let contador = 0; contador <= numero; contador++) {
        valores.push(contador.toString());

    }
    const ValoresF = valores.filter(v => v.toString() !== remove.toString())

    ValoresF.map(v => {
        if (v.length <= 1) {
            v = "0".concat(v)
        } else {
            v = v
        }
        novoValores.push(v)
    })
    return novoValores;

}
export default numeros;