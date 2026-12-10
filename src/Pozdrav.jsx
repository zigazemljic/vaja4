
import { useState, useEffect } from 'react';

function Pozdrav() {

  const [zdaj, setZdaj] = useState(new Date());

  useEffect(() => {

    const interval = setInterval(() => {
      setZdaj(new Date());
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  const ure = zdaj.getHours();

  const ureNiz = String(ure).padStart(2, "0");
  const minuteNiz = String(zdaj.getMinutes()).padStart(2, "0");
  const sekundeNiz = String(zdaj.getSeconds()).padStart(2, "0");

  const cas = `${ureNiz}:${minuteNiz}:${sekundeNiz}`;

  let pozdrav = "";

  if (ure < 12) {
    pozdrav = "Dobro jutro";
  } else if (ure < 18) {
    pozdrav = "Dober dan";
  } else {
    pozdrav = "Dober večer";
  }

  return (
    <p
      id="pozdrav-ura"
      style={{ fontSize: "1.2rem", fontWeight: "bold" }}
    >
      {pozdrav} - {cas}
    </p>
  );
}

export default Pozdrav;
