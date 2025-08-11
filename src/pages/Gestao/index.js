import React, { useState } from "react";
import { FaHistory, FaUserCog, FaInstagram, FaWhatsapp, FaHome } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import "./Gestao.css";
import imgLogo from "../../public/logoHeader.png";

const Gestao = () => {
  const [flashMessage, setFlashMessage] = useState("");
  const navigate = useNavigate();

  const handleButtonClick = (path, mensagem) => {
    setFlashMessage(mensagem);
    setTimeout(() => {
      setFlashMessage("");
      navigate(path); // Navegação interna sem reload
    }, 1000);
  };

  return (
    <div className="gestao-container-01">
      {/* Voltar para home */}
      <Link className="voltar-homeee-01" to="/home">
        <FaHome />
      </Link>

      {/* Header */}
      <header className="header-01">
        <Link to="/home" className="header-link-01">
          <img src={imgLogo} alt="Voltar para Home" className="header-logo-01" />
          <h4>S.M.Saude:</h4>
          <h3>Ana Amelia</h3>
        </Link>
      </header>

      {/* Flash Message */}
      {flashMessage && <div className="flash-message-01">{flashMessage}</div>}

      {/* Botões de navegação */}
      <div className="button-container-01">
        <button
          className="navigation-button-01"
          onClick={() =>
            handleButtonClick("/histgestao", "Redirecionando para o Histórico")
          }
        >
          <FaHistory style={{ marginRight: "10px" }} />
          Histórico
        </button>
        <button
          className="navigation-button-01"
          onClick={() =>
            handleButtonClick(
              "/gestaodemotorista",
              "Redirecionando para Gestão de Motorista"
            )
          }
        >
          <FaUserCog style={{ marginRight: "10px" }} />
          Gestão de Motorista
        </button>
      </div>

      {/* Footer */}
      <div className="fot-footer-01">
        <footer className="footer-cont-01">
          <div className="footer-conte-01">
            <h2 className="footer-tit-01">Gerenciamento de Checklists</h2>
            <p className="footer-descrip-01">A solução ideal para o controle de veículos</p>

            <div className="social-icons-01">
              <a
                href="https://instagram.com/seuInstagram"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon instagram"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="https://wa.me/seuNumero"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon whatsapp"
              >
                <FaWhatsapp size={24} />
              </a>
            </div>

            <p className="footer-rights-01">
              © {new Date().getFullYear()} Gerosoft - Todos os direitos reservados.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Gestao;
