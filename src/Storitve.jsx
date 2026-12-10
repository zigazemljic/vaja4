
const storitve = [
  {
    naziv: "Žensko striženje in fen",
    opis: "Umivanje las, nega, striženje in oblikovanje pričeske.",
    cena: "30 €",
    prostaMesta: 3
  },
  {
    naziv: "Moško klasično striženje",
    opis: "Hitro in natančno striženje s škarjami ali strojčkom.",
    cena: "18 €",
    prostaMesta: 5
  },
  {
    naziv: "Barvanje narastka",
    opis: "Barvanje z nežnimi barvami brez amoniaka in nega.",
    cena: "45 €",
    prostaMesta: 0
  },
  {
    naziv: "Prameni (Balayage)",
    opis: "Naravni prehodi svetlih pramenov z zaščito las.",
    cena: "75 €",
    prostaMesta: 1
  },
  {
    naziv: "Svečana večerna pričeska",
    opis: "Oblikovanje spete pričeske za posebne priložnosti.",
    cena: "40 €",
    prostaMesta: 2
  }
];

function Storitve() {
  return (
    <div id="seznam-storitev">

      {storitve.slice(0, 3).map((storitev) => (

        <div className="kartica" key={storitev.naziv}>

          <h3>{storitev.naziv}</h3>

          <p>{storitev.opis}</p>

          <p>
            <strong>Cena:</strong> {storitev.cena}
          </p>

          <p>
            {storitev.prostaMesta === 0 ? (
              <span style={{ color: "#d9534f", fontWeight: "bold" }}>
                Zasedeno
              </span>
            ) : (
              <span style={{ color: "#28a745", fontWeight: "bold" }}>
                Prosta mesta: {storitev.prostaMesta}
              </span>
            )}
          </p>

        </div>

      ))}

    </div>
  );
}

export default Storitve;
