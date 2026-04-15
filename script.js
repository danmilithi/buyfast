let valorGlobal = 0;

function informarDados() {
    let valor = document.getElementById("valor").value;
    let mensagem = document.getElementById("mensagem");

    if (valor === "" || valor <= 0) {
        mensagem.innerText = "Digite um valor válido!";
        return;
    }

    mensagem.innerText = "";
    valorGlobal = parseFloat(valor);

    document.getElementById("pixPanel").style.display = "none";
    document.getElementById("cartaoPanel").style.display = "none";
    document.getElementById("sucesso").innerText = "";

    let tipo = document.querySelector('input[name="pagamento"]:checked').value;

    if (tipo === "pix") {
        mostrarPix();
    } else {
        mostrarCartao();
    }
}

document.querySelectorAll('input[name="pagamento"]').forEach(radio => {
    radio.addEventListener("change", () => {
        document.getElementById("pixPanel").style.display = "none";
        document.getElementById("cartaoPanel").style.display = "none";
        document.getElementById("sucesso").innerText = "";
    });
});

function mostrarPix() {
    let total = valorGlobal * 0.9;

    document.getElementById("totalPix").innerText =
        "Total com desconto: R$ " + total.toFixed(2);

    document.getElementById("pixPanel").style.display = "block";
}

function mostrarCartao() {
    let select = document.getElementById("parcelas");
    select.innerHTML = "";

    for (let i = 1; i <= 5; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.text = i + "x";
        select.appendChild(option);
    }

    calcularParcelas();
    document.getElementById("cartaoPanel").style.display = "block";
}

function verificarCartao() {
    let numero = document.getElementById("numeroCartao").value.trim();
    let bandeira = document.getElementById("bandeira");
    let erro = document.getElementById("erroCartao");

    if (numero.startsWith("1234")) {
        bandeira.src = "https://img.icons8.com/color/48/visa.png";
        bandeira.style.display = "inline";
        erro.innerText = "";
    } 
    else if (numero.startsWith("4321")) {
        bandeira.src = "https://img.icons8.com/color/48/mastercard.png";
        bandeira.style.display = "inline";
        erro.innerText = "";
    } 
    else {
        bandeira.style.display = "none";
        erro.innerText = "Número de cartão inválido";
    }
}

function calcularParcelas() {
    let parcelas = document.getElementById("parcelas").value;
    let total = valorGlobal;

    if (parcelas == 4) {
        total *= 1.05;
    } else if (parcelas == 5) {
        total *= 1.10;
    }

    let valorParcela = total / parcelas;

    document.getElementById("totalCartao").innerText =
        `Total: R$ ${total.toFixed(2)} (${parcelas}x de R$ ${valorParcela.toFixed(2)})`;
}

function pagar() {
    document.getElementById("pixPanel").style.display = "none";
    document.getElementById("cartaoPanel").style.display = "none";
    document.getElementById("sucesso").innerText =
        "Pagamento realizado com sucesso!";
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("valor").addEventListener("input", atualizarValor);
});

function atualizarValor() {
    let valorInput = document.getElementById("valor");
    let valor = parseFloat(valorInput.value);

    if (isNaN(valor) || valor <= 0) return;

    valorGlobal = valor;

    let pixPanel = document.getElementById("pixPanel");
    let cartaoPanel = document.getElementById("cartaoPanel");

    if (pixPanel.style.display === "block") {
        let total = valorGlobal * 0.9;
        document.getElementById("totalPix").innerText =
            "Total com desconto: R$ " + total.toFixed(2);
    }

    if (cartaoPanel.style.display === "block") {
        calcularParcelas();
    }
}