import Felhasznalok from "./Felhasznalok.js";
import Services from "./Services.js"
import Termekek from "./Termekek.js";
const taroloELEM = document.querySelector(".tartalom");


let lista = [];
const services = new Services();
const termekekELEM = document.querySelector("#termekek");
const felhasznalokELEM = document.querySelector("#felhasznalok");

termekekELEM.addEventListener("click", ()=>{
    services.getAdat('https://fakestoreapi.com/products', termekMegjelenit)

});

felhasznalokELEM.addEventListener("click", ()=>{
    services.getAdat('https://fakestoreapi.com/users', felhasznalokMegjelenit)
});

console.log(lista);

function termekMegjelenit(data) {
    console.log(data);
    lista = data;
    console.log(lista);
    new Termekek(data, taroloELEM)
}

function felhasznalokMegjelenit(data) {
    console.log(data);
    lista = data;
    console.log(lista);
    new Felhasznalok(data, taroloELEM)
}