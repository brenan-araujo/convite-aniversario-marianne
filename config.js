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

  // Data e hora exata do evento no formato ISO-8601 (usada na contagem regressiva e no botão Salvar na Agenda)
  dataISO: "2027-03-20T19:30:00-03:00",

  // Data e horário formatados para exibição no convite
  dataFormatada: "20 de Março de 2027",
  diaSemana: "Sábado",
  horario: "19h30",

  // Local da celebração
  localNome: "Castelo dos Sonhos — Salão Real",
  endereco: "Av. das Rosas Encantadas, 1500 — Jardim Real",
  mapsUrl: "https://maps.google.com/?q=Salao+Real",

  // Número do WhatsApp para envio automático do RSVP (DDI + DDD + Número, apenas dígitos)
  whatsappNumero: "5511999999999",
  prazoRsvp: "10 de Março de 2027",

  // Traje recomendado
  dressCodeTitulo: "Traje Passeio Completo / Gala",
  dressCodeDescricao:
    "Sinta-se à vontade para brilhar em tons elegantes. Pedimos gentilmente que reservem o dourado e o azul-marinho real para a homenageada e a decoração da noite.",

  // Cronograma da noite
  programacao: [
    {
      horario: "19h30",
      titulo: "Recepção Real",
      descricao: "Boas-vindas no saguão iluminado à luz de velas, coquetel e registro de momentos."
    },
    {
      horario: "20h30",
      titulo: "Entrada da Princesa",
      descricao: "O momento mais aguardado da noite: a chegada triunfal de Marianne ao salão."
    },
    {
      horario: "21h15",
      titulo: "Jantar Encantado",
      descricao: "Banquete especial preparado para celebrar com familiares e grandes amigos."
    },
    {
      horario: "22h30",
      titulo: "Valsa & Baile sob as Estrelas",
      descricao: "Dança real, brinde comemorativo e pista iluminada até o último acorde."
    }
  ],

  // Seção de Presentes / PIX
  presentes: {
    titulo: "Mimos & Presentes",
    descricao:
      "Ter você celebrando este dia mágico já é o nosso maior tesouro. Caso deseje presentear Marianne com um mimo especial, deixamos algumas sugestões encantadoras:",
    pixChave: "marianne.convite@exemplo.com.br",
    pixBeneficiario: "Marianne — Aniversário Real",
    sugestoes: [
      "Joias delicadas ou acessórios dourados",
      "Perfumes florais ou kits de beleza",
      "Livros de fantasia e edição de colecionador",
      "Contribuição via PIX para a viagem dos sonhos"
    ]
  },

  // Mensagem final de encerramento
  mensagemFinal:
    "Sua presença é o maior presente e tornará este conto de fadas eternamente inesquecível.",

  // Música tema tocada ao abrir o selo dourado
  musicaUrl: "assets/musica-tema.mp3",
  musicaVolume: 0.45
};
