function mostrarSenha() {
  const senha = document.getElementById("senha");

  if (senha.type === "password") {
    senha.type = "text";
  } else {
    senha.type = "password";
  }
}

function validarLogin() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const mensagem = document.getElementById("mensagem");

  if (usuario === "admin" && senha === "1234") {
    mensagem.style.color = "green";
    mensagem.textContent = "Login realizado com sucesso!";

    // limpa os campos
    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";

    // redireciona (simulado)
    setTimeout(() => {
      alert("Bem-vindo!");
    }, 500);

  } else {
    mensagem.style.color = "red";
    mensagem.textContent = "Usuário ou senha incorretos!";
  }

  return false;
}