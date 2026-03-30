// --- Configuración de la Lluvia de Girasoles ---
const sunflowerContainer = document.getElementById('sunflower-container');
const sunflowerImgUrl = 'pngegg1.png'; // Ruta local de la imagen del girasol

function createSunflower() {
    const sunflower = document.createElement('div');
    sunflower.classList.add('falling-sunflower');

    // Crear la imagen del girasol
    const img = document.createElement('img');
    img.src = sunflowerImgUrl;
    sunflower.appendChild(img);

    // Posición horizontal aleatoria
    sunflower.style.left = Math.random() * 100 + 'vw';
    
    // Tamaño aleatorio (entre 20px y 50px)
    const size = Math.random() * 30 + 500 + 'px';
    img.style.width = size;
    img.style.height = 'auto';

    // Duración de la animación aleatoria (entre 3s y 8s) para dar profundidad
    const duration = Math.random() * 5 + 3 + 's';
    sunflower.style.animation = `fall ${duration} linear forwards`;

    // Retraso aleatorio para que no empiecen todas a la vez
    sunflower.style.animationDelay = Math.random() * 5 + 's';

    // Estilos base para el contenedor del girasol que cae
    sunflower.style.position = 'absolute';
    sunflower.style.top = '-10vh'; // Empieza justo fuera de la pantalla
    sunflower.style.opacity = '0'; // Empieza invisible hasta que la animación actúe

    sunflowerContainer.appendChild(sunflower);

    // Eliminar el elemento después de que termine la animación para no sobrecargar el navegador
    setTimeout(() => {
        sunflower.remove();
    }, (parseFloat(duration) + parseFloat(sunflower.style.animationDelay)) * 1000);
}

// Generar girasoles iniciales y luego periódicamente
for(let i = 0; i < 15; i++) {
    createSunflower();
}
setInterval(createSunflower, 600); // Crea un girasol nuevo cada 600ms


// --- Interactividad del Botón ---
const btnCare = document.getElementById('btn-care');
const reminderParams = document.getElementById('reminder');

btnCare.addEventListener('click', () => {
    // Cambiar el texto del botón
    btnCare.textContent = "Te veo pronto❤️";
    btnCare.style.background = 'linear-gradient(45deg, #228B22, #32CD32)'; // Cambiar a verde

    // Mostrar el recordatorio del Nutri Cacao
    reminderParams.style.display = 'block';
});