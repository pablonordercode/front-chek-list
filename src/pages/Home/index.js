import React, { useState, useEffect } from "react";
import { FaInstagram, FaWhatsapp, FaHistory, FaInfoCircle, FaCarSide } from "react-icons/fa";
import { SiAwssecretsmanager } from "react-icons/si";
import Header from "../../components/Header";
import "./Home.css";
import Modal from 'react-modal';

// Configuração do modal para acessibilidade
Modal.setAppElement('#root');

function Home() {
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [redirectToGestao, setRedirectToGestao] = useState(false);
  
  // Senha correta (em produção, você deve usar algo mais seguro)
  const CORRECT_PASSWORD = "sms2025ana";

  const handleGestaoClick = (e) => {
    e.preventDefault(); // Previne o comportamento padrão do link
    setIsModalOpen(true);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setRedirectToGestao(true);
      setIsModalOpen(false);
    } else {
      setMessage("Senha incorreta!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Redireciona se a senha estiver correta
  useEffect(() => {
    if (redirectToGestao) {
      window.location.href = "/gestao";
    }
  }, [redirectToGestao]);

  // Função para buscar dados do backend a cada segundos
const fetchBackendData = async () => {
  try {
    const response = await fetch("https://checklist-veiculos.onrender.com/checklist/listarchecklist");
    const data = await response.json();
    console.log("Dados do backend:", data); // Removi a aspa dupla extra aqui
  } catch (error) {
    console.error("Erro ao buscar dados do backend:", error);
  }
};

  useEffect(() => {
    fetchBackendData();
    const intervalId = setInterval(fetchBackendData, 15000);

    return () => clearInterval(intervalId); 
  }, []);

  return (
    <div className="container-home-ckl">
      <Header />

      {message && <p className="message error">{message}</p>}

      <nav className="menu-home-ckl">
        <a href="/checklist">
          <FaCarSide className="icon-home-ckl" />
          Criar Check-List
        </a>

        <a href="/historico">
          <FaHistory className="icon-home-ckl" />
          Histórico
        </a>

        <a href="#" onClick={handleGestaoClick} className="btn-gestao-ckl">
          <SiAwssecretsmanager className="icon-home-ckl"/>
          Gestao
        </a>

        <a href="/importante">
          <FaInfoCircle className="icon-home-ckl" />
          Importância do Check-List
        </a>
      </nav>

      {/* Modal de senha */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        contentLabel="Modal de Senha"
        className="modal"
        overlayClassName="modal-overlay"
      >
        <div className="modal-content">
          <h2>Acesso à Gestão</h2>
          <p>Por favor, insira a senha para acessar a área de gestão:</p>
          
          <form onSubmit={handlePasswordSubmit}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite a senha"
              required
            />
            <div className="modal-buttons">
              <button type="submit">Acessar</button>
              <button type="button" onClick={() => setIsModalOpen(false)}>Cancelar</button>
            </div>
          </form>
        </div>
      </Modal>

      <footer className="footer-container-ckl">
        <div className="footer-content-ckl">
          <h2 className="footer-title-ckl">Gerenciamento de Checklists</h2>
          <p className="footer-description-ckl">A solução ideal para o controle de veículos</p>

          <div className="social-icons-ckl">
            <a href="#" className="social-icon instagram" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={24} />
            </a>
            <a href="#" className="social-icon whatsapp" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={24} />
            </a>
          </div>

          <p className="footer-rights-ckl">© {new Date().getFullYear()} Gerosoft - Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
