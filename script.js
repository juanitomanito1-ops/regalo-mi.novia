document.addEventListener('DOMContentLoaded', () => {
    const sobre = document.getElementById('sobre');
    const sonido = document.getElementById('sonidoPapel');

    sobre.addEventListener('click', () => {
        // Solo lanzamos confeti si el sobre está CERRADO y se va a abrir
        if (!sobre.classList.contains('abierto')) {
            
            // Efecto de Confeti
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#d32f2f', '#ff69b4', '#ffd700']
            });

            // Sonido
            sonido.currentTime = 0;
            sonido.play().catch(e => console.log("Clic para activar sonido"));
        }
        
        sobre.classList.toggle('abierto');
    });
});