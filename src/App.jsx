
function App() {
  return (
    <>
      <header className="glava">
        <table width="100%" border="0" cellPadding="10" cellSpacing="0">
          <tbody>
            <tr>
              <td align="left">
                <button
                  type="button"
                  onClick={() => window.location.hash = '/'}
                >
                  Frizerski Salon Tanja
                </button>
              </td>

              <td align="right">
                <a href="#/dejavnost">Dejavnosti</a> |{" "}
                <a href="#/informacije">Informacije</a> |{" "}
                <a href="#/kontakt">Kontakt</a>
              </td>
            </tr>
          </tbody>
        </table>
      </header>

      <main className="vsebina">
        <p
          id="pozdrav-ura"
          style={{ fontSize: "1.2rem", fontWeight: "bold" }}
        ></p>

        <section className="uvod">
          <h1>Frizerski salon Tanja</h1>

          <p>
            Frizerski salon Tanja je sodoben frizerski studio,
            ki ponuja profesionalne storitve striženja,
            barvanja in nege las.
          </p>

          <a className="gumb" href="#/dejavnost">
            Oglej si dejavnosti
          </a>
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
              Storitve salona so namenjene ženskam, moškim
              in otrokom vseh starosti, ki si želijo
              kakovostne nege las, sveže pričeske ali
              urejenega videza za posebne priložnosti.
            </p>
          </section>

          <section className="sklop">
            <h2>Naša dejavnost</h2>

            <figure className="slika">
              <img src="./frizura.jpg" alt="Moška frizura" />
              <figcaption>Slika: Moška frizura.</figcaption>
            </figure>
          </section>

        </section>
      </main>

      <footer className="noga">
        <p>© Frizerski salon Tanja</p>
      </footer>
    </>
  );
}

export default App;
