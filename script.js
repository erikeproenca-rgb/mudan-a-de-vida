// Banco de dados dos flashcards (Informações para mudar de vida)
const cardsData = [
    {
        front: "A Regra dos 2 Minutos",
        back: "Se uma tarefa leva menos de dois minutos para ser feita, faça-a imediatamente. Isso evita a procrastinação acumulada."
    },
    {
        front: "Efeito Composto",
        back: "Pequenas melhorias diárias de 1% geram resultados gigantescos a longo prazo. Consistência vence a intensidade."
    },
    {
        front: "Mentalidade de Crescimento",
        back: "Enxergue falhas como aprendizado, não como definição de quem você é. O esforço desenvolve a inteligência."
    },
    {
        front: "Foco Prático",
        back: "Pare de tentar abraçar o mundo. Escolha apenas UMA grande meta por trimestre e coloque toda a sua energia nela."
    },
    {
        front: "Ambiente Contaminado",
        back: "Seu ambiente molda seus hábitos. Se quer mudar, mude o que está ao seu redor (redes sociais, pessoas, organização do quarto)."
    },
    {
        front: "A Lei do Movimento",
        back: "A motivação não gera a ação; é a AÇÃO que gera a motivação. Comece sem vontade, o ritmo vem depois."
    }
];

let currentIndex = 0;

const flashcard = document.getElementById('flashcard');
const cardFront = document.getElementById('card-front');
const cardBack = document.getElementById('card-back');
const nextBtn = document.getElementById('next-btn');

// Função para carregar o card atual
function loadCard() {
    flashcard.classList.remove('flip'); // Garante que o card comece virado para a frente
    
    // Espera o efeito de desvirar acabar para mudar o texto
    setTimeout(() => {
        cardFront.innerText = cardsData[currentIndex].front;
        cardBack.innerText = cardsData[currentIndex].back;
    }, 200);
}

// Evento para virar o cartão ao clicar
flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flip');
});

// Evento para passar para o próximo cartão
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cardsData.length; // Cicla entre os cards
    loadCard();
});

// Inicializa o primeiro card
loadCard();