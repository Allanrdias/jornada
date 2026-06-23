// Lista de mensagens motivacionais sobre empatia e cooperação
const mensagens = [
    "Empatia é ouvir com o coração antes de responder com a boca.",
    "Cooperar é entender que juntos chegamos mais longe.",
    "Respeitar as diferenças é o primeiro passo para uma boa convivência.",
    "Quem ajuda o outro também cresce no processo.",
    "Trabalho em equipe transforma desafios em conquistas.",
    "Uma escuta atenta pode mudar o dia de alguém."
];

// Pega o botão e o parágrafo da mensagem no HTML, usando o "id" de cada um
const botao = document.getElementById("botaoMensagem");
const mensagem = document.getElementById("mensagem");

// Adiciona um "ouvinte de clique" no botão
// Toda vez que o botão for clicado, a função dentro do addEventListener é executada
botao.addEventListener("click", function () {
    // Escolhe um número aleatório entre 0 e o total de mensagens
    const indiceAleatorio = Math.floor(Math.random() * mensagens.length);

    // Mostra a mensagem escolhida dentro do parágrafo com id="mensagem"
    mensagem.textContent = mensagens[indiceAleatorio];
});
