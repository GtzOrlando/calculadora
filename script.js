const operacion = document.querySelector('.operacion');
const respuesta = document.querySelector('.respuesta');

const isANum = /[0-9,.]/;
let valor = ["0"];
let mostrar = valor.join(''); 
let respuestaMostrada = "0";

function añadirNumero(a) {
    if (valor.length == 1) {
        if (valor[valor.length-1] == 0) {
            valor.pop();
            valor.push(a);
            mostrar = valor.join('');
            operacion.textContent = mostrar; 
        } else {
            valor.push(a);
            mostrar = valor.join('');
            operacion.textContent = mostrar; 
        }
    } else if (valor.length > 1 && !isANum.test(valor[valor.length-2]) && valor[valor.length-1] == 0) {
        valor.pop();
        valor.push(a);
        mostrar = valor.join('');valor.length
        operacion.textContent = mostrar; 
    }  else {
        valor.push(a);
        mostrar = valor.join('');valor.length
        operacion.textContent = mostrar;    
    }
}

function añadirCero(a) {
    if (valor.length > 1) {
        if (valor[valor.length-1] == 0) {
            if (isANum.test(valor[valor.length-2])) {
                valor.push(a);
                mostrar = valor.join('');
                operacion.textContent = mostrar; 
            }
        } else {
            valor.push(a);
            mostrar = valor.join('');
            operacion.textContent = mostrar; 
        }
    } else if (valor[0] > 0) {
        valor.push(a);
        mostrar = valor.join('');
        operacion.textContent = mostrar; 
    }
}

function añadirSimbolo(a) {
    if (valor.length == 1 && valor[0] == 0 && a == "+") {
    } else if (valor.length == 1 && valor[0] == 0 && a == "-") {
        valor[0] = "-";
        mostrar = valor.join('');
        operacion.textContent = mostrar;
    } else if (!isANum.test(valor[valor.length-1]) || valor[valor.length-1] == ".") {
        if(valor[valor.length-1] != a) {
            valor[valor.length-1] = a;
            mostrar = valor.join('');
            operacion.textContent = mostrar; 
        }
    } else {
        valor.push(a);
        mostrar = valor.join('');
        operacion.textContent = mostrar; 
    }
}

function añadirPunto(a) {
    if (valor[valor.length-1] != ".") {
        if (!isANum.test(valor[valor.length-1])) {
            valor.push('0');
            valor.push(a);
            mostrar = valor.join('');
            operacion.textContent = mostrar;   
        } else {
            valor.push(a);
            mostrar = valor.join('');
            operacion.textContent = mostrar; 
        }
    }
}

function borrar() {
    if (valor.length == 1) {
        valor[0] = "0";
        calcular();
        mostrar = valor.join('');
        operacion.textContent = mostrar;
    } else {
        valor.pop();
        calcular();
        mostrar = valor.join('');
        operacion.textContent = mostrar;
    }
}

function borrarTodo() {
    valor = ["0"];
    calcular();
    mostrar = valor.join('');
    operacion.textContent = mostrar;
}

function enter() {
    let valorNuevo = [];
    respuestaMostrada = String(respuestaMostrada);
    for (m=0;m<respuestaMostrada.length;m++) {
        valorNuevo.push(respuestaMostrada.charAt(m));
    }
    valor = valorNuevo;
    calcular();
    mostrar = valor.join('');
    operacion.textContent = mostrar;
}

function calcular() {
    hacerOperacion();
    respuesta.textContent = respuestaMostrada;
}

function hacerOperacion() {
    let allSums = valor;
    let counts = 0;
    let total = "";

    for (i=0; i < allSums.length; i++) {
        if (allSums[i] == "+" || allSums[i] == "-") {
            counts += 1;
        }
    }
    
    if (counts > 0) {
        let number = "";
        for (l=0; l < allSums.length; l++) { 
            if (allSums[l] == "+" || allSums[l] == "-") {
                number = multiplicarYDividir(number);
                total += number;
                total += allSums[l];
                number = "";
            } else {
                number += allSums[l];
            }
        }
        number = multiplicarYDividir(number);
        total += number;
        respuestaMostrada = sumarYRestar(total);
    } else {
        respuestaMostrada = (allSums.join(''));
        respuestaMostrada = multiplicarYDividir(respuestaMostrada);
    }
}

function multiplicarYDividir(string) {
    let counts = 0;
    let total = string;
    for (i=0; i < string.length; i++) {
        if (string[i] == "x" || string[i] == "/") {
            counts += 1;
        }
    }
    
    for (i=counts; i >= 0; i--) {
    
        let number = "";
    
        if (string[0] == "x") {
            string = string.slice(1);
            if (string.includes("x")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total *= +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else if (string.includes("/")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total *= +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else {
                total *= +string;
            }
        } else if (string[0] == "/") {
            string = string.slice(1);
            if (string.includes("/")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total /= +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else if (string.includes("x")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total /= +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else {
                total /= +string;  
            }
        } else {
            for(j=0;j < string.length ; j++) {
                if (isANum.test(string[j])) {
                    number += string[j];
                } else {
                    total = +number;
                    string = string.slice(j);
                    break;
                }
            }
        }
    }
    return total;
}

function sumarYRestar(string) {
    let counts = 0;
    let total = 0;
    for (i=0; i < string.length; i++) {
        if (string[i] == "+" || string[i] == "-") {
            counts += 1;
        }
    }
    
    for (i=counts; i >= 0; i--) {
    
        let number = "";
    
        if (string[0] == "+") {
            string = string.slice(1);
            if (string.includes("+")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total += +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else if (string.includes("-")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total += +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else {
                total += +string;
            }
        } else if (string[0] == "-") {
            string = string.slice(1);
            if (string.includes("-")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total -= +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else if (string.includes("+")) {
                for(j=0;j < string.length ; j++) {
                    if (isANum.test(string[j])) {
                        number += string[j];
                    } else {
                        total -= +number;
                        string = string.slice(j);
                        break;
                    }
                }
            } else {
                total -= +string;  
            }
        } else {
            for(j=0;j < string.length ; j++) {
                if (isANum.test(string[j])) {
                    number += string[j];
                } else {
                    total += +number;
                    string = string.slice(j);
                    break;
                }
            }
        }
    }
    return total;
}


window.addEventListener('keydown', logKey);

function logKey(e) {
    if (e.keyCode == 96 || e.keyCode == 97 || e.keyCode == 98 || e.keyCode == 99 || e.keyCode == 100 || e.keyCode == 101 || e.keyCode == 102 || e.keyCode == 103 || e.keyCode == 104 || e.keyCode == 105 || e.keyCode == 110 || e.keyCode == 107 || e.keyCode == 68 || e.keyCode == 109 || e.keyCode == 106 || e.keyCode == 46) {
        document.querySelector(`button[data-key2="${e.keyCode}"]`).click();
    } else {
        document.querySelector(`button[data-key="${e.keyCode}"]`).click();
    }
}