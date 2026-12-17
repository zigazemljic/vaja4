import { Routes, Route } from 'react-router-dom';

import Navigacija from './Navigacija';
import Noga from './Noga';
import Domov from './Domov';
import Dejavnost from './Dejavnost';
import Informacije from './Informacije';
import Kontakt from './Kontakt';
import PodrobnostiStoritve from './PodrobnostiStoritve';
import Ponudba from './Ponudba';
import Cenik from './Cenik';
import Napaka404 from './Napaka404';

function App() {
  return (
    <>
      <Navigacija />

      <Routes>
        <Route path="/" element={<Domov />} />
        <Route path="/dejavnost" element={<Dejavnost />} />
        <Route path="/informacije" element={<Informacije />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="/storitve/:id" element={<PodrobnostiStoritve />} />
        <Route path="/cenik" element={<Cenik />} />
        <Route path="/cenik" element={<Cenik />} />
        <Route path="*" element={<Napaka404 />} />
        <Route path="/storitve" element={<Ponudba />} />
      </Routes>

      <Noga />
    </>
  );
}

export default App;