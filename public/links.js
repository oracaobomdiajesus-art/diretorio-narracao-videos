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
    titulo: "Notebooks (Colab)",
    icone: "🧪",
    links: [
      { nome: "Pasta Colab Notebooks", desc: "Drive · todos os notebooks", url: "https://drive.google.com/drive/folders/1ria_bZb6L7a9zr04PI4S1EkLc8A3H16r" },
      { nome: "⭐ youtube_srt_with_cookies", desc: "Legendas do YouTube (favorito)", url: "https://colab.research.google.com/drive/1RTj7ardBeuMUkEe7eE07hqJXn4M3vlgF" },
      { nome: "youtube_srt_with_cookies", desc: "Cópia · 26/08", url: "https://colab.research.google.com/drive/1ly4FurNf2ff7BYOQ2fSGw2bZdznoUseP" },
      { nome: "youtube_srt_simples", desc: "Legendas · 26/08", url: "https://colab.research.google.com/drive/18GtowgEPdtKkcmO8yzHXW50ha2cwHxbx" },
      { nome: "youtube_srt_simple", desc: "Legendas · 26/08", url: "https://colab.research.google.com/drive/1yKyAF0p1TIW7yhcs14uN61UkzEJafO53" },
      { nome: "youtube_srt_complete", desc: "Legendas · 26/08", url: "https://colab.research.google.com/drive/18fIxKjvuDyDTRiJQmE2Suc6gWl2vx3v5" },
      { nome: "youtube_srt_with_jump", desc: "Legendas · 26/08", url: "https://colab.research.google.com/drive/1nCpEvG1DVfkcB8RHlGJNCI2GCdq-qHYl" },
      { nome: "youtube_srt_auto", desc: "Legendas · 26/08", url: "https://colab.research.google.com/drive/1RDJlnK5L6MvDqP1u2i_Iuou4r5i893Po" },
      { nome: "youtube_srt_final2", desc: "Legendas · 26/08", url: "https://colab.research.google.com/drive/1rZxv84KTCkbT141nZx_5P3ygBzcLosWB" },
      { nome: "player_legendas", desc: "Player com legendas · 26/08", url: "https://colab.research.google.com/drive/11zIkq1K5hYUQw0x4pFIc0mqtRQQgNaad" },
      { nome: "match-cena-roteiro", desc: "Cenas x roteiro · 13/08", url: "https://colab.research.google.com/drive/1VhBjMWfNES-wmtARvaAT9NYe3RCfjjmD" },
      { nome: "transcrever_video", desc: "Transcrição · 03/08 (versão mais nova)", url: "https://colab.research.google.com/drive/1KUMMIYAv5iqEVFkzS_cOcfJOsAIZVOhR" },
      { nome: "transcrever_video", desc: "Transcrição · 03/08", url: "https://colab.research.google.com/drive/1HKWyZjJ9MHoXdhfFgztytI-RbT8z8CXH" },
      { nome: "transcrever_video-1", desc: "Transcrição · 03/08", url: "https://colab.research.google.com/drive/1gm_oR7mYSQ9y3vp75o7CXzovD0YlDp6R" },
      { nome: "transcrever_video", desc: "Transcrição · 03/08 (primeira)", url: "https://colab.research.google.com/drive/1mzl4MM8jt8aRzPWyROj6zTkupyON6qTH" },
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
