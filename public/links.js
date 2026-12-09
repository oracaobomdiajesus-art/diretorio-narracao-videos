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
    titulo: "Notebooks · legendas e transcrição",
    icone: "🧪",
    links: [
      { nome: "Pasta Colab Notebooks", desc: "Todos os notebooks no Drive", url: "https://drive.google.com/drive/folders/1ria_bZb6L7a9zr04PI4S1EkLc8A3H16r" },
      { nome: "Baixar legenda do YouTube", desc: "Cola o link e baixa a legenda pronta em SRT e TXT. Usa os cookies do Drive. Versão mais nova.", url: "https://colab.research.google.com/drive/1KUMMIYAv5iqEVFkzS_cOcfJOsAIZVOhR" },
      { nome: "Baixar legenda do YouTube (cópia)", desc: "Igual ao de cima, versão um pouco anterior.", url: "https://colab.research.google.com/drive/1HKWyZjJ9MHoXdhfFgztytI-RbT8z8CXH" },
      { nome: "Baixar legenda sem cookies", desc: "Baixa a legenda do YouTube em SRT e TXT, sem usar os cookies do Drive.", url: "https://colab.research.google.com/drive/1gm_oR7mYSQ9y3vp75o7CXzovD0YlDp6R" },
      { nome: "Transcrever áudio com IA", desc: "Para vídeo sem legenda: baixa só o áudio e transcreve com Whisper, gerando TXT e SRT.", url: "https://colab.research.google.com/drive/1mzl4MM8jt8aRzPWyROj6zTkupyON6qTH" },
      { nome: "Descrever cenas do Pixabay", desc: "Lê a planilha pixabay_stock, olha cada vídeo ou imagem e preenche tags e descrição da cena com IA.", url: "https://colab.research.google.com/drive/1VhBjMWfNES-wmtARvaAT9NYe3RCfjjmD" },
    ],
  },
  {
    titulo: "Notebooks · players de legenda",
    icone: "📺",
    links: [
      { nome: "⭐ YouTube + legenda (cookies)", desc: "Favorito. Usa os cookies do Drive e abre uma página só com a legenda e o link do vídeo.", url: "https://colab.research.google.com/drive/1RTj7ardBeuMUkEe7eE07hqJXn4M3vlgF" },
      { nome: "YouTube + legenda (cookies, cópia)", desc: "Cópia do favorito acima.", url: "https://colab.research.google.com/drive/1ly4FurNf2ff7BYOQ2fSGw2bZdznoUseP" },
      { nome: "Player em 3 idiomas", desc: "Legendas em português, inglês e espanhol, com play, pause, reiniciar e link do YouTube.", url: "https://colab.research.google.com/drive/11zIkq1K5hYUQw0x4pFIc0mqtRQQgNaad" },
      { nome: "Player com escolha de idioma", desc: "Baixa as legendas de cada idioma por link e deixa escolher o idioma no player. Abre no tablet.", url: "https://colab.research.google.com/drive/18GtowgEPdtKkcmO8yzHXW50ha2cwHxbx" },
      { nome: "Player completo", desc: "Baixa a legenda de um link, abre o vídeo e toca a legenda sincronizada. Abre no tablet.", url: "https://colab.research.google.com/drive/18fIxKjvuDyDTRiJQmE2Suc6gWl2vx3v5" },
      { nome: "YouTube com legenda gigante", desc: "Toca o YouTube usando os cookies do Drive e mostra a legenda bem grande.", url: "https://colab.research.google.com/drive/1yKyAF0p1TIW7yhcs14uN61UkzEJafO53" },
      { nome: "YouTube + legenda sincronizada", desc: "Versão marcada como \"Funciona!\": legenda sincronizada com o vídeo.", url: "https://colab.research.google.com/drive/1rZxv84KTCkbT141nZx_5P3ygBzcLosWB" },
      { nome: "Legendas passando sozinhas", desc: "Cola o SRT e as legendas vão passando na tela sozinhas.", url: "https://colab.research.google.com/drive/1RDJlnK5L6MvDqP1u2i_Iuou4r5i893Po" },
      { nome: "Legendas sozinhas + pular tempo", desc: "Igual ao anterior, mas deixa escolher em que minuto começar.", url: "https://colab.research.google.com/drive/1nCpEvG1DVfkcB8RHlGJNCI2GCdq-qHYl" },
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
