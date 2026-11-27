const meu_email = "andredoriasantos07@gmail.com"


let formulario = document.getElementById("formContato")
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

formulario.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = document.getElementById("nomeContato").value.trim();
  const email = document.getElementById("emailContato").value.trim();
  const mensagem = document.getElementById("mensagemContato").value.trim();
  const feedback = document.getElementById("feedback");
  const assunto = document.getElementById("assuntoSelect").value;

  feedback.textContent = "";

  if (nome.length < 3) {
    feedback.className = "erro";
    feedback.textContent = "❌ Nome deve ter pelo menos 3 caracteres.";
    return;
  }

  if (email.indexOf("@") === -1) {
    feedback.className = "erro";
    feedback.textContent = "❌ E-mail inválido. Digite um e-mail válido.";
    return;
  }

  if (mensagem.length < 10) {
    feedback.className = "erro";
    feedback.textContent = "❌ Mensagem deve ter pelo menos 10 caracteres.";
    return;
  }

  const titulo = `Vim pelo seu portifólio e quero conversar com você André.`

  const corpo = [
    `Olá, André! Tudo bem?`,
    "",
    `Me chamo ${nome} e entro em contato referente a: ${assunto}.`,
    "",
    mensagem ? `Detalhes:\n${mensagem}` : "",
    "",
    "Aguardo seu retorno.",
    `Atenciosamente,`,
    nome
  ].join("\r\n");

  const mailtoUrl =
    `mailto:${encodeURIComponent(meu_email)}` +
    `?subject=${encodeURIComponent(titulo)}` +
    `&body=${encodeURIComponent(corpo)}`;





  feedback.className = "sucesso";
  feedback.textContent = "Abrindo seu e-mail... Finalize o envio no seu aplicativo ou webmail.";

  window.location.href = mailtoUrl;
  this.reset();

  setTimeout(() => {
    feedback.textContent = "";
    feedback.className = "";
  }, 4000);



})

document.addEventListener("DOMContentLoaded", () => {
  const secoes = document.querySelectorAll(".revelar");

  if (!("IntersectionObserver" in window)) {
    secoes.forEach((secao) => secao.classList.add("visivel"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          obs.unobserve(entrada.target); 
        }
      });
    },
    {
      threshold: 0.15, 
      rootMargin: "0px 0px -40px 0px"
    }
  );

  secoes.forEach((secao) => observador.observe(secao));
});