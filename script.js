document.addEventListener('DOMContentLoaded', () => {
    const flowerBtn = document.getElementById('flower-btn');
    const introScreen = document.getElementById('intro-screen');
    const letterScreen = document.getElementById('letter-screen');
    const paper = document.querySelector('.paper');
    const bgMusic = document.getElementById('bg-music');
    const titleElement = document.getElementById('letter-title');
    const paragraphs = document.querySelectorAll('.paragraphs p');
    const waxSeal = document.querySelector('.wax-seal'); // Capturamos el sello

    const titleText = "¿Cuánto conozco de vos?";
    let petalsStarted = false; // Control para que no se multipliquen los pétalos si abres la carta 2 veces
    
    // Agrupamos toda la animación de abrir la carta en una función
    function openLetter() {
        bgMusic.volume = 0.5;
        // Solo darle play si está pausada, para que no se corte si ya sonaba
        if (bgMusic.paused) {
            bgMusic.play().catch(error => console.log("Audio autoplay bloqueado:", error));
        }

        flowerBtn.classList.add('open');

        setTimeout(() => {
            introScreen.style.opacity = '0';
            
            setTimeout(() => {
                introScreen.style.display = 'none';
                letterScreen.style.display = 'flex';
                
                setTimeout(() => {
                    paper.classList.add('show');
                    startTypewriter();
                    
                    // Solo iniciamos los pétalos la primera vez
                    if (!petalsStarted) {
                        startFallingPetals();
                        petalsStarted = true;
                    }
                }, 300); 
                
            }, 1000); 
        }, 2000); 
    }

    // Le damos la orden a la flor de que ejecute la animación
    flowerBtn.addEventListener('click', openLetter, { once: true });

    // === EL BOTÓN DE REGRESO (EL SELLO) ===
    waxSeal.addEventListener('click', () => {
        // 1. Ocultamos la carta (la hace deslizarse hacia abajo suavemente)
        paper.classList.remove('show');
        
        // 2. Esperamos a que baje por completo antes de cambiar el fondo
        setTimeout(() => {
            letterScreen.style.display = 'none';
            introScreen.style.display = 'flex';
            
            // Le damos unos milisegundos para que el display:flex haga efecto antes del fade-in
            setTimeout(() => {
                introScreen.style.opacity = '1';
                
                // Reiniciamos los estados: la flor se achica, los textos se borran
                flowerBtn.classList.remove('open');
                titleElement.innerHTML = '';
                paragraphs.forEach(p => p.classList.remove('visible'));
                
                // ¡Magia! Volvemos a armar la flor para que se pueda tocar de nuevo
                flowerBtn.addEventListener('click', openLetter, { once: true });
            }, 50);
            
        }, 1200); // Tiempo exacto que tarda la carta en ocultarse
    });

    function startTypewriter() {
        let i = 0;
        titleElement.innerHTML = ''; 
        
        function typeWriter() {
            if (i < titleText.length) {
                titleElement.innerHTML += titleText.charAt(i);
                i++;
                setTimeout(typeWriter, 150); 
            } else {
                showParagraphs();
            }
        }
        setTimeout(typeWriter, 1000); 
    }

    function showParagraphs() {
        paragraphs.forEach((p, index) => {
            setTimeout(() => {
                p.classList.add('visible');
            }, index * 900); 
        });
    }

    function startFallingPetals() {
        const container = document.getElementById('petals-container');
        const emojis = ['🌸', '✨', '🍃']; 
        
        setInterval(() => {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            
            petal.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            petal.style.left = Math.random() * 100 + 'vw';
            petal.style.fontSize = (Math.random() * 10 + 15) + 'px'; 
            petal.style.opacity = Math.random() * 0.5 + 0.3; 
            
            const duration = Math.random() * 5 + 5; 
            petal.style.animationDuration = duration + 's';
            
            container.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, duration * 1000);
            
        }, 800); 
    }
});