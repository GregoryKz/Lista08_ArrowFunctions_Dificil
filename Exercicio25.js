const criarMultiplicador =
  x =>
    y =>
      x * y;

const dobrar =
  criarMultiplicador(2);

console.log(
  dobrar(10)
);