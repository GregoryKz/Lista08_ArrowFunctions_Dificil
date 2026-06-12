const temporizador = {

  contador: 0,

  iniciar() {

    setInterval(() => {

      this.contador++;

      console.log(
        this.contador
      );

    }, 1000);

  }

};

temporizador.iniciar();

/*
Arrow Function não cria
seu próprio this.

Ela utiliza o this
do método iniciar(),
mantendo a referência
ao objeto temporizador.
*/