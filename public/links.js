// ============================================================
//  LISTA DE ATALHOS — edite aqui para mudar o painel.
//  Cada categoria tem um título, um ícone e uma lista de links.
//  Para adicionar um link, copie uma linha { ... } e troque
//  o nome, a descrição e o endereço (url).
// ============================================================
const PAINEL = [
  {
    titulo: "Fluxo de produção (do roteiro ao vídeo)",
    icone: "🧭",
    links: [
      { passo: 1, nome: "Roteiro e texto", desc: "Escrever ou revisar a história no Claude.", url: "https://claude.ai" },
      { passo: 2, nome: "Narração", desc: "Gerar a voz por IA no ElevenLabs.", url: "https://elevenlabs.io/app" },
      { passo: 3, nome: "Legenda do YouTube / transcrição", desc: "Baixar a legenda pronta ou transcrever o áudio.", url: "https://colab.research.google.com/drive/KUMMIYAv5iqEVFkzS_cOcfJOsAIZVOhR" },
      { passo: 4, nome: "Banco de cenas Pixabay", desc: "Descrever vídeos e imagens do estoque com IA (tags e cena).", url: "https://colab.research.google.com/drive/1VhBjMWfNES-wmtARvaAT9NYe3RCfjjmD" },
      { passo: 5, nome: "Vídeo base com versículo", desc: "Monta o vídeo base com imagem e versículo.", url: "https://colab.research.google.com/drive/1Fmxr29KaoKZYjPxBaYfHsA7vqv9NAnB-" },
      { passo: 6, nome: "Gerar legenda multicolor", desc: "Classifica as palavras por cor e cria o arquivo .ass.", url: "https://colab.research.google.com/drive/1vCtT7CElialNll3VfuiejQjVZ2DUXptJ" },
      { passo: 7, nome: "Queimar legenda no vídeo", desc: "Aplica a legenda colorida (depois de revisar o .ass).", url: "https://colab.research.google.com/drive/1q4N4Pd4y5lj--qEVEEuTP-BtaZ6sGbsr" },
      { passo: 8, nome: "Publicar", desc: "Enviar no YouTube Studio.", url: "https://studio.youtube.com" },
    ],
  },
  {
    titulo: "Rotina e organização",
    icone: "✅",
    links: [
      { nome: "Planilha da Rotina", desc: "Tarefas do canal: Hoje, Desempenho e Programação.", url: "https://docs.google.com/spreadsheets/d/1oALEbaVRbBNEB9bH-M5uEdz1Q8PXLQXJS-1TLHjHe_E/edit" },
      { nome: "LEIA-ME da Rotina", desc: "Como instalar e usar o app de rotina.", url: "https://docs.google.com/document/d/11qLcDbYiB8XCwzL5LeLKuzJAzQhWXCdT6DL_xCznByw/edit" },
      { nome: "Lista oficial de 20 cores", desc: "As cores das classes gramaticais da legenda (Bíblia Poliglota).", url: "https://docs.google.com/document/d/18HSnN5HuBMCv56Fpart04N8G6MZbnE7tBlEAblWQmyY/edit" },
      { nome: "Central de decisão de cores", desc: "Página para decidir as cores de cada classe gramatical. Ainda não está hospedada: falta publicar e colocar o link aqui.", pendente: true },
    ],
  },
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
    titulo: "Notebooks · banco de cenas Pixabay",
    icone: "🖼️",
    links: [
      { nome: "Pasta dos notebooks do projeto", desc: "Drive · pasta notebooks (legenda, Bíblia, Pixabay).", url: "https://drive.google.com/drive/folders/1AYHaL3K_EPxKcngdgMa6m7NMR5Q4u9wl" },
      { nome: "Descrever imagens (pixabay-image-descriptions)", desc: "Preenche tags e descrição das imagens do estoque com IA.", url: "https://colab.research.google.com/drive/1AI3CVW0jQRXZmFSCeIfucMJ6iivlbpKH" },
      { nome: "Descrever vídeos (pixabay-video-descriptions)", desc: "Preenche tags e descrição dos vídeos do estoque com IA.", url: "https://colab.research.google.com/drive/1kTeZ-5xzRGSVs4xYosQdfhrRoEklT8tw" },
      { nome: "Semear estoque de imagens", desc: "Busca imagens no Pixabay para eventos bíblicos sem cobertura.", url: "https://colab.research.google.com/drive/1zgRcD46bqcLj74ohKWud2RXAdpfJduZk" },
      { nome: "Semear estoque · Bíblia completa", desc: "Mesma lógica, para rodar a Bíblia inteira de uma vez.", url: "https://colab.research.google.com/drive/1iQyd1yZysG9AI9b8CXJjN35LdRzq8-OI" },
    ],
  },
  {
    titulo: "Notebooks · legenda multicolor",
    icone: "🌈",
    links: [
      { nome: "Gerar legenda multicolor", desc: "5 idiomas: classifica cada palavra por cor e gera o .ass.", url: "https://colab.research.google.com/drive/1vCtT7CElialNll3VfuiejQjVZ2DUXptJ" },
      { nome: "Gerar legenda multicolor · chinês", desc: "Versão com 6 idiomas (inclui chinês).", url: "https://colab.research.google.com/drive/1wLFG-1jW8KrW-21CafX5oRhHTTJpVNha" },
      { nome: "Queimar legenda multicolor", desc: "Serve para as duas versões; grava o vídeo final.", url: "https://colab.research.google.com/drive/1q4N4Pd4y5lj--qEVEEuTP-BtaZ6sGbsr" },
      { nome: "Vídeo base com imagem e versículo", desc: "Cria o vídeo de fundo antes de queimar a legenda.", url: "https://colab.research.google.com/drive/1Fmxr29KaoKZYjPxBaYfHsA7vqv9NAnB-" },
    ],
  },
  {
    titulo: "Manutenção",
    icone: "🔧",
    links: [
      { nome: "Sincronizar GitHub → Drive", desc: "Rode sempre que o repositório mudar, para o Drive não ficar com código velho.", url: "https://colab.research.google.com/drive/1M7qJ4lZyMWpkCPDCjUU6KWYoRtozW_Pn" },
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
