import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from './api';

function PodrobnostiStoritve() {

  const { id } = useParams();

  return <Podrobnosti key={id} id={id} />;
}

function Podrobnosti({ id }) {

  const [storitev, setStoritev] = useState(null);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState('');

  useEffect(() => {

    const controller = new AbortController();

    async function pridobiStoritev() {

      try {

        const odgovor = await api.get(
          `/storitve/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );

        if (!controller.signal.aborted) {
          setStoritev(odgovor.data);
        }

      } catch (error) {

        if (!controller.signal.aborted) {

          if (error.response?.status === 404) {
            setNapaka('Zahtevana storitev ne obstaja.');
          } else {
            setNapaka('Napaka pri pridobivanju storitve.');
          }

        }

      } finally {

        if (!controller.signal.aborted) {
          setNalaganje(false);
        }

      }
    }

    pridobiStoritev();

    return () => controller.abort();

  }, [id]);

  if (nalaganje) {
    return (
      <main className="vsebina">
        <p>Nalaganje storitve...</p>
      </main>
    );
  }

  if (napaka || !storitev) {
    return (
      <main className="vsebina">
        <h2>{napaka || 'Storitev ni bila najdena.'}</h2>

        <Link className="gumb" to="/storitve">
          Nazaj na storitve
        </Link>
      </main>
    );
  }

  return (
    <main className="vsebina">

      <Link className="gumb" to="/storitve">
        Nazaj na storitve
      </Link>

      <div className="podrobnosti">

        <img
          src={storitev.slika}
          alt={storitev.naziv}
        />

        <div>

          <h1>{storitev.naziv}</h1>

          <p>{storitev.opis}</p>

          <p>
            <strong>ID:</strong> {storitev.id}
          </p>

          <p>
            <strong>Kategorija:</strong> {storitev.kategorija}
          </p>

          <p>
            <strong>Cena:</strong> {storitev.cena} €
          </p>

          <p>
            <strong>Trajanje:</strong> {storitev.trajanje} minut
          </p>

          <p>
            <strong>Prosta mesta:</strong> {storitev.prostaMesta}
          </p>

          <p>
            <strong>Razpoložljivost:</strong>{' '}

            <span style={{
              color: storitev.razpolozljivo ? "green" : "red"
            }}>
              {storitev.razpolozljivo ? "Na voljo" : "Zasedeno"}
            </span>
          </p>

        </div>

      </div>

    </main>
  );
}

export default PodrobnostiStoritve;