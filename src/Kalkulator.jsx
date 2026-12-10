
import { useState } from 'react';

function Kalkulator() {

  const [trenutna, setTrenutna] = useState(10);
  const [ciljna, setCiljna] = useState(25);
  const [rezultat, setRezultat] = useState("");

  function izracunaj() {

    const trenutnaDolzina = Number(trenutna);
    const ciljnaDolzina = Number(ciljna);

    if (
      isNaN(trenutnaDolzina) ||
      isNaN(ciljnaDolzina) ||
      trenutnaDolzina <= 0 ||
      ciljnaDolzina <= 0
    ) {
      setRezultat("Prosimo, vnesite veljavne številke večje od 0.");
      return;
    }

    if (trenutnaDolzina >= ciljnaDolzina) {
      setRezultat("Želena dolžina mora biti večja od trenutne dolžine!");
      return;
    }

    const razlikaCm = ciljnaDolzina - trenutnaDolzina;
    const potrebniMeseci = razlikaCm / 1.2;

    setRezultat(
      `Do želene dolžine potrebuješ približno ${potrebniMeseci.toFixed(1)} mesecev rasti.`
    );
  }

  return (
    <div
      className="kalkulator-okvir"
      style={{
        marginTop: "20px",
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "8px"
      }}
    >

      <h3>Kalkulator rasti las</h3>

      <p>
        Izračunaj, koliko časa potrebuješ do svoje sanjske dolžine frizure!
      </p>

      <label htmlFor="trenutna-dolzina">
        Trenutna dolžina las (v cm):
      </label>

      <br />

      <input
        type="number"
        id="trenutna-dolzina"
        value={trenutna}
        onChange={(e) => setTrenutna(e.target.value)}
        min="1"
      />

      <br /><br />

      <label htmlFor="ciljna-dolzina">
        Želena dolžina las (v cm):
      </label>

      <br />

      <input
        type="number"
        id="ciljna-dolzina"
        value={ciljna}
        onChange={(e) => setCiljna(e.target.value)}
        min="1"
      />

      <br /><br />

      <button
        type="button"
        id="gumb-izracunaj"
        onClick={izracunaj}
      >
        Izračunaj čas rasti
      </button>

      <p
        id="rezultat-izracuna"
        style={{
          fontWeight: "bold",
          marginTop: "10px",
          color: "#333"
        }}
      >
        {rezultat}
      </p>

    </div>
  );
}

export default Kalkulator;
