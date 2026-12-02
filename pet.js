// ============================================================
// PET.JS — MODELO
//
//  TEM = ["nome", "fome", "energia", "felicidade"];
//  FAZ = ["alimentar", "brincar", "dormir" ];
//=============================================================

/**
 * Limitar os valores entre 0 e 100
 */
function limitar(valor) {
  return Math.max(0, Math.min(100, valor));
}

//CLASS
class Pet {
  //TEM
  constructor(id, nome) {
    this.id = id;
    this.nome = nome;
    this.fome = 40;
    this.energia = 70;
    this.felicidade = 60;
  }

  //FAZ
  alimentar = function () {
    if (this.fome === 0) {
      return this.nome + " não está com fome!";
    }
    this.fome = limitar(this.fome - 20);
    this.felicidade = limitar(this.felicidade + 5);
    return this.nome + " comeu!";
  };

  //brincar()
  brincar = function () {
    if (this.energia < 15) {
      return this.nome + " está cansado(a) demais para brincar!";
    }
    this.energia = limitar(this.energia - 15);
    this.felicidade = limitar(this.felicidade + 15);
    this.fome = limitar(this.fome - 10);
    return this.nome + " brincou!";
  };

  //dormir()
  dormir = function () {
    this.energia = limitar(this.energia + 30);
    this.fome = limitar(this.fome + 10);
    return this.nome + " dormiu!";
  };

  //Método que lê o estado
  humor() {
    if (this.fome >= 70) return "faminto";
    if (this.energia <= 20) return "cansado";
    if (this.felicidade >= 70) return "feliz";
    return "tranquilo";
  }
}
