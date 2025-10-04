document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('form-sorteador').addEventListener('submit', function(evento) {
        evento.preventDefault();
        let numeroMaximo = document.getElementById('numero-maximo').value;
    
        let numeroAleatorio = numeroMaximo;


        numeroAleatorio = (numeroMaximo % 2);
        

        if (numeroAleatorio === 0) {
            document.getElementById('resultado-valor').innerText = " O número "+numeroMaximo+" é par";
            document.querySelector('.resultado').style.display = 'block';
        }

else {
        if (numeroAleatorio === 0) {

        document.getElementById('resultado-valor').innerText = " O número "+numeroMaximo+" é par";
        document.querySelector('.resultado').style.display = 'block';

        } else {
            document.getElementById('resultado-valor').innerText = " O número "+numeroMaximo+" é ímpar";
            document.querySelector('.resultado').style.display = 'block';
        }
    } 

    })

})




