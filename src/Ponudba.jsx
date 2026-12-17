import { useState } from 'react';
import useStoritve from './useStoritve';
import KarticaStoritve from './KarticaStoritve';

function Ponudba() {

  const { storitve, nalaganje, napaka } = useStoritve();

  const [iskanje, setIskanje] = useState('');
  const [kategorija, setKategorija] = useState('');
  const [minCena, setMinCena] = useState('');
  const [maxCena, setMaxCena] = useState('');
  const [razpolozljivost, setRazpolozljivost] = useState('');
  const [razvrscanje, setRazvrscanje] = useState('');

  // Pridobimo vse različne kategorije iz API-ja
  const kategorije = [...new Set(
    storitve.map(storitev => storitev.kategorija)
  )];

  // Filtriranje storitev
  const filtriraneStoritve = storitve.filter(storitev => {

    const ustrezaIskanju = storitev.naziv
      .toLowerCase()
      .includes(iskanje.trim().toLowerCase());

    const ustrezaKategoriji =
      kategorija === '' ||
      storitev.kategorija === kategorija;

    const ustrezaMinCeni =
      minCena === '' ||
      storitev.cena >= Number(minCena);

    const ustrezaMaxCeni =
      maxCena === '' ||
      storitev.cena <= Number(maxCena);

    const ustrezaRazpolozljivosti =
      razpolozljivost === '' ||
      (razpolozljivost === 'prosto' && storitev.razpolozljivo) ||
      (razpolozljivost === 'zasedeno' && !storitev.razpolozljivo);

    return (
      ustrezaIskanju &&
      ustrezaKategoriji &&
      ustrezaMinCeni &&
      ustrezaMaxCeni &&
      ustrezaRazpolozljivosti
    );
  });

  // Razvrščanje storitev
  filtriraneStoritve.sort((a, b) => {

    if (razvrscanje === 'naziv-asc') {
      return a.naziv.localeCompare(b.naziv, 'sl');
    }

    if (razvrscanje === 'naziv-desc') {
      return b.naziv.localeCompare(a.naziv, 'sl');
    }

    if (razvrscanje === 'cena-asc') {
      return a.cena - b.cena;
    }

    if (razvrscanje === 'cena-desc') {
      return b.cena - a.cena;
    }

    return 0;
  });

  // Ponastavitev vseh filtrov
  function ponastaviFiltre() {
    setIskanje('');
    setKategorija('');
    setMinCena('');
    setMaxCena('');
    setRazpolozljivost('');
    setRazvrscanje('');
  }

  return (
    <main className="vsebina">

      <h1>Naše storitve</h1>

      <div className="filtri">

        <div className="filter-polje">
          <label htmlFor="iskanje">Iskanje po nazivu</label>
          <input
            id="iskanje"
            type="text"
            placeholder="Poišči storitev..."
            value={iskanje}
            onChange={e => setIskanje(e.target.value)}
          />
        </div>

        <div className="filter-polje">
          <label htmlFor="kategorija">Kategorija</label>
          <select
            id="kategorija"
            value={kategorija}
            onChange={e => setKategorija(e.target.value)}
          >
            <option value="">Vse kategorije</option>

            {kategorije.map(kat => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}

          </select>
        </div>

        <div className="filter-polje">
          <label htmlFor="minCena">Najnižja cena (€)</label>
          <input
            id="minCena"
            type="number"
            min="0"
            value={minCena}
            onChange={e => setMinCena(e.target.value)}
            placeholder="0"
          />
        </div>

        <div className="filter-polje">
          <label htmlFor="maxCena">Najvišja cena (€)</label>
          <input
            id="maxCena"
            type="number"
            min="0"
            value={maxCena}
            onChange={e => setMaxCena(e.target.value)}
            placeholder="100"
          />
        </div>

        <div className="filter-polje">
          <label htmlFor="razpolozljivost">
            Razpoložljivost
          </label>

          <select
            id="razpolozljivost"
            value={razpolozljivost}
            onChange={e => setRazpolozljivost(e.target.value)}
          >
            <option value="">Vse storitve</option>
            <option value="prosto">Na voljo</option>
            <option value="zasedeno">Zasedeno</option>
          </select>
        </div>

        <div className="filter-polje">
          <label htmlFor="razvrscanje">Razvrščanje</label>

          <select
            id="razvrscanje"
            value={razvrscanje}
            onChange={e => setRazvrscanje(e.target.value)}
          >
            <option value="">Privzeto</option>
            <option value="naziv-asc">Naziv A–Ž</option>
            <option value="naziv-desc">Naziv Ž–A</option>
            <option value="cena-asc">Cena: naraščajoče</option>
            <option value="cena-desc">Cena: padajoče</option>
          </select>
        </div>

        <button
          className="gumb"
          type="button"
          onClick={ponastaviFiltre}
        >
          Ponastavi filtre
        </button>

      </div>

      {nalaganje && <p>Nalaganje storitev...</p>}

      {napaka && <p style={{ color: "red" }}>{napaka}</p>}

      {!nalaganje && !napaka && (
        <>
          <p>
            <strong>Najdenih rezultatov:</strong>{' '}
            {filtriraneStoritve.length}
          </p>

          {filtriraneStoritve.length === 0 ? (
            <p>Ni najdenih storitev.</p>
          ) : (
            <div className="storitve-mreza">

              {filtriraneStoritve.map(storitev => (
                <KarticaStoritve
                  key={storitev.id}
                  storitev={storitev}
                />
              ))}

            </div>
          )}
        </>
      )}

    </main>
  );
}

export default Ponudba;