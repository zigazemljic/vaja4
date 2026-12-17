
function Kontakt() {
  return (
    <main className="vsebina">

      <form className="obrazec" action="#" method="post">

        <p className="polje">
          <label htmlFor="ime">Ime in priimek:*</label>
          <br />
          <input
            type="text"
            id="ime"
            name="ime_priimek"
            required
            placeholder="Vnesite ime"
          />
        </p>

        <p className="polje">
          <label htmlFor="email">E-poštni naslov:*</label>
          <br />
          <input
            type="email"
            id="email"
            name="eposta"
            required
            placeholder="primer@domena.si"
          />
        </p>

        <p className="polje">
          <label htmlFor="sporocilo">Vaše sporočilo:*</label>
          <br />
          <textarea
            id="sporocilo"
            name="sporocilo"
            required
            placeholder="Napišite sporočilo..."
          ></textarea>
        </p>

        <p className="polje">
          <label htmlFor="razlog">Razlog za stik:*</label>
          <br />

          <select
            id="razlog"
            name="razlog_stika"
            required
            defaultValue=""
          >
            <option value="" disabled>
              -- Izberite razlog --
            </option>

            <option value="narocanje">
              Naročanje na termin
            </option>

            <option value="informacije">
              Splošne informacije ali cene
            </option>

            <option value="pohvala_pripomba">
              Pohvala ali pripomba
            </option>

            <option value="drugo">
              Drugo
            </option>
          </select>
        </p>

        <button className="gumb" type="submit">
          Pošlji
        </button>

      </form>

    </main>
  );
}

export default Kontakt;
