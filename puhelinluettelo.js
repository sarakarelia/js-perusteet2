const readlineSync = require("readline-sync");
let luettelo = [];

// Hakee numeron taulukosta nimen perusteella
function haeNumero(taulukko, nimi) {
  for (let i = 0; i < taulukko.length; i++) {
    const henkilo = taulukko[i];
    if (henkilo.nimi === nimi) {
      return henkilo.numero;
    }
  }
  return "Ei löytynyt";
}

// Pääohjelma, joka käsittelee syötteet ja suorittaa toiminnot
while (true) {
  let valinta = readlineSync.question(
    "1: Lisää numero\n2: Hae numeroa\n3: Näytä kaikki numerot\n4: Lopeta\nSyötä toiminnon numero: \n",
  );

  if (valinta === "1") {
    let nimi = readlineSync.question("Syötä nimi: ");
    let numero = readlineSync.question("Syötä puhelinnumero: ");
    luettelo.push({ nimi: nimi, numero: numero });
    console.log("Numero lisätty\n");
  } else if (valinta === "2") {
    let haettavaNumero = readlineSync.question("Kenen numeroa etsit? ");
    let numero = haeNumero(luettelo, haettavaNumero);
    console.log(`${haettavaNumero}: ${numero}\n`);
  } else if (valinta === "3") {
    console.log("\nKaikki numerot:");
    for (let i = 0; i < luettelo.length; i++) {
      console.log(`${luettelo[i].nimi}: ${luettelo[i].numero}`);
    }
    console.log();
  } else if (valinta === "4") {
    console.log("Ohjelma lopetettu.");
    break;
  }
}
