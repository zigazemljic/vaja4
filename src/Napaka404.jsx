import { Link } from 'react-router-dom';

function Napaka404() {
  return (
    <main className="vsebina">
      <h1>404</h1>
      <h2>Stran ni bila najdena</h2>
      <p>Stran, ki jo iščete, ne obstaja.</p>

      <Link className="gumb" to="/">
        Nazaj na začetno stran
      </Link>
    </main>
  );
}

export default Napaka404;