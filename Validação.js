const senhaDigitado = document.getElementById("senha");
let mensagem = document.getElementById("mensagem");

senhaDigitado.addEventListener("input", function () {
  let senhaDigitado = this.value;
  let valido = true;

  if (!/[A-Z]/.test(senhaDigitado)) {
    mensagem.textContent = "Deve conter Maiúsculo";
    mensagem.style.color = "red";
  } else {
    mensagem.textContent = "Senha Valida!";
    mensagem.style.color = "green";
    valido = false;
  }

  if (!/[a-z]/.test(senhaDigitado)) {
    mensagem.textContent = "Deve conter minuscula";
    mensagem.style.color = "red";
  }

  if (!/[0-9]/.test(senhaDigitado)) {
    mensagem.textContent = "Ao menos um numero";
    mensagem.style.color = "green";
    valido = false;
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':\\|,.<>\/?~]/.test(senhaDigitado)) {
    mensagem.textContent = "Deve conter um caracter especial";
    mensagem.color = "red";
    valido = false;
  }

  if (senhaDigitado.length < 8) {
    mensagem.textContent = "mínimo 8 caracteres";
    mensagem.style.color = "green";
    valido = false;
  }
});
