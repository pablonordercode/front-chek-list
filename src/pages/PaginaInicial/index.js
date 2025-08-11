import "./PgInicial.css";
import { Link } from "react-router-dom";

function PaginaInicial() {

  return (
    <div className="pagina-inici-container">
    <div className="containerDoH2">
    <h2 className="titulo-1-h2">
        Bem-vindo ao
    </h2>
    </div>
    
    <div className="containerDoH1">
    <h1 className="titulo-2-h1">
        CheckList / Digital
    </h1>
    </div>
    <div className="container01-links">
    <Link className="btn01" to="/cadastrar">Opções de cadastro</Link>
    <Link className="btn02" to="/login">Entrar</Link>
    </div>


<div className="paragraf">
        <p className="para01">Mantenha seus checklists sempre atualizados e organizados.</p>
      </div>

 
      <div className="cards-container">
        <div className="card">
        <h3>📊 Crie e gerencie seus checklists de forma rápida e intuitiva.</h3>
        </div>

        <div className="card">
          <h3>🔒 Seus dados protegidos e acessíveis a qualquer momento.</h3>
        </div>
      </div>
    </div>
  );
}

export default PaginaInicial;