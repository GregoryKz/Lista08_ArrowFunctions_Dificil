const alunos = [
  {
    nome: "Ana",
    notas: [8, 9, 10]
  },
  {
    nome: "Carlos",
    notas: [6, 7, 8]
  }
];

const medias =
  alunos.map(aluno => {

    const media =
      aluno.notas.reduce(
        (soma, nota) =>
          soma + nota,
        0
      ) / aluno.notas.length;

    return {
      nome: aluno.nome,
      media
    };

  });

console.log(medias);