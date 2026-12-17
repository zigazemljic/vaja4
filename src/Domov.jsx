import { Link } from 'react-router-dom';
import Pozdrav from './Pozdrav';

function Domov() {
  return (
    <main className="vsebina">

      <Pozdrav />

      <section className="uvod">
        <h1>Frizerski salon Tanja</h1>
        <p>
          Frizerski salon Tanja je sodoben frizerski studio,
          ki ponuja profesionalne storitve striženja,
          barvanja in nege las.
        </p>

        <Link className="gumb" to="/dejavnost">
          Oglej si dejavnosti
        </Link>
      </section>

      <section className="vsebinski-sklopi">

        <section className="sklop">
          <h2>Ime in kratek opis organizacije</h2>
          <p>
            Frizerski salon Tanja je sodoben frizerski studio,
            ki ponuja profesionalne storitve striženja,
            barvanja in nege las. Naš cilj je ustvarjanje
            modnih in obstojnih pričesk, ki poudarijo
            naravno lepoto vsake stranke.
          </p>
        </section>

        <section className="sklop">
          <h2>Komu je dejavnost namenjena?</h2>
          <p>
            Storitve salona so namenjene ženskam, moškim in
            otrokom vseh starosti, ki si želijo kakovostne
            nege las, sveže pričeske ali urejenega videza
            za posebne priložnosti.
          </p>
        </section>

        <section className="sklop">
          <h2>Naša dejavnost</h2>
          <figure className="slika">
            <img src="/frizura.jpg" alt="Moška frizura" />
            <figcaption>Slika: Moška frizura.</figcaption>
          </figure>
        </section>

      </section>

    </main>
  );
}

export default Domov;