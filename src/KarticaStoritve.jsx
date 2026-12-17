import { Link } from 'react-router-dom';

function KarticaStoritve({ storitev }) {

  return (
    <Link
      to={`/storitve/${storitev.id}`}
      className="kartica kartica-povezava"
    >

      <img
        src={storitev.slika}
        alt={storitev.naziv}
      />

      <h3>{storitev.naziv}</h3>

      <p>{storitev.opis}</p>

      <p>
        <strong>Kategorija:</strong> {storitev.kategorija}
      </p>

      <p>
        <strong>Cena:</strong> {storitev.cena} €
      </p>

      <p>
        <strong>Trajanje:</strong> {storitev.trajanje} min
      </p>

      {storitev.razpolozljivo ? (
        <p style={{ color: "green", fontWeight: "bold" }}>
          Prosta mesta: {storitev.prostaMesta}
        </p>
      ) : (
        <p style={{ color: "red", fontWeight: "bold" }}>
          Zasedeno
        </p>
      )}

      <span className="gumb">
        Več informacij
      </span>

    </Link>
  );
}

export default KarticaStoritve;