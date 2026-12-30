// Vitrine: a pessoa escolhe a tela e o aparelho. Sem este arquivo, a página mostra só a primeira tela.
const telas = {
  painel: ['Painel do dia', 'Ao abrir, você já vê os serviços de hoje, os pagamentos para lembrar e quanto entrou no mês.'],
  orcamento: ['Orçamento', 'Escolha o cliente e os itens. O total, o desconto e as parcelas são calculados para você.'],
  pdf: ['PDF para o cliente', 'Sai com a sua logo, a sua cor e o QR Code do Pix. É o mesmo no computador e no celular.'],
  agenda: ['Agenda', 'Serviços e visitas com dia e hora. A ordem de serviço sai sem os valores, para quem vai executar.'],
  fiados: ['Fiados', 'Quem ficou de pagar, quanto e quando. O lembrete já vai escrito para o WhatsApp.'],
  mensalidades: ['Mensalidades', 'Para quem paga todo mês: a cobrança é criada sozinha perto do vencimento.'],
  relatorios: ['Relatórios', 'Quanto você orçou, quanto foi aprovado e o seu lucro, mês a mês.'],
};
const vitrine = document.querySelector('.vitrine'), moldura = vitrine.querySelector('.moldura'), imagem = moldura.querySelector('img');
const legenda = vitrine.querySelector('.legenda');
let tela = 'painel', aparelho = matchMedia('(max-width: 760px)').matches ? 'cel' : 'pc';

function mostrar() {
  const [nome, texto] = telas[tela], pdf = tela === 'pdf';
  imagem.src = pdf ? 'img/pdf.png' : `img/${aparelho}-${tela}.png`;
  imagem.alt = pdf ? 'Orçamento em PDF, com itens, valor total e QR Code do Pix' : `Tela ${nome} no ${aparelho === 'pc' ? 'computador' : 'celular'}`;
  moldura.className = 'moldura ' + (pdf ? 'papel' : aparelho);
  legenda.textContent = texto;
  for (const b of vitrine.querySelectorAll('[data-tela]')) b.setAttribute('aria-pressed', b.dataset.tela === tela);
  for (const b of vitrine.querySelectorAll('[data-aparelho]')) b.setAttribute('aria-pressed', b.dataset.aparelho === aparelho);
}
vitrine.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.tela) tela = b.dataset.tela;
  else { aparelho = b.dataset.aparelho; if (tela === 'pdf') tela = 'orcamento'; }
  mostrar();
});
vitrine.classList.add('viva');
mostrar();
