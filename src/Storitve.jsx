import useStoritve from './useStoritve';
import KarticaStoritve from './KarticaStoritve';

function Storitve({ omejitev }) {

  const { storitve, nalaganje, napaka } = useStoritve();

  if (nalaganje) {
    return <p>Nalaganje storitev...</p>;
  }

  if (napaka) {
    return <p style={{ color: "red" }}>{napaka}</p>;
  }

  if (storitve.length === 0) {
    return <p>Trenutno ni storitev.</p>;
  }

  const prikazaneStoritve = omejitev
    ? storitve.slice(0, omejitev)
    : storitve;

  return (
    <div className="storitve-mreza">

      {prikazaneStoritve.map((storitev) => (
        <KarticaStoritve
          key={storitev.id}
          storitev={storitev}
        />
      ))}

    </div>
  );
}

export default Storitve;