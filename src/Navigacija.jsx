import { Link } from 'react-router-dom';

function Navigacija() {
  return (
    <header className="glava">
      <table width="100%" border="0" cellPadding="10" cellSpacing="0">
        <tbody>
          <tr>
            <td align="left">
              <Link to="/" className="gumb">
                Frizerski Salon Tanja
              </Link>
            </td>

            <td align="right">
              <Link to="/">Domov</Link> |
              <Link to="/dejavnost">Dejavnosti</Link> |
              <Link to="/storitve">Storitve</Link> |
              <Link to="/cenik">Cenik</Link> |
              <Link to="/informacije">Informacije</Link> |
              <Link to="/kontakt">Kontakt</Link>
            </td>
          </tr>
        </tbody>
      </table>
    </header>
  );
}

export default Navigacija;