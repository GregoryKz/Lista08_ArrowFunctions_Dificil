const executarOperacao =
  (
    numero1,
    numero2,
    operacao
  ) =>
    operacao(
      numero1,
      numero2
    );

const soma =
  (a, b) => a + b;

console.log(
  executarOperacao(
    10,
    20,
    soma
  )
);