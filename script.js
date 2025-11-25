document.addEventListener('DOMContentLoaded', function(){
    document.querySelector('#visor').addEventListener('click', function(){
        let total = parseInt(document.querySelector('#visor').innerHTML);
        let operador = 0;
        let operacion = "";
    })

    document.querySelector('#suma').addEventListener('click', function(){
        total = parseInt(document.querySelector('#visor').innerHTML);
        operacion = "suma";
        operador = 0;
        document.querySelector('#visor').innerHTML = total + "+";
    })

    document.querySelector('#resta').addEventListener('click', function(){
        total = parseInt(document.querySelector('#visor').innerHTML);
        operacion = "resta";
        
        document.querySelector('#visor').innerHTML = total + "-";
    })

    document.querySelector('#multiplicacion').addEventListener('click', function(){
        total = parseInt(document.querySelector('#visor').innerHTML);
        operacion = "multiplicacion";
        operador = 0;
        document.querySelector('#visor').innerHTML = total + "*";
    })

    document.querySelector('#division').addEventListener('click', function(){
        total = parseInt(document.querySelector('#visor').innerHTML);
        operacion = "division";
        operador = 0;
        document.querySelector('#visor').innerHTML = total + "/";
    })

    document.querySelector('#cero').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "0";
        operador = 0;
    })

    document.querySelector('#uno').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "1";
        operador = 1;
    })

    document.querySelector('#dos').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "2";
        operador = 2;
    })

    document.querySelector('#tres').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "3";
        operador = 3;
    })

    document.querySelector('#cuatro').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "4";
        operador = 4;
    })

    document.querySelector('#cinco').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "5";
        operador = 5;
    })

    document.querySelector('#seis').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "6";
        operador = 6;
    })

    document.querySelector('#siete').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "7";
        operador = 7;
    })

    document.querySelector('#ocho').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "8";
        operador = 8;
    })

    document.querySelector('#nueve').addEventListener('click', function(){
        document.querySelector('#visor').innerHTML += "9";
        operador = 9;
    })

    document.querySelector('#igual').addEventListener('click', function(){
        if (operacion == "suma"){
            total = total + operador;
            document.querySelector('#visor').innerHTML = total;

        } else if (operacion == "resta"){
            total = total - operador;
            document.querySelector('#visor').innerHTML = total;
            
        } else if (operacion == "multiplicacion"){
            total = total * operador;
            document.querySelector('#visor').innerHTML = total;

        } else if (operacion == "division"){
            total = total / operador;
            document.querySelector('#visor').innerHTML = total;
        }
    })

    document.querySelector('#clear').addEventListener('click', function(){
        operador = 0;
        operacion = "";
        total = 0;
        document.querySelector('#visor').innerHTML = total;
    })

    document.querySelector('#clearElement').addEventListener('click', function(){
        total = document.querySelector('#visor').innerHTML.slice(0, -1);
        document.querySelector('#visor').innerHTML = total;
    })
})