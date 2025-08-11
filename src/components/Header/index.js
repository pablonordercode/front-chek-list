import React, { useEffect, useState, useCallback } from "react";
import "./Header.css"; // Arquivo CSS para estilização

function Header() {
  const [vigia, setVigia] = useState("Carregando...");
  const [motoristas, setMotoristas] = useState([]);

  // Dados fixos sobre o plantão
  const plantaoData = [
    { vigia: "Edilson", motoristas: ["Gonsalinho", "Pablo"] },
    { vigia: "Justino", motoristas: ["Marcinho", "Janiel"] },
    { vigia: "Novim", motoristas: ["Paulinho", "Pablo"] },
    { vigia: "João", motoristas: ["Alberto", "Janiel"] },
  ];

  // Função para determinar o plantão do dia considerando as 6h da manhã
  const getPlantaoDoDia = useCallback(() => {
    const agora = new Date();
    const hora = agora.getHours();

    // Se for antes das 6h, considera como dia anterior
    if (hora < 6) {
      agora.setDate(agora.getDate() - 1);
    }

    // Data de referência: 1º dia que o primeiro da lista assumiu
    const dataReferencia = new Date(2025, 0, 6); // 6 de janeiro de 2025
    const diffDias = Math.floor((agora - dataReferencia) / (1000 * 60 * 60 * 24));

    // Calcula índice do plantão (ciclando no array)
    const plantaoIndex =
      ((diffDias % plantaoData.length) + plantaoData.length) % plantaoData.length;

    return plantaoData[plantaoIndex];
  }, [plantaoData]);

  useEffect(() => {
    const plantaoDoDia = getPlantaoDoDia();
    setVigia(plantaoDoDia.vigia);
    setMotoristas(plantaoDoDia.motoristas);
  }, [getPlantaoDoDia]);

  return (
    <div className="header-top">
      <h1 className="heaer-h1">Plantão</h1>
      <p className="header-p">
        <strong>Vigia:</strong> {vigia}
      </p>
      <p className="header-p">
        <strong>Motoristas:</strong>{" "}
        {motoristas.length > 0 ? motoristas.join(", ") : "Não informado"}
      </p>
    </div>
  );
}

export default Header;
