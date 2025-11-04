let filme1 = {
    nome: "Minha Culpa",
    genero: "Romance"
}

let filme2 = {
    nome: "O Retorno de Akasa",
    genero: "Ação"
}

let filme3 = {
    nome: "Trem Infinito",
    genero: "Ação"
}

let filme4 = {
    nome: "Através da Minha Janela",
    genero: "Romance"
}

let filme5 = {
    nome: "Chucky",
    genero: "Terror"
}

let filme6 = {
    nome: "Hannibal",
    genero: "Terror"
}

let filme7 = {
    nome: "It: A Coisa",
    genero: "Terror"
}

let filme8 = {
    nome: "Pânico na Floresta",
    genero: "Terror"
}

let filme9 = {
    nome: "Invocação do Mal",
    genero: "Terror"
}

let filme10 = {
    nome: "Juntos e Misturados",
    genero: "Comédia"
}

let filmes = [filme1, filme2, filme3, filme4, filme5, filme6, filme7, filme8, filme9, filme10]
for(let i = 0; i < filmes.length; i++){
    console.log(filmes[i].nome + " - " + filmes[i].genero)
}



// === NÃO MODIFIQUE OU ADICIONE NADA ABAIXO ============
module.exports = { filme1, filme2, filme3, filme4, filme5, filme6, filme7, filme8, filme9, filme10 }
