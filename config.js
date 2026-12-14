/**
 * Configuração Central do Convite Real — Marianne
 * ------------------------------------------------
 * Edite os campos abaixo para personalizar data, horário, local,
 * número de WhatsApp para RSVP, cronograma e sugestões de presentes.
 * Este arquivo funciona diretamente via file:// ou servidor HTTP local.
 */
window.INVITE_CONFIG = {
  // Nome da aniversariante / homenageada
  nome: "Marianne",

  // Subtítulo exibido abaixo do nome (ex: "Meus 15 Anos", "Aniversário Real", "Uma Noite Encantada")
  subtitulo: "Uma Noite Encantada",

  // Frase poética de abertura (estilo conto de fadas)
  fraseAbertura:
    "Era uma vez um sonho guardado no coração que, em uma noite mágica, se torna realidade...",

  // Texto principal do convite antes do nome em destaque
  textoConvite:
    "Com imensa alegria, convidamos você e sua família para celebrar uma noite inesquecível de magia, música e encanto em homenagem à nossa princesa",

  // Data e hora exata do evento no formato ISO-8601 (usada na contagem regressiva)
  dataISO: "2027-03-20T20:00:00-03:00",

  // Data e horário formatados para exibição no convite
  dataFormatada: "20 de Março de 2027",
  diaSemana: "Sábado",
  horario: "20h",

  // Local da celebração
  localNome: "Castelo dos Sonhos — Salão Real",
  endereco: "Av. das Rosas Encantadas, 1500 — Jardim Real",
  mapsUrl: "https://maps.google.com/?q=Salao+Real",

  // Número do WhatsApp para envio automático do RSVP (DDI + DDD + Número, apenas dígitos)
  whatsappNumero: "556196751846",
  prazoRsvp: "10 de Fevereiro",

  // Traje recomendado
  dressCodeTitulo: "Traje Passeio Completo / Gala",
  dressCodeDescricao:
    "Tons sugeridos: vermelho, azul-marinho e branco.",
  dressCodeProibicao: "Proibido tons amarelados",

  // Seção de Presentes / PIX
  presentes: {
    titulo: "Mimos & Presentes",
    descricao:
      "Ter você celebrando este dia mágico já é o nosso maior tesouro. Caso deseje presentear Marianne com um mimo especial, confira a lista de sugestões:",
    pixChave: "08908012150",
    pixBeneficiario: "Enviar comprovante para o mesmo número de confirmação (WhatsApp: 61 9675-1846)",
    sugestoes: [
      "Roupas P / PP ou 34",
      "Tênis 36",
      "Joias prata",
      "Perfumes doces"
    ]
  },

  // Mensagem final de encerramento
  mensagemFinal:
    "Sua presença é o maior presente e tornará este conto de fadas eternamente inesquecível.",

  // Música tema tocada ao abrir o selo dourado
  musicaUrl: "assets/musica-tema.mp3",
  musicaVolume: 0.45
};
