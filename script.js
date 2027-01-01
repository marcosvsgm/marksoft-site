(() => {
  'use strict';
  const menus={
    dominix:['Visão geral','PDV','Produtos','Estoque','Financeiro','Clientes'],
    evo:['Visão geral','Agenda','Pacientes','Prontuários','Equipe']
  };
  const browser=(name)=>'<div class="browser"><div class="browser-dots" aria-hidden="true"><i></i><i></i><i></i></div><strong>'+name+'</strong><span class="demo">Demonstração</span></div>';
  const sidebar=(key,name,letter)=>'<div class="app-sidebar"><div class="app-logo"><i>'+letter+'</i>'+name+'</div><div class="app-menu">'+menus[key].map((x,i)=>'<span'+(i===0?' class="sel"':'')+'>'+x+'</span>').join('')+'</div></div>';
  const metrics=(data)=>'<div class="metrics">'+data.map(([label,value,sub])=>'<div class="metric"><small>'+label+'</small><b>'+value+'</b><em>'+sub+'</em></div>').join('')+'</div>';
  const dominix=()=>browser('Dominix ERP · Painel')+'<div class="app-body">'+sidebar('dominix','Dominix','D')+'<div class="app-main"><div class="app-head"><div><h4>Visão geral</h4><small>Acompanhe sua operação</small></div><strong>Hoje</strong></div>'+metrics([['Vendas','R$ 4.280','Exemplo'],['Pedidos','32','Exemplo'],['Estoque','186','Produtos']])+'<div class="chart-panel"><div><b>Desempenho de vendas</b><small>Últimos dias</small></div><div class="bars">'+[33,54,39,78,58,86,69,94,78,100].map(v=>'<span style="height:'+v+'%"></span>').join('')+'</div></div><div class="app-table"><strong>Movimentações recentes</strong><div><span>Venda #001</span><span>R$ 129,00</span><i>Pago</i></div><div><span>Venda #002</span><span>R$ 89,00</span><i>Pago</i></div></div></div></div>';
  const axios=()=>browser('Axios CRM · Conversas')+'<div class="crm-body"><div class="crm-list"><div class="crm-brand"><i>X</i> Axios CRM</div><div class="crm-search">Buscar conversa</div>'+[['C','Cliente exemplo','Novo atendimento'],['L','Lead de teste','Aguardando retorno'],['E','Equipe comercial','Em andamento']].map(([i,b,s],n)=>'<div class="crm-person'+(n===0?' selected':'')+'"><i>'+i+'</i><div><b>'+b+'</b><small>'+s+'</small></div></div>').join('')+'</div><div class="chat-area"><div class="chat-head"><b>Cliente exemplo</b><small>Em atendimento</small></div><div class="chat-bubble">Olá! Gostaria de conhecer o produto.</div><div class="chat-bubble out">Olá! Claro, vamos ajudar você.</div><div class="chat-bubble">Ótimo! Podemos agendar uma demonstração?</div><div class="chat-input">Escrever mensagem…</div></div></div>';
  const evo=()=>browser('Evoinfancy · Agenda')+'<div class="app-body evo-main">'+sidebar('evo','Evoinfancy','E')+'<div class="app-main"><div class="app-head"><div><h4>Agenda clínica</h4><small>Semana demonstrativa</small></div><strong>Semana</strong></div><div class="agenda"><div><b>Segunda</b><span>08:00<br>Psicologia</span><span class="alt">10:00<br>Fonoaudiologia</span><span class="green">14:00<br>Equipe</span></div><div><b>Terça</b><span class="green">09:00<br>Avaliação</span><span>11:00<br>Psicologia</span><span class="alt">15:00<br>Atendimento</span></div><div><b>Quarta</b><span class="alt">08:00<br>Fonoaudiologia</span><span>10:00<br>Psicologia</span><span class="green">13:00<br>Equipe</span></div></div></div></div>';
  const templates={dominix,axios,evo};
  document.querySelectorAll('[data-mock]').forEach(node=>{node.setAttribute('role','img');node.innerHTML=templates[node.dataset.mock]();node.querySelectorAll(':scope > div').forEach(x=>x.setAttribute('aria-hidden','true'));});
  document.body.classList.add('loaded');
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
  const closeMenu=()=>{if(!menu||!nav)return;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');};
  if(menu&&nav){
    menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
    document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
  }
  const form=document.querySelector('#lead-form'),productField=document.querySelector('#product-field');
  if(form){
    const interest=form.elements.interesse,product=form.elements.produto,message=form.elements.mensagem,feedback=document.querySelector('#form-feedback');
    const sync=()=>{const isProduct=interest.value==='Produto SaaS';productField.hidden=!isProduct;product.required=isProduct;if(!isProduct)product.value='';};
    interest.addEventListener('change',sync);sync();
    document.querySelectorAll('.product-cta').forEach(a=>a.addEventListener('click',()=>{interest.value='Produto SaaS';sync();product.value=a.dataset.product;feedback.textContent='';}));
    document.querySelectorAll('.service-cta').forEach(a=>a.addEventListener('click',()=>{interest.value=a.dataset.service;sync();feedback.textContent='';}));
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(!form.reportValidity())return;
      const phone=form.elements.whatsapp.value.replace(/\D/g,'');
      if(phone.length<10||phone.length>13){feedback.textContent='Informe um WhatsApp válido, incluindo o DDD.';form.elements.whatsapp.focus();return;}
      const lines=['Olá, MarkSoft! Gostaria de conversar sobre uma solução.','', 'Nome: '+form.elements.nome.value.trim(),'Empresa: '+form.elements.empresa.value.trim(),'WhatsApp: '+form.elements.whatsapp.value.trim(),'Interesse: '+interest.value];
      if(interest.value==='Produto SaaS')lines.push('Produto: '+product.value);
      lines.push('Mensagem: '+message.value.trim());
      const url='https://wa.me/5596991850322?text='+encodeURIComponent(lines.join('\n'));
      const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.click();
      feedback.textContent='Mensagem preparada. Conclua o envio no WhatsApp. Nenhum dado foi armazenado neste site.';
    });
  }
  document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(!motion.matches&&'IntersectionObserver' in window){
    const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');obs.unobserve(entry.target);}}),{threshold:.1});
    document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');obs.observe(el);});
  }
  const art=document.querySelector('#hero-art');
  if(art&&!motion.matches&&matchMedia('(hover: hover) and (pointer: fine)').matches){
    const els=art.querySelectorAll('.hero-window,.hero-crm,.hero-evo');
    art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;els.forEach((el,i)=>{el.style.translate=(x*(4+i*4))+'px '+(y*(4+i*4))+'px';});});
    art.addEventListener('pointerleave',()=>els.forEach(el=>el.style.translate='0 0'));
  }
})();
