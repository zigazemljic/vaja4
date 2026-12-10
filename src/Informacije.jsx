
function Informacije() {
  return (
    <main className="vsebina">

      <h2 className="razdelek">Naslov</h2>
      <p>Plintovec 7b</p>
      <p>Spodnja Kungota</p>

      <h2 className="razdelek">Delovni čas</h2>

      <div className="tabela-okvir">
        <table className="tabela" border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>Dan</th>
              <th>Delovni čas</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Ponedeljek</td>
              <td>08:00 – 15:00</td>
            </tr>
            <tr>
              <td>Torek</td>
              <td>12:00 – 19:00</td>
            </tr>
            <tr>
              <td>Sreda</td>
              <td>08:00 – 15:00</td>
            </tr>
            <tr>
              <td>Četrtek</td>
              <td>12:00 – 19:00</td>
            </tr>
            <tr>
              <td>Petek</td>
              <td>08:00 – 15:00</td>
            </tr>
            <tr>
              <td>Sobota</td>
              <td>08:00 – 12:00 (po dogovoru)</td>
            </tr>
            <tr>
              <td>Nedelja in prazniki</td>
              <td className="pomembno">Zaprto</td>
            </tr>
          </tbody>
        </table>
      </div>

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
          defaultValue={10}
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
          defaultValue={25}
          min="1"
        />

        <br /><br />

        <button type="button" id="gumb-izracunaj">
          Izračunaj čas rasti
        </button>

        <p
          id="rezultat-izracuna"
          style={{
            fontWeight: "bold",
            marginTop: "10px",
            color: "#333"
          }}
        ></p>

      </div>

    </main>
  );
}

export default Informacije;
