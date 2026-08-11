import Titulo from "./titulo";
import Mensagem from "./mensagem";
import Rodape from "./rodape";
import Hello from "./hello";

function Home() {
  return (
    <div>
      <Titulo />
      <Mensagem />

      <Hello nome="Julio" />
      <Hello nome="Maria" />
      <Hello nome="Pedro" />

      <Rodape />
    </div>
  );
}

export default Home;