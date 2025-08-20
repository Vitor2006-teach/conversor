//(function () {
  //"use strict";

  const cotacoes = [
    { code: "BRL", pais: "Brasil", brl: 1 },
    { code: "USD", pais: "USA", brl: 5.42 },
    { code: "EUR", pais: "italia", brl: 5.8 },
    { code: "GBP", pais: "Reino Unido", brl: 6.8 },
    { code: "JPY", pais: "Japao", brl: 0.035 },
  ];

  const form = document.querySelector("form");
  const origem = document.querySelector("#origem");
  const destino = document.querySelector("#destino");
  const legenda = document.querySelector("#legenda");
  const resultado = document.querySelector("#resultado");
  const valor = document.querySelector("#valor");
  const btntroca = document.querySelector("#troca");
  const btnatualizarCotacao = document.querySelector("#atualizarCotacao");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  btnatualizarCotacao.addEventListener("click", () => {
    buscarCotacoes();
  });

  function converterParaCotacoes(rates) {
    console.log(code);
    for (const code of Object.keys(rates)) {
      console.log(code);
      const valorPorReal = rates[code];
    }
  }

  async function buscarCotacoes() {
    try {
      btnatualizarCotacao.textContent = "Atualizando...";
      const url = `https://api.frankfurter.dev/v1/base=${moedabase}`;
      const resposta = await fetch(url);

      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);

      const dados = await resposta.json();

      const novasCotacoes = converterParaCotacoes(dados.rates);
      btnatualizarCotacao.textContent = "Atualizar Cotações";
    } catch (error) {
      btnatualizarCotacao.textContent = "Atualizar Cotações";
    }
    const objeto = {
      userId: 1,
      id: 1,
      title:
        "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
      body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
    };
  }

  function atualizarCotacoes() {
    const origemAtual = origem.value;
    const destinoAtual = destino.value;

    origem.innerHTML = "";
    destino.innerHTML = "";

    cotacoes.forEach((cotacao) => {
      console.log(cotacao);
      const label = `${cotacao.code} - ${cotacao.pais}`;

      const option = document.createElement("option");
      option.value = cotacao.code;
      option.textContent = label;

      origem.appendChild(option);
      destino.appendChild(optionDestino);
    });
    origem.value = origemAtual ? origemAtual : "BRL";
    destino.value = destinoAtual ? destinoAtual : "USD";
  }


  atualizarCotacoes();
//})();
