// Constantes (elementos do DOM) — coloque no topo do seu arquivo back.js
const cepInput = document.getElementById('cep');
const logradouro = document.getElementById('logradouro');
const bairro = document.getElementById('bairro');
const localidade = document.getElementById('localidade');
const uf = document.getElementById('uf');
const msg = document.getElementById('msg');
const btnBuscar = document.getElementById('btnBuscar');

/* Função para limpar campos */
function limparCampos(){
logradouro.value = "";
bairro.value = "";
localidade.value = "";
uf.value = "";
msg.textContent = "";
}

/* Função principal - busca CEP na ViaCEP */
async function buscarCEP(){
const cep = (cepInput.value || "").replace(/\D/g, "");

// validação
if (cep.length !== 8){
msg.textContent = "Digite um CEP com oito dígitos (somente números).";
limparCampos();
return;
}

try{
const url = `https://viacep.com.br/ws/${cep}/json/`;
msg.textContent = "Buscando...";
const resp = await fetch(url);
const dados = await resp.json();

if (dados.erro){
limparCampos();
msg.textContent = "CEP não encontrado.";
return;
}

// Preencher campos (usar fallback para string vazia)
logradouro.value = dados.logradouro || "";
bairro.value = dados.bairro || "";
localidade.value = dados.localidade || dados.localidade || "";
uf.value = dados.uf || "";
msg.textContent = "Endereço preenchido!";
} catch(e){
limparCampos();
msg.textContent = "Erro ao buscar o CEP. Tente novamente.";
console.error(e);
}
}

/* Evento do botão */
btnBuscar.addEventListener('click', buscarCEP);

/* Permitir buscar pressionando Enter no campo CEP */
cepInput.addEventListener('keyup', function(e){
if (e.key === 'Enter') buscarCEP();
});