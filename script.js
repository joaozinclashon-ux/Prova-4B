const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoMensagem = document.getElementById("mensagem");
const campoTelefone = document.getElementById("telefone");

const erroNome = document.getElementById("erro-nome");
const erroEmail = document.getElementById("erro-email");
const erroMensagem = document.getElementById("erro-mensagem");
const erroTelefone = document.getElementById("erro-telefone");

function definirErro(campo, elementoErro, mensagem) {
    elementoErro.textContent = mensagem;
    if (mensagem) {
        campo.classList.add("campo-invalido");
        return false;
    } else {
        campo.classList.remove("campo-invalido");
        return true;
    }
}

function validarNome() {
    const valor = campoNome.value.trim();
    if (valor.length < 3) {
        return definirErro(campoNome, erroNome, "O nome deve ter pelo menos 3 caracteres.");
    }
    return definirErro(campoNome, erroNome, "");
}

function validarEmail() {
    const valor = campoEmail.value.trim();
    const partes = valor.split("@");
    const temArrobaUnico = partes.length === 2 && partes[0].length > 0 && partes[1].length > 0;
    const temPontoNoDominio = temArrobaUnico && partes[1].includes(".") && !partes[1].startsWith(".") && !partes[1].endsWith(".");

    if (!temArrobaUnico || !temPontoNoDominio) {
        return definirErro(campoEmail, erroEmail, "Digite um e-mail válido contendo '@' e '.'.");
    }
    return definirErro(campoEmail, erroEmail, "");
}

function validarMensagem() {
    const valor = campoMensagem.value.trim();
    if (valor.length < 10 || valor.length > 300) {
        return definirErro(campoMensagem, erroMensagem, "A mensagem deve ter entre 10 e 300 caracteres.");
    }
    return definirErro(campoMensagem, erroMensagem, "");
}

function formatarTelefone(valor) {
    const digitos = valor.replace(/\D/g, "").slice(0, 11);
    if (digitos.length <= 2) {
        return digitos.length ? `(${digitos}` : "";
    }
    if (digitos.length <= 7) {
        return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
    }
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

function validarTelefone() {
    const valor = campoTelefone.value.trim();
    const padraoTelefone = /^\(\d{2}\) \d{5}-\d{4}$/;
    if (!padraoTelefone.test(valor)) {
        return definirErro(campoTelefone, erroTelefone, "Use o formato (99) 99999-9999.");
    }
    return definirErro(campoTelefone, erroTelefone, "");
}

campoNome.addEventListener("input", validarNome);
campoEmail.addEventListener("input", validarEmail);
campoMensagem.addEventListener("input", validarMensagem);
campoTelefone.addEventListener("input", function () {
    campoTelefone.value = formatarTelefone(campoTelefone.value);
    validarTelefone();
});

formulario.addEventListener("submit", function (event) {
    const nomeOk = validarNome();
    const emailOk = validarEmail();
    const mensagemOk = validarMensagem();
    const telefoneOk = validarTelefone();

    if (!nomeOk || !emailOk || !mensagemOk || !telefoneOk) {
        event.preventDefault();
        const primeiroInvalido = [
            { ok: nomeOk, el: campoNome },
            { ok: emailOk, el: campoEmail },
            { ok: mensagemOk, el: campoMensagem },
            { ok: telefoneOk, el: campoTelefone }
        ].find(item => !item.ok);

        if (primeiroInvalido) {
            primeiroInvalido.el.focus();
        }
    } else {
        event.preventDefault();
        alert("Formulário validado e enviado com sucesso!");
    }
});