const categorias = [
  "eletronicos",
  "casa",
  "eletronicos",
  "games",
  "casa"
];

const contador =
  categorias.reduce(
    (objeto, categoria) => {

      objeto[categoria] =
        (objeto[categoria] || 0) + 1;

      return objeto;

    },
    {}
  );

console.log(contador);