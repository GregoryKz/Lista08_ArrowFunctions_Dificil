const datas = [
  "15/06/2026",
  "20/12/2025"
];

const resultado =
  datas.map(data => {

    const [
      dia,
      mes,
      ano
    ] = data.split("/");

    return {
      dia,
      mes,
      ano
    };

  });

console.log(resultado);