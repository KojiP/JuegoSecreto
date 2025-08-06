let numeroSecreto;
let numeroIntento;
let listaNumeroSorteado= [];
let numeroMaximo = 10;
condicionesIniciales();

function asignartextoElemento(elemento,texto){
    let elementoHTML=document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
    return;
}

function verificarIntento(){
    let numeroUsuario=parseInt(document.getElementById('valorUsuario').value);
    if (numeroUsuario === numeroSecreto){
        asignartextoElemento('p',`Acertastes el numero en ${numeroIntento} ${(numeroIntento===1) ? 'vez' : 'veces'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acerto
        if (numeroUsuario > numeroSecreto){
            asignartextoElemento('p','El numero secreto es menor');
        } else {
            asignartextoElemento('p','El numero secreto es mayor');
        }
        limpiarCaja();
    }
    numeroIntento++;
    return;
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
}

function generarnumeroSecreto(){
    let numeroGenerado=Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumeroSorteado);
    //Si ya sorteamos todos los numeros
    if(listaNumeroSorteado.length == numeroMaximo){
        asignartextoElemento('h1','Ya se sortearon todos los numero posibles');
    } else {
        //Si el numero esta incluido en la lista
        if(listaNumeroSorteado.includes(numeroGenerado)){
            return generarnumeroSecreto();
        } else {
            listaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignartextoElemento('h1','Juego del numero secreto')
    asignartextoElemento('p',`Indica un numero del 1 a ${numeroMaximo}`)
    numeroSecreto=generarnumeroSecreto();
    numeroIntento =1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numero
    //generar el numero aleatorio
    // inicializar intentos
    condicionesIniciales();
    //desabilitar botono de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}