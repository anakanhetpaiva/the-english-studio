/* ============================================================
   The English Studio — JavaScript
   Funções: menu mobile, FAQ (acordeão), formulário WhatsApp
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Menu mobile ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('aberto');
      menuToggle.classList.toggle('ativo');
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('aberto');
        menuToggle.classList.remove('ativo');
      });
    });
  }

  /* ---------- FAQ — acordeão ---------- */
  document.querySelectorAll('.accordion__btn').forEach(botao => {
    botao.addEventListener('click', () => {
      const item = botao.parentElement;
      const estaAberto = item.classList.contains('ativo');

      // Fecha todos os itens
      document.querySelectorAll('.accordion__item').forEach(i => {
        i.classList.remove('ativo');
      });

      // Abre o item clicado (se não estava aberto)
      if (!estaAberto) {
        item.classList.add('ativo');
      }
    });
  });

  /* ---------- Formulário → WhatsApp ----------
     IMPORTANTE: troque o número abaixo pelo seu número real
     com código do país e DDD, sem espaços ou símbolos.
     Exemplo Brasil: 5511999998888
  */
  const NUMERO_WHATSAPP = '5524992177704';

  const form = document.getElementById('formAgendamento');
  if (form) {
    form.addEventListener('submit', (evento) => {
      evento.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const objetivo = document.getElementById('objetivo').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      let texto = `Olá, Ana Maria! Meu nome é *${nome}*.\n`;
      texto += `Gostaria de agendar uma *avaliação de nível* para: ${objetivo}.`;
      if (mensagem) {
        texto += `\n\n_${mensagem}_`;
      }

      const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- Sombra no cabeçalho ao rolar ---------- */
  const cabecalho = document.querySelector('.cabecalho');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40 && cabecalho) {
      cabecalho.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.10)';
    } else if (cabecalho) {
      cabecalho.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.05)';
    }
  });

});
