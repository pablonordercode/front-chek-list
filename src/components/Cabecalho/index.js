import React from "react";
import "./Cabecalho.css"; 
import imageLogo from "../../public/logoCocal.png"; // Logo utilizada no cabeçalho

function Cabecalho() {
  return (
    <div className="cabecalho-cbc-01">
      <img src={imageLogo} alt="Logo" className="cabecalho-logo-cbc-01" />
    </div>
  );
}

export default Cabecalho;
