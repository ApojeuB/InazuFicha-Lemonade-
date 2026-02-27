document.getElementById("download").addEventListener("click", () => {
  const { jsPDF } = window.jspdf;

  const nome = document.getElementById("nome").value;
  const classe = document.getElementById("classe").value;
  const hp = document.getElementById("hp").value;
  const gp = document.getElementById("gp").value;
  const stamina = document.getElementById("stamina").value;
  const tecnicas = document.getElementById("tecnicas").value;

  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("Ficha de Personagem - Super Onze RPG", 20, 20);

  doc.setFontSize(12);
  doc.text(`Nome: ${nome}`, 20, 40);
  doc.text(`Classe / Posição: ${classe}`, 20, 50);
  doc.text(`HP: ${hp}`, 20, 60);
  doc.text(`GP: ${gp}`, 20, 70);
  doc.text(`Stamina: ${stamina}`, 20, 80);
  
  doc.text("Técnicas / Habilidades:", 20, 95);
  doc.text(tecnicas, 20, 105, { maxWidth: 160 });

  doc.save(`${nome}_Ficha_SuperOnje.pdf`);
});