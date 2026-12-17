import { useState, useEffect } from 'react';
import api from './api';

function useStoritve() {
  const [storitve, setStoritve] = useState([]);
  const [nalaganje, setNalaganje] = useState(true);
  const [napaka, setNapaka] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function pridobiStoritve() {
      try {
        const odgovor = await api.get('/storitve', {
          signal: controller.signal
        });

        if (!controller.signal.aborted) {
          setStoritve(odgovor.data);
        }

      } catch (error) {
        if (!controller.signal.aborted) {
          setNapaka('Napaka pri pridobivanju storitev.');
          console.error(error);
        }

      } finally {
        if (!controller.signal.aborted) {
          setNalaganje(false);
        }
      }
    }

    pridobiStoritve();

    return () => controller.abort();
  }, []);

  return { storitve, nalaganje, napaka };
}

export default useStoritve;