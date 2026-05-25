//PROJETOS

const projetos = {

    RIBAS: [
        "3PA","ANDRAMIL II","BOA AGUADA V","BOA VISTA","BOI PRETO",
        "CABECEIRA DO VEADO","CABECEIRA FUNDA","CASSUNUNGA",
        "COLORADO (F-H116)","CORREGO DA QUEIXADA","ESPINGARDA II",
        "FAZENDA BOM JARDIM","FAZENDA GEMA","FORMOSA (F-H156)",
        "FSW","IRACEMA I","ITAPORÃ","JO PORA (F-H114)","LAGEADO",
        "LAGOA COMPRIDA","LÚ PORÃ (F-H142)","MUTUM","NOVA BRILHANTE",
        "NOVA DA MATA","NOVA DOS MORROS","NSRA APARECIDA BORTOLETTO",
        "PERDIZES (F-H165)","PRATINHA","SAGRADA FAMILIA",
        "SANTA MONICA (I)","SANTO ANDRÉ","SÃO BENTO","SÃO FÉLIX",
        "SÃO GUILHERME (F-H183)","TIMBAI","VERDE MAR II"
    ],
    
    TRES_LAGOAS: [
         "RIO VERDE A", "SANTA CLARA II", "PONTAL", "LAGOA",
         "AROEIRA", "SANTO ANTONIO III", "GAMELEIRA", "RIO VERDE B",
         "NELORINHA", "ATLANTIDA", "COQUEIRINHO", "GIARDINO",
         "VALE DO GERIVÁ", "BRASILEIRA", "BOM JESUS", "PARAÍSO",
         "ÁGUA LIMPA", "ARIRANHA", "COLORADO II", "III", 
         "MILLENIUM", "SANTA LUZIA IV", "BARRA DO CEDRO", "RANCHO DO ROSÁRIO",
         "SÃO SEBASTIÃO", "JANDAIA", "SANTA IAZABEL", "FLOR DA SERRA",
         "CERRO AZUL", "GAIOTTO", "CURUCACA", "EMBAY",
         "SÃO JOSÉ III", "ARAÇATUBA", "MATÃO", "YACIMA",
         "SÃO FRANCISCO III"
    ]

};

//PERGUNTAS

const formularios = {

    "COLHEITA": [
        "Rede de energia elétrica?",
        "Presença de AAVC?",
        "Presença de experimentos?",
        "Ações/Outros?",
        "Ações/Outros?",
        "Ações/Outros?",
        "Ações/Outros?"
    ],

    "MVI": [
        "Aterro?",
        "Ponte?",
        "Ponto de módulo?",
        "Mata Burro?",
        "Passagem de Nível?",
        "Adequações de passagens?",
        "Ações/Outros?"
    ],

    "MVI - TRANSPORTE": [
      "Aterro?",
        "Ponte?",
        "Ponto de módulo?",
        "Mata Burro?",
        "Passagem de Nível?",
        "Adequações de passagens?",
        "Ações/Outros?"
    ],

    "LOGÍSTICA": [
        "Ações/Outros?",
        "Ações/Outros?",
        "Ações/Outros?"
    ],

    "LICENCIAMENTO AMBIENTAL": [
        "Informativo de corte para colheita?",
        "Ponto de captção cadastro (DURH)?",
        "Ponto de captção: CADASTRO ?",
        "Ponto de captção: EXCLUSÃO ?",
        "DOC: Contrução de ponte?",
        "DOC: Reforma de ponte?",
        "DOC: Contrução de aterro?",
        "DOC: Reforma de aterro?",
        "Demais Solicitações?"
    ],

    "MEIO AMBIENTE": [
        "AAVC (Area de alto valor de conservação)?",
        "Ações/Outros?"
    ],

    "SILVICULTURA": [
        "Necessidade de Roçada?",
        "Rede elétrica apresenta distanciamento inferior a 30M?",
        "Haverá fechamento de estradas com plantio?",
        "Ponto de captação atende a operação de silvicultura?",
        "CASO PONTO NÃO ATENDA: a segunda opção haverá necessidade de contrução de estacionamento?",
        "Plantio avançado em área de APP?",
        "Projeto apresenta Cercas danificadas?",
        "projeto apresenta Porteiras danificadas?"
    ],

    "NEGÓCIOS FLORESTAIS": [
        "Ações/Outros?",
        "Projeto apresenta cercas danificadas?",
        "Projeto apresenta porteiras danificadas?",
        "INFORMATIVO DE CORTE PARA COLHEITA: Necessario para áreas de mercado Pangeia, fundos e própria",
        "DAE: Extração de argila/Cascalho: Necessario para áreas de mercado Pangeia, fundos e própria"
    ],

    "SOCIOAMBIENTAL":[
        "Diálogo operacional?",
        "Retirar Apiário?",
        "Presença de cemitérios ou igrejas?",
        "Ações/Outros?"
    ],

    "SSQV": [
        "Avaliar entrada e saída de de projeto (TAPPERS)?",
        "Operação assistida?",
        "Ações/Outros?"
    ],

    "RC":[
        "Ações/Outros?"
    ],

    "PATRIMONIAL":[
        "Ações/Outros?"
    ],

    "PCP":[
        "Ações/Outros?",
        "Ações/Outros?"
    ]
}

