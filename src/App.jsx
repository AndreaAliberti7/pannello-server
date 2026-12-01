import "./App.css";
import { sistema, servers, avvisi } from "./dati";

import {
  contaPerStato,
  cpuMedia,
  piuLento,
  trovaServer
} from "./calcoli";

import Intestazione from "./Intestazione";
import Riepilogo from "./riepilogo";
import GrigliaServer from "./GrigliaServer";
import ServerInEvidenza from "./ServerInEvidenza";
import Avvisi from "./avvisi";

function App() {
  const online = servers.filter(s => s.online).length;

  const ok = contaPerStato(servers, "ok");
  const attenzione = contaPerStato(servers, "attenzione");
  const critici = contaPerStato(servers, "critico");
  const offline = contaPerStato(servers, "offline");

  const mediaCpu = cpuMedia(servers);
  const lento = piuLento(servers);

  const cercato = "db-01";
  const serverCercato = trovaServer(servers, cercato);

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />

      <Riepilogo
        ok={ok}
        attenzione={attenzione}
        critici={critici}
        offline={offline}
        mediaCpu={mediaCpu}
        lento={lento}
      />

      <GrigliaServer servers={servers} />

      <ServerInEvidenza
        cercato={cercato}
        server={serverCercato}
      />

      <Avvisi elenco={avvisi} />
    </div>
  );
}

export default App;