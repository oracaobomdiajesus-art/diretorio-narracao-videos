// ============================================================
//  LISTA DE ATALHOS — edite aqui para mudar o painel.
//  Cada categoria tem um título, um ícone e uma lista de links.
//  Para adicionar um link, copie uma linha { ... } e troque
//  o nome, a descrição e o endereço (url).
// ============================================================
const PAINEL = [
  {
    titulo: "Projeto",
    icone: "📁",
    links: [
      { nome: "Pasta do projeto", desc: "Drive · Diretorio-Narracao-Videos", url: "https://drive.google.com/drive/folders/1hwF2F2n3AZn9lnpxK60yrwvGFv46_kgm" },
      { nome: "Rotina do canal", desc: "Drive · Rotina — Canal Narração Vídeos", url: "https://drive.google.com/drive/folders/17NOGuZuWRq4I8V61PoU8MIAy622jXfFK" },
      { nome: "Dark NH", desc: "Drive · Narração de Histórias", url: "https://drive.google.com/drive/folders/1lKZw6YEVZ1-aRyRrjXPDS5LRqzmKe09Q" },
      { nome: "Pendências", desc: "Google Docs · tarefas manuais", url: "https://docs.google.com/document/d/1jmdWQHGBecOaKGYABCo6UdyI1U7TqNFvnfeYyXQeVmQ/edit" },
      { nome: "Notion", desc: "Página do projeto", url: "https://app.notion.com/p/431c3f94085f81a292aefc095ae88852" },
      { nome: "GitHub", desc: "Código deste painel", url: "https://github.com/oracaobomdiajesus-art/diretorio-narracao-videos" },
    ],
  },
  {
    titulo: "Roteiro",
    icone: "✍️",
    links: [
      { nome: "Claude", desc: "Escrever e revisar histórias", url: "https://claude.ai" },
      { nome: "ChatGPT", desc: "Ideias e variações", url: "https://chatgpt.com" },
      { nome: "Google Docs", desc: "Novo documento", url: "https://docs.new" },
      { nome: "Google Trends", desc: "Temas em alta", url: "https://trends.google.com.br" },
    ],
  },
  {
    titulo: "Narração / voz",
    icone: "🎙️",
    links: [
      { nome: "ElevenLabs", desc: "Voz por IA", url: "https://elevenlabs.io/app" },
      { nome: "Audacity", desc: "Editar áudio (download)", url: "https://www.audacityteam.org" },
    ],
  },
  {
    titulo: "Imagens e trilhas",
    icone: "🎨",
    links: [
      { nome: "Canva", desc: "Thumbnails e artes", url: "https://www.canva.com" },
      { nome: "Pexels", desc: "Vídeos e fotos grátis", url: "https://www.pexels.com/pt-br/" },
      { nome: "Pixabay", desc: "Vídeos, fotos e músicas", url: "https://pixabay.com/pt/" },
      { nome: "Biblioteca de áudio", desc: "Músicas do YouTube", url: "https://www.youtube.com/audiolibrary" },
    ],
  },
  {
    titulo: "Edição",
    icone: "🎬",
    links: [
      { nome: "CapCut", desc: "Editor online", url: "https://www.capcut.com/editor" },
      { nome: "Canva Vídeo", desc: "Editar no Canva", url: "https://www.canva.com/pt_br/editor-de-video/" },
    ],
  },
  {
    titulo: "YouTube",
    icone: "▶️",
    links: [
      { nome: "YouTube Studio", desc: "Painel do canal", url: "https://studio.youtube.com" },
      { nome: "Enviar vídeo", desc: "Upload no Studio", url: "https://www.youtube.com/upload" },
      { nome: "YouTube", desc: "Ver o canal", url: "https://www.youtube.com" },
    ],
  },
];
