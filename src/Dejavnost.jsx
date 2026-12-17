import Storitve from './Storitve';
function Dejavnost() {
  return (
    <main className="vsebina">

      <h2 className="razdelek">Moške frizure</h2>

      <ul className="seznam">
        <li>Klasično kratko striženje (Classic Cut): Brezčasna in urejena frizura, krajša ob straneh in zadaj ter nekoliko daljša na vrhu.</li>
        <li>Fade (Preliv): Zelo popularen stil, kjer se lasje ob straneh postopoma krajšajo od vrha glave proti koži.</li>
        <li>Undercut: Izrazito krajši ali obriti spodnji deli las, medtem ko so zgornji lasje bistveno daljši in počesani nazaj ali na stran.</li>
        <li>Moderni Crop: Kratka in teksturirana frizura s kratkim, ravno postriženim frufrujem naprej.</li>
      </ul>

      <figure className="slika">
        <img src="./frizura.jpg" alt="Moška frizura" />
        <figcaption>Slika: Moška Frizura.</figcaption>
      </figure>

      <h2 className="razdelek">Ženske frizure</h2>

      <ul className="seznam">
        <li>Bob in Lob (Long Bob): Elegantna in vsestranska kratka do srednje dolga pričeska z ravno ali rahlo postriženo linijo.</li>
        <li>Dolgi večplastni lasje (Layers): Striženje na več plasti, ki dolgim lasem doda volumen, gibanje in lahkotnost.</li>
        <li>Pixie frizura: Drzna, kratka in lahko vzdrževana mladostna frizura, ki lepo poudari obrazne poteze.</li>
        <li>Zavesasti frufru (Curtain Bangs): Priljubljen frufru, ki je na sredini razdeljen in mehko uokvirja obraz.</li>
      </ul>

      <figure className="slika">
        <img src="./frizura2.jpg" alt="Ženska frizura" />
        <figcaption>Slika: Ženska Frizura.</figcaption>
      </figure>

      <h2 className="razdelek">Barvanja</h2>

      <ul className="seznam">
        <li>Balayage: Tehnika ročnega nanašanja barve za ustvarjanje naravnega videza sončnih pramenov in mehkih prehodov.</li>
        <li>Klasični prameni (Folije): Tradicionalna tehnika svetlenja posameznih pramenov las od korenin do konic za večjo svetlost in kontrast.</li>
        <li>Enobarvno barvanje (Klasika): Celostni nanos ene barve za popolno prekrivanje narastka, sivih las ali osvežitev celotnega odtenka.</li>
        <li>Preliv / Toner (Gloss): Poltrajnostno barvanje, ki lasem povrne sijaj, izboljša ton in nevtralizira neželene rumene odtenke.</li>
      </ul>

      <Storitve omejitev={3} />

      <p className="opomba">
        Pri svojem delu uporabljamo preverjene profesionalne proizvode.
        Vse stvari naročujemo na{" "}
        <a
          href="https://www.trimuzijat.com/b2b-kategorizacija"
          target="_blank"
          rel="noopener noreferrer"
        >
          Frizerska oprema
        </a>.
      </p>

    </main>
  );
}

export default Dejavnost;
