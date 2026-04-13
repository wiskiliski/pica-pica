// Variables principales
let score = 0;
let aps = 0; // Ajolopesos por segundo
let currentLevelIndex = 0;

// Niveles principales (Mucho más caros)
const levels = [
    { name: "Elote en Vaso", clickPower: 1, upgradeCost: 1000, imgSrc: "./img/elote.png", nextName: "Tamales" },
    { name: "Tamales", clickPower: 10, upgradeCost: 15000, imgSrc: "./img/tamal.png", nextName: "Tortas Ahogadas" },
    { name: "Tortas Ahogadas", clickPower: 100, upgradeCost: 200000, imgSrc: "./img/Torta.jpeg", nextName: "Pozole" },
    { name: "Pozole", clickPower: 1000, upgradeCost: null, imgSrc: "./img/Pozole.jpeg", nextName: "Nivel Máximo" }
];

// Catálogo de Mejoras Pasivas
const passives = [
    { name: "Salsa Picante", desc: "+1 ajolopeso/seg", baseCost: 50, cost: 50, apsIncrease: 1, count: 0 },
    { name: "Promo en Facebook", desc: "+5 ajolopesos/seg", baseCost: 300, cost: 300, apsIncrease: 5, count: 0 },
    { name: "Puesto Callejero", desc: "+20 ajolopesos/seg", baseCost: 1500, cost: 1500, apsIncrease: 20, count: 0 },
    { name: "Abuela Cocinando", desc: "+100 ajolopesos/seg", baseCost: 8000, cost: 8000, apsIncrease: 100, count: 0 },
    { name: "Franquicia Nacional", desc: "+500 ajolopesos/seg", baseCost: 50000, cost: 50000, apsIncrease: 500, count: 0 }
];

// Elementos del DOM
const scoreDisplay = document.getElementById('score');
const apsDisplay = document.getElementById('aps');
const levelNameDisplay = document.getElementById('level-name');
const antojitoImg = document.getElementById('antojito-img');
const clickArea = document.getElementById('click-area');
const upgradeBtn = document.getElementById('upgrade-btn');
const upgradesContainer = document.getElementById('upgrades-container');

// Inicialización
function initGame() {
    renderPassives();
    updateUI();
    
    // GAME LOOP: Se ejecuta cada 1000 milisegundos
    setInterval(() => {
        if (aps > 0) {
            score += aps;
            updateUI();
        }
    }, 1000);
}

// Clics manuales
clickArea.addEventListener('click', () => {
    score += levels[currentLevelIndex].clickPower;
    updateUI();
});

// Evolucionar el antojito
upgradeBtn.addEventListener('click', () => {
    const currentLevel = levels[currentLevelIndex];
    if (score >= currentLevel.upgradeCost) {
        score -= currentLevel.upgradeCost;
        currentLevelIndex++;
        updateUI();
    }
});

// Dibuja los botones de la tienda
function renderPassives() {
    upgradesContainer.innerHTML = '';
    
    passives.forEach((passive, index) => {
        const btn = document.createElement('button');
        btn.className = 'passive-btn';
        btn.id = `passive-${index}`;
        
        btn.innerHTML = `
            <span class="passive-name">${passive.name}</span>
            <span class="passive-desc">${passive.desc}</span>
            <span class="passive-cost">Cuesta: $${Math.floor(passive.cost)}</span>
            <span class="passive-count">${passive.count}</span>
        `;
        
        // Lógica de compra
        btn.addEventListener('click', () => {
            if (score >= passive.cost) {
                score -= passive.cost;
                aps += passive.apsIncrease;
                passive.count++;
                
                // Aumenta el costo un 15% para que sea progresivamente más difícil
                passive.cost = passive.cost * 1.15; 
                
                renderPassives(); // Redibujamos para actualizar el costo y cantidad
                updateUI();
            }
        });
        
        upgradesContainer.appendChild(btn);
    });
}

// Actualiza todos los textos y activa/desactiva botones
function updateUI() {
    scoreDisplay.innerText = Math.floor(score); 
    apsDisplay.innerText = aps;
    
    const currentLevel = levels[currentLevelIndex];
    levelNameDisplay.innerText = currentLevel.name;
    
   // Lógica de imagen
    if (currentLevel.imgSrc !== "") {
        antojitoImg.src = currentLevel.imgSrc;
        antojitoImg.classList.remove('placeholder-img');
    }

    // Botón principal de evolución
    if (currentLevel.upgradeCost !== null) {
        upgradeBtn.innerText = `Mejorar a ${currentLevel.nextName} ($${currentLevel.upgradeCost})`;
        upgradeBtn.disabled = score < currentLevel.upgradeCost;
    } else {
        upgradeBtn.innerText = "¡Nivel máximo alcanzado!";
        upgradeBtn.disabled = true;
    }

    // Activar/Desactivar botones de la tienda según el dinero
    passives.forEach((passive, index) => {
        const btn = document.getElementById(`passive-${index}`);
        if (btn) {
            btn.disabled = score < passive.cost;
        }
    });
}

initGame();