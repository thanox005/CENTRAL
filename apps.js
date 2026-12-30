// LISTA DE APPS DA CENTRAL. A ordem aqui é a ordem na tela.
// nome: o que aparece embaixo do ícone
// repo: link do repositório (o endereço do app é descoberto por ele)
// site: só preencha se o app abrir em outro endereço
// icone: imagem na pasta icones (ou deixe '' para usar a letra)
// Este arquivo é público no GitHub: não ponha aqui telas de adm.
// App novo do GitHub entra sozinho na Central. Para um nunca entrar, escreva o nome do repositório em IGNORAR, no fim.
const APPS = [
  { id: 'bolao',     nome: 'Bolão FC',  repo: 'https://github.com/thanox005/BOLAOFC',     site: '', icone: 'icones/bolao.png' },
  { id: 'profit',    nome: 'PROFIT',    repo: 'https://github.com/thanox005/PROFIT',      site: '', icone: 'icones/profit.png' },
  { id: 'rhcontrol', nome: 'RHCONTROL', repo: 'https://github.com/thanox005/RHCONTROL',   site: '', icone: 'icones/rhcontrol.png' },
  { id: 'carne',     nome: 'Carnê',     repo: 'https://github.com/thanox005/CARNEONLINE', site: '', icone: 'icones/carne.svg' },
  { id: 'memoria',   nome: 'Memória',   repo: 'https://github.com/thanox005/Jogo',        site: '', icone: 'icones/memoria.png' },
  { id: 'gestorxp',  nome: 'GESTORXP',  repo: 'https://github.com/thanox005/GESTORXP',    site: '', icone: 'icones/gestorxp.png' },
  { id: 'compras',   nome: 'COMPRAS',   repo: 'https://github.com/thanox005/COMPRAS',     site: '', icone: 'icones/compras.png' },
  { id: 'boleia',    nome: 'Boleia',    repo: 'https://github.com/thanox005/BOLEIA',      site: '', icone: 'icones/boleia.png' },
  { id: 'nutridiet', nome: 'NUTRIDIET', repo: 'https://github.com/thanox005/NUTRIDIET',   site: '', icone: 'icones/nutridiet.png' },
  { id: 'vale-a-pena', nome: 'Vale a pena?', repo: 'https://github.com/thanox005/VALEAPENA', site: '', icone: 'icones/vale-a-pena.svg' },
  { id: 'pedeai',    nome: 'Pedeaí',    repo: 'https://github.com/thanox005/pedeai',      site: '', icone: 'icones/pedeai.svg' },
];
// Repositórios que não entram sozinhos na Central.
const IGNORAR = ['CENTRAL', 'OCFAST', 'CATALOGO', 'ONCAMENTO', 'ADS', 'ADS-LAB', 'BOLAOFCTESTES', 'PROFITtestes', 'Profit3.7', 'P2P'];
