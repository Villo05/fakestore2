import Felhasznalo from "./Felhasznalo.js";

export default class Felhasznalok{
    #list = [];
    constructor(list, szuloElem){
        this.#list = list;
        this.szuloElem = szuloElem;
        this.megjelenit();
    }

    megjelenit(){
        this.#list.forEach((termek) => {
            new Felhasznalo(termek, this.szuloElem);
        });
    }
}