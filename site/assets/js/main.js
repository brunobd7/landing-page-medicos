/* Monta o conteúdo das páginas a partir de assets/js/dados.js.
   Não é preciso editar este arquivo para trocar textos ou dados. */
(function () {
  'use strict';
  var S = window.SITE;
  if (!S) return;
  var C = S.contato || {};
  var P = S.profissionais || [];

  // ---------- utilidades ----------
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function digitos(v) { return String(v || '').replace(/\D/g, ''); }
  function waHref() {
    return 'https://wa.me/' + digitos(C.whatsappNumero) + '?text=' + encodeURIComponent(C.mensagemWhatsApp || '');
  }
  function mapsHref(end, url) { if (url) return url; return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(end); }
  function $(sel) { return document.querySelector(sel); }
  function all(sel, fn) { document.querySelectorAll(sel).forEach(fn); }
  function render(sel, html) { var el = $(sel); if (el) el.innerHTML = html; }
  function porId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function registro(p) {
    return [p.titulo, p.crm, p.rqe ? 'RQE ' + p.rqe : ''].filter(Boolean).join(' | ');
  }

  var I = {
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.9 7.4c.2-.3.5-.4.8-.4h.5c.2 0 .4.1.5.4l.9 2c.1.3.1.5-.1.7l-.6.7c-.1.2-.1.4 0 .6.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l2 .9c.3.1.4.3.4.6 0 .6-.3 1.4-.9 1.8-.7.5-1.8.6-3.2.1-1.7-.6-3.2-1.9-4.2-3.3-.9-1.2-1.4-2.5-1.4-3.5 0-.8.3-1.4.6-1.7z" fill="currentColor"/></svg>',
    tel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#35483E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#35483E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#35483E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
    hora: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#35483E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    waG: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8z" fill="none" stroke="#35483E" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.9 7.4c.2-.3.5-.4.8-.4h.5c.2 0 .4.1.5.4l.9 2c.1.3.1.5-.1.7l-.6.7c-.1.2-.1.4 0 .6.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l2 .9c.3.1.4.3.4.6 0 .6-.3 1.4-.9 1.8-.7.5-1.8.6-3.2.1-1.7-.6-3.2-1.9-4.2-3.3-.9-1.2-1.4-2.5-1.4-3.5 0-.8.3-1.4.6-1.7z" fill="#35483E"/></svg>'
  };

  function foto(src, alt, classe, reserva) {
    // Se a imagem não carregar, tenta a reserva; sem reserva, mostra só o fundo bege (sem ícone quebrado).
    var onerr = reserva
      ? 'this.onerror=function(){this.remove()};this.src=\'' + esc(reserva) + '\''
      : 'this.remove()';
    if (src) return '<div class="foto ' + classe + '"><img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" onerror="' + onerr + '"></div>';
    return '<div class="foto ' + classe + '" role="img" aria-label="' + esc(alt) + '"><span class="foto__etiqueta">[Fotografia]</span></div>';
  }
  function logo() {
    var marca = (S.marca || '').split('|');
    var img = S.logo ? '<img src="' + esc(S.logo) + '" alt="">' : '<span class="logo-ph" aria-hidden="true"></span>';
    return img + '<span class="logo__nome"><strong>' + esc((marca[0] || '').trim()) + '</strong>' +
      (marca[1] ? '<span>' + esc(marca[1].trim()) + '</span>' : '') + '</span>';
  }
  function canal(href, icone, rotulo, valor, externo) {
    var tag = href ? 'a' : 'div';
    var attrs = href ? ' href="' + href + '"' + (externo ? ' target="_blank" rel="noopener"' : '') : '';
    return '<' + tag + ' class="canal"' + attrs + '>' + icone +
      '<span class="canal__txt"><small>' + esc(rotulo) + '</small><strong>' + valor + '</strong></span></' + tag + '>';
  }

  // ---------- comum a todas as páginas ----------
  all('[data-logo]', function (el) { el.innerHTML = logo(); el.setAttribute('aria-label', S.marca + ' — início'); });
  all('[data-ano]', function (el) { el.textContent = S.ano; });
  all('[data-marca]', function (el) { el.textContent = S.marca; });
  all('[data-aviso]', function (el) { el.textContent = S.aviso; });
  all('[data-privacidade]', function (el) { el.setAttribute('href', S.politicaPrivacidadeUrl || '#'); });
  all('[data-whatsapp]', function (el) { el.setAttribute('href', waHref()); el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener'); });

  // Identificação institucional (CFM 2.336/2023): faixa na página e rodapé
  var diretor = P.filter(function (p) { return /diretor/i.test(p.cargo || ''); })[0];
  render('#ident', '<span><strong>' + esc(S.marca) + '</strong></span>' +
    '<span>Registro CRM-GO: ' + esc(S.registroClinicaCRM) + '</span>' +
    (diretor ? '<span>' + esc(diretor.cargo) + ': ' + esc(diretor.nome.replace(/^Dra?\.\s*/, '')) + ' | ' + esc(registro(diretor)) + '</span>' : ''));
  render('#footer-ident', '<strong>' + esc(S.marca) + '</strong><br>Registro do estabelecimento no CRM-GO: ' + esc(S.registroClinicaCRM) + '<br>' +
    P.map(function (p) {
      return (p.cargo ? esc(p.cargo) + ': ' : '') + esc(p.nome.replace(/^Dra?\.\s*/, '')) + ' | ' + esc(registro(p));
    }).join('<br>'));

  // ---------- Sobre nós ----------
  var SB = S.sobre;
  if (SB) {
    render('#sobre-texto', SB.texto.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      '<p class="sobre__destaque">' + esc(SB.destaque) + '</p>');
    render('#sobre-mvv', [['Missão', SB.missao], ['Visão', SB.visao], ['Valores', SB.valores]].map(function (m) {
      return '<div class="mvv__item"><h3>' + m[0] + '</h3><p>' + esc(m[1]) + '</p></div>';
    }).join(''));
  }

  // ---------- Hero ----------
  render('#hero-foto', foto(S.fotoAmbiente, 'Ambiente da clínica Goulart Rocha, com luz natural', 'hero__foto', S.fotoAmbienteReserva));

  // ---------- Corpo clínico ----------
  render('#lista-perfis', P.map(function (p) {
    return '<article class="perfil">' +
      foto(p.foto, 'Fotografia de ' + p.nome, 'perfil__foto') +
      '<div class="perfil__corpo">' +
        '<div class="perfil__cab"><h3 class="perfil__nome">' + esc(p.nome) + '</h3>' +
        '<span class="perfil__registro">' + esc(registro(p)) + (p.cargo ? ' · ' + esc(p.cargo) : '') + '</span></div>' +
        '<div class="perfil__bio">' + p.bio.map(function (b) { return '<p>' + esc(b) + '</p>'; }).join('') + '</div>' +
        '<div class="frentes"><div class="frentes__titulo">Frentes de atendimento</div><ul>' +
          p.frentes.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
        (p.formacao ? '<p class="perfil__formacao"><strong>Formação:</strong> ' + esc(p.formacao) + '</p>' : '') +
        '<div class="perfil__acoes">' +
          '<a class="btn btn--primario" href="' + waHref() + '" target="_blank" rel="noopener">' + I.wa + 'Agende sua consulta</a>' +
          (p.instagram ? '<a class="btn btn--contorno" href="https://instagram.com/' + esc(p.instagramUsuario) + '" target="_blank" rel="noopener" aria-label="Instagram de ' + esc(p.nome) + '">Instagram</a>' : '') +
        '</div>' +
      '</div></article>';
  }).join(''));

  // ---------- Tratamentos e cuidados ----------
  render('#lista-tratamentos', (S.tratamentos || []).map(function (t) {
    var nomes = (t.profissionais || []).map(function (id) { var p = porId(id); return p ? p.nomeCurto : ''; }).filter(Boolean);
    return '<article class="trat"><h3>' + esc(t.nome) + '</h3><p>' + esc(t.descricao) + '</p>' +
      (nomes.length ? '<span class="trat__prof">Com ' + esc(nomes.join(' e ')) + '</span>' : '') + '</article>';
  }).join(''));

  // ---------- Tecnologias ----------
  var T = S.tecnologias;
  if (T) {
    render('#tec-texto', '<p>' + esc(T.texto) + '</p><p class="tec__frase">' + esc(T.frase) + '</p>');
    render('#lista-equipamentos', T.equipamentos.map(function (e) {
      return '<li><strong>' + esc(e.nome) + '</strong><span>' + esc(e.tipo) + '</span></li>';
    }).join(''));
  }

  // ---------- Clubes ----------
  if (S.clubes) {
    render('#clubes-titulo', esc(S.clubes.titulo));
    render('#clubes-texto', esc(S.clubes.texto));
  }

  // ---------- Contato ----------
  var canaisHtml = '<div class="canais">' +
    canal(waHref(), I.waG, 'WhatsApp', esc(C.whatsapp), true) +
    (C.telefone ? canal('tel:+' + digitos(C.telefoneNumero), I.tel, 'Telefone', esc(C.telefone)) : '') +
    (C.email ? canal('mailto:' + esc(C.email), I.mail, 'E-mail', esc(C.email)) : '') +
    (C.horarios && C.horarios.length ? canal('', I.hora, 'Horários de atendimento', C.horarios.map(esc).join('<br>')) : '') +
    P.filter(function (p) { return p.instagram; }).map(function (p) {
      return canal('https://instagram.com/' + esc(p.instagramUsuario), I.ig, 'Instagram — ' + p.nomeCurto, esc(p.instagram), true);
    }).join('') + '</div>';
  var locaisHtml = (C.locais || []).map(function (l) {
    return '<div class="local"><strong>' + esc(l.nome) + '</strong><span>' + esc(l.endereco) + '</span>' +
      '<a class="textlink" href="' + mapsHref(l.endereco, l.mapsUrl) + '" target="_blank" rel="noopener" aria-label="Ver localização de ' + esc(l.nome) + ' no Google Maps">Ver localização</a></div>';
  }).join('');

  render('#contato-canais', '<h3 class="cartao__titulo">Fale com a clínica</h3>' +
    '<a class="btn btn--primario btn--lg" href="' + waHref() + '" target="_blank" rel="noopener">' + I.wa + 'Agende pelo WhatsApp</a>' + canaisHtml);
  render('#contato-local', '<h3 class="cartao__titulo">Localização</h3>' + locaisHtml);

  render('#footer-contatos', '<span class="footer__titulo">Contato</span>' +
    '<a class="footer__link" href="' + waHref() + '" target="_blank" rel="noopener">WhatsApp ' + esc(C.whatsapp) + '</a>' +
    (C.horarios || []).map(function (h) { return '<span>' + esc(h) + '</span>'; }).join('') +
    (C.locais || []).map(function (l) { return '<a class="footer__link" href="' + mapsHref(l.endereco, l.mapsUrl) + '" target="_blank" rel="noopener">' + esc(l.nome) + '</a>'; }).join(''));

  // ---------- menu mobile ----------
  var toggle = $('.nav-toggle'), menu = $('.nav-mobile');
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    toggle.addEventListener('click', function () { setOpen(!menu.classList.contains('is-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }
})();
