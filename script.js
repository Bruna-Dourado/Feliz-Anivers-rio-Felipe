// A pessoa para quem a mensagem é destinada
const nomeChefe = "Felipe";

// A mensagem de aniversário
const mensagem = `
    Feliz Aniversário, Felipe!
    Desejo que este novo ano seja repleto de muitas felicidades, saúde e sucesso.
    Que Deus continue te abençoando, guiando seus passos e te dando muita sabedoria.
    Obrigada por tudo e por todo apoio!
    🎉🥳🎂
`;

// Encontra o elemento 'div' no HTML com o ID 'mensagem-aniversario'
const divMensagem = document.getElementById("mensagem-aniversario");

// Cria um novo elemento 'pre' para manter a formatação da mensagem
const elementoMensagem = document.createElement("pre");

// Insere a mensagem de aniversário dentro do novo elemento 'pre'
elementoMensagem.textContent = mensagem;

// Adiciona o elemento com a mensagem dentro da div no HTML
divMensagem.appendChild(elementoMensagem);