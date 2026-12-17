import { Link } from 'react-router-dom';
import useStoritve from './useStoritve';

function Cenik() {

  const { storitve, nalaganje, napaka } = useStoritve();

  const kategorije = [...new Set(
    storitve.map(storitev => storitev.kategorija)
  )];

  return (
    <main className="vsebina">

      <h1>Cenik storitev</h1>

      {nalaganje && <p>Nalaganje cenika...</p>}

      {napaka && <p style={{ color: "red" }}>{napaka}</p>}

      {!nalaganje && !napaka && storitve.length === 0 && (
        <p>Trenutno ni storitev.</p>
      )}

      {!nalaganje && !napaka && kategorije.map(kategorija => (

        <section key={kategorija}>

          <h2 className="razdelek">{kategorija}</h2>

          <div className="tabela-okvir">

            <table className="tabela" cellPadding="12">

              <thead>
                <tr>
                  <th>Storitev</th>
                  <th>Trajanje</th>
                  <th>Cena</th>
                </tr>
              </thead>

              <tbody>

                {storitve
                  .filter(storitev => storitev.kategorija === kategorija)
                  .sort((a, b) => a.cena - b.cena)
                  .map(storitev => (

                    <tr key={storitev.id}>
                      <td>
                        <Link to={`/storitve/${storitev.id}`}>
                          {storitev.naziv}
                        </Link>
                      </td>

                      <td>{storitev.trajanje} min</td>

                      <td>{storitev.cena} €</td>
                    </tr>

                  ))}

              </tbody>

            </table>

          </div>

        </section>

      ))}

    </main>
  );
}

export default Cenik;