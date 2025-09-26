
// Desafio 1: Extraia e imprima apenas o nome e a cidade do primeiro usuário usando destructuring.

const usuarios = [
  {
    nome: "Carlos",
    idade: 28,
    email: "carlos@exemplo.com",
    cidade: "São Paulo",
    interesses: ["Música", "Tecnologia", "Fotografia"]
  },
  {
    nome: "Beatriz",
    idade: 22,
    email: "beatriz@exemplo.com",
    cidade: "Rio de Janeiro",
    interesses: ["Viagens", "Leitura", "Cinema"]
  }
];

let [usuario] = usuarios;
//console.log(usuario.nome);
//console.log(usuario.cidade);

// Desafio 2: Crie um novo array `usuariosDoNorte`, cópia do original, 
// mas adicionando um novo usuário. 
// Use o spread operator. (Novo usuário: { nome: "Ana", cidade: "Manaus", ... })

const usuariosDoNorte = [...usuarios, 
{ nome: "Ana", 
  idade: 20,
  email: "aninha@exemplo.com",
  cidade: "Manaus",
  interesses: ["Jogos", "Gatos", "Culinária"]
}
];

//console.log(usuariosDoNorte);

// Desafio 3: Crie um novo objeto `beatrizAtualizada` com todas as infos originais, mas com o email "bia.dev@exemplo.com". Use o spread operator.

const beatrizAtualizada = {...usuarios };
beatrizAtualizada[1].email = "bia.dev@exemplo.com";
//console.log(beatrizAtualizada[1]);

// Desafio 4: Crie uma função `mostrarInteresses(usuario)` 
// que use destructuring no parâmetro para extrair `nome` e `interesses` e imprima uma frase com eles.

function mostrarInteresses({nome,interesses}){

  console.log(`O(A) ${nome} gosta muito de ${interesses}`);

}

mostrarInteresses(usuarios[0]);