// TROCAR PROJETOS

const localidade = document.getElementById("localidade");
const projeto = document.getElementById("projeto");

localidade.addEventListener("change", () => {
    projeto.innerHTML = "";

    const lista = projetos[localidade.value] || [];

    lista.forEach(item => {
        const option = document.createElement("option");

        option.value = item;
        option.textContent = item;

        projeto.appendChild(option);

    });
});

// GERAR FORMULÁRIOS

const formulariosDiv = document.getElementById("formularios");

for (let topico in formularios) {

    const card = document.createElement("div");
    card.className = "card";

    const titulo = document.createElement("h2");
    titulo.textContent = topico;

    card.appendChild(titulo);

    formularios[topico].forEach((pergunta, index) => {

        const perguntaDiv = document.createElement("div");
        perguntaDiv.className = "pergunta";

        perguntaDiv.innerHTML = `
<label>${pergunta}</label>
<div class="radio-group">
<label>
<input type="radio"

                 name="${topico}_${index}"

                 value="SIM">

          Sim
</label>
<label>
<input type="radio"

                 name="${topico}_${index}"

                 value="NÃO">

          Não
</label>
</div>
<div class="justificativa">
<textarea

          placeholder="Justificativa">
</textarea>
</div>

    `;

    const radios = perguntaDiv.querySelectorAll("input[type=radio]");

    const justificativa = perguntaDiv.querySelector(".justificativa");

    radios.forEach(radio => {

      radio.addEventListener("change", () => {

        if (radio.value === "SIM" && radio.checked) {

          justificativa.style.display = "block";

        } else {

          justificativa.style.display = "none";

        }

      });

    });

    card.appendChild(perguntaDiv);

  });

  formulariosDiv.appendChild(card);

}

// SALVAR FORMULÁRIO

function salvarFormulario() {

  const dados = {

    data: document.getElementById("data").value,

    localidade: document.getElementById("localidade").value,

    projeto: document.getElementById("projeto").value,

    responsavel: document.getElementById("responsavel").value,

    departamento: document.getElementById("departamento").value,

    funcao: document.getElementById("funcao").value

  };

  document.querySelectorAll(".pergunta").forEach((perguntaDiv, index) => {

    const pergunta = perguntaDiv.querySelector("label").innerText;

    const resposta = perguntaDiv.querySelector("input[type=radio]:checked");

    const justificativa = perguntaDiv.querySelector("textarea").value;

    dados[pergunta] = resposta ? resposta.value : "";

    dados[`${pergunta}_JUSTIFICATIVA`] = justificativa;

  });

  let formulariosSalvos =

    JSON.parse(localStorage.getItem("formularios")) || [];

  formulariosSalvos.push(dados);

  localStorage.setItem(

    "formularios",

    JSON.stringify(formulariosSalvos)

  );

  alert("Formulário salvo com sucesso!");

}

// EXPORTAR EXCEL

function exportarExcel() {

  const dados =

    JSON.parse(localStorage.getItem("formularios")) || [];

  if(dados.length === 0){

    alert("Nenhum formulário salvo.");

    return;

  }

  const worksheet =

    XLSX.utils.json_to_sheet(dados);

  const workbook =

    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(

    workbook,

    worksheet,

    "Formularios"

  );

  XLSX.writeFile(

    workbook,

    "formularios.xlsx"

  );

}

// PWA

if ("serviceWorker" in navigator) {

  navigator.serviceWorker.register("service-worker.js");
 
    }

    let deferredPrompt;
const installBtn =
 document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", e => {
 e.preventDefault();
 deferredPrompt = e;
 installBtn.style.display = "block";
});
installBtn.addEventListener("click", async () => {
 if (!deferredPrompt) return;
 deferredPrompt.prompt();
 const { outcome } =
   await deferredPrompt.userChoice;
 if (outcome === "accepted") {
   console.log("App instalado");
 }
 deferredPrompt = null;
 installBtn.style.display = "none";
});
