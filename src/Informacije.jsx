
import Kalkulator from './Kalkulator';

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

      <Kalkulator />

    </main>
  );
}

export default Informacije;
