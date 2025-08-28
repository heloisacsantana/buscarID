//Criação do JSON 

var json1 = `{
    "id": 1,
    "nome": "Heloisa",
    "sobrenome": "Campos",
    "cidade": "São Paulo",
    "pais": "Brasil",
    "telefone": "+55(11) 98765-4321",
    "email": "alunosenai@gmail.com",
    "imagem": "<img src='img/hello.jpg' width='200px'>",
    "link": "https://sabrinacarpenter.com"
}`

//Converter o texto STRING para JSON
var dados1 = JSON.parse(json1)

var link1 = `<a href="${dados1.link}">Visite nosso site</a>`;

//Front-End
function valor() {
    var identificador = document.getElementById('valorDigitado').value

    if(identificador == dados1.id) {
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('sobrenome').innerHTML = dados1.sobrenome
    document.getElementById('cidade').innerHTML = dados1.cidade
    document.getElementById('pais').innerHTML = dados1.pais
    document.getElementById('telefone').innerHTML = dados1.telefone
    document.getElementById('email').innerHTML = dados1.email
    document.getElementById('link').innerHTML = link1
} else {
    document.getElementById('erro').innerHTML = "Registro Inválido"
}
}

console.log(dados1)