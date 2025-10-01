// ----- LOGIN -----
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "123") {
      localStorage.setItem("user", username);
      window.location.href = "home.html";
    } else {
      document.getElementById("loginError").innerText = "Usuário ou senha inválidos!";
    }
  });
}

// ----- HOME -----
const userName = document.getElementById("userName");
const logoutBtn = document.getElementById("logoutBtn");
const timerDisplay = document.getElementById("timer");

let countdown;
let timeLeft = 60;

if (userName) {
  const user = localStorage.getItem("user");
  if (!user) {
    window.location.href = "index.html";
  } else {
    userName.textContent = user;
    startTimer();
  }
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    logout();
  });
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// ----- TEMPORIZADOR -----
function startTimer() {
  timeLeft = 60;
  timerDisplay.textContent = `Sessão expira em: ${timeLeft}s`;
  clearInterval(countdown);

  countdown = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Sessão expira em: ${timeLeft}s`;

    if (timeLeft <= 0) {
      logout();
    }
  }, 1000);
}

// Reinicia o timer em qualquer clique
document.addEventListener("click", () => {
  if (userName) {
    startTimer();
  }
});

// ----- BOTÕES DE STATUS -----
function checkStatus(code) {
  const resultado = document.getElementById("resultado");
  let mensagem = "";

  switch (code) {
    case 200:
      mensagem = "200 OK - O HTTP Status Code 200 (ou 200 OK) indica que a solicitação de um cliente ao servidor foi processada com sucesso.";
      break;
    case 201:
      mensagem = "201 Created - O código HTTP 201 Created é uma resposta de sucesso que indica que uma solicitação foi concluída com êxito e resultou na criação de um novo recurso no servidor.";
      break;
    case 400:
      mensagem = "400 Bad Request -Indica que o servidor não pode ou não irá processar a requisição devido a alguma coisa que foi entendida como um erro do cliente (por exemplo, sintaxe de requisição mal formada, enquadramento de mensagem de requisição inválida ou requisição de roteamento enganosa).";
      break;
    case 404:
      mensagem = "404 Not Found - Ocorre quando um servidor da web não consegue encontrar uma página ou recurso solicitado, indicando uma URL incorreta, uma página movida ou removida.";
      break;
    case 500:
      mensagem = "500 Internal Server Error - É uma mensagem de erro HTTP genérica que indica que o servidor web encontrou um problema inesperado ao tentar processar a sua solicitação.";
      break;
    default:
      mensagem = `Código ${code}`;
  }

  resultado.innerText = mensagem;
}
