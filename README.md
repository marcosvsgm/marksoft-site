# MarkSoft Tecnologia — protótipo institucional

Versão independente, exclusivamente para aprovação. Não foi feito deploy, push, mudança no domínio marksoft.com.br, DNS, Railway ou Cloudflare.

## Abrir o protótipo

1. Descompacte o ZIP.
2. Abra `index.html` em um navegador atualizado.
3. Opcionalmente, para simular hospedagem e executar os testes locais, entre na pasta do projeto e execute:

```bash
python3 -m http.server 8000
```

No Windows, se necessário: `py -m http.server 8000`.
Abra http://localhost:8000/ e, para executar a suíte visual e funcional, http://localhost:8000/tests/qa.html. A suíte usa iframes com larguras controladas e intercepta o link de teste do WhatsApp, sem enviar mensagens. Nenhuma instalação de dependência é necessária.

## Arquitetura

HTML semântico, CSS responsivo e JavaScript nativo. O site atual apresenta um bundle React/Vite e Tailwind; como o repositório não estava disponível para edição, o protótipo foi desenvolvido de forma independente, sem framework e sem alterações no código de produção. Pode ser integrado à stack atual após aprovação. A logo PNG original e o favicon foram recuperados diretamente dos assets públicos do site atual. A interface foi revisada para um tema claro, com fundo branco-lavanda, cartões claros, texto escuro e CTAs roxos. A pilha tipográfica Inter/Segoe UI e Lovelo/Montserrat para o wordmark foi preservada, com fontes locais/fallbacks; a interface usa caixa de frase para melhorar a leitura. Nenhuma biblioteca, fonte ou imagem é carregada de terceiros.

## Resumo das mudanças

| Seção | Antes / depois |
| --- | --- |
| Header | Menu visível e CTA roxo, header translúcido e menu mobile com Escape, fechamento ao navegar e foco visível. |
| Hero | Oferta explícita: SaaS + sob medida + integrações. Mockups ilustrativos Dominix, Axios e Evoinfancy com sobreposição, brilho e parallax sutil. |
| Produtos | Dominix ERP, Axios CRM e Evoinfancy com público-alvo, benefícios, status fornecido e contato qualificado. |
| Serviços | Sistemas sob medida, APIs, automação, evolução e exemplo genérico ERP/catálogo; contratação em quatro passos. |
| Sobre/credibilidade | Segmentos vinculados aos produtos, sem clientes, avaliações ou métricas inventados. |
| Método | Três etapas com reveal e linha de conexão. |
| Manifesto | Tipografia fluida e quebra controlada. |
| Contato | Formulário com validação e seleção automática do produto/interesse. WhatsApp, e-mail e Instagram visíveis. |
| Footer | Logo, navegação, contatos, endereço Barão de Mauá, 41 e páginas de privacidade/termos (minutas). |

Veltrix, HubImoveis e Alugado foram omitidos nesta versão para priorizar os três produtos em operação indicados pelo solicitante e evitar divulgar status não confirmado. Os mockups são composições HTML/CSS ilustrativas com dados de demonstração claramente identificados; os monogramas dos produtos são identificadores provisórios, não logotipos oficiais.

## Contatos confirmados
- E-mail publicado no site atual: contato@marksoft.com (mantido, embora o site seja .com.br).
- Instagram publicado: @marksoftcmd.
- WhatsApp: +55 96 99185-0322.

## Pendências antes de publicar
- [ ] Razão social e canal de privacidade.
- [ ] Clientes que autorizem publicação de logos, cases, depoimentos e métricas verificáveis, se disponíveis.
- [ ] Confirmar valores comerciais de R$ 89/mês (Dominix) e R$ 99/mês (Axios), status e benefícios.
- [ ] Confirmar o caso ERP/catálogo e autorização de divulgação genérica.
- [ ] Substituir os mockups por capturas reais, se fornecidas, e os monogramas pelos logotipos oficiais dos produtos.
- [ ] Confirmar políticas de tratamento de dados, bases legais, retenção, fornecedores, termos comerciais e revisar as minutas de Privacidade/Termos.
- [ ] Integrar ao repositório atual, validar URLs de produtos se o CTA migrar do contato para páginas oficiais, configurar canonical/Open Graph absoluto e sitemap de produção.
- [ ] Após aprovação, remover noindex e atualizar robots.txt para liberar indexação; no protótipo permanecem bloqueados. Nenhum sitemap de produção foi publicado.
- [ ] Executar auditoria Lighthouse/axe e teste de carga real em conexão 4G no ambiente aprovado. Não há métricas de campo nem certificação WCAG.
- [ ] Aprovar explicitamente o deploy de produção antes de tocar no domínio atual.

## Formulário
O formulário não usa banco de dados nem envia automaticamente mensagens. Após validação dos campos e consentimento, o JavaScript monta uma URL wa.me com os dados e abre o WhatsApp; o visitante decide se conclui o envio. Em produção, eventual armazenamento de leads precisa ser implementado e revisado separadamente.

## QA executado no navegador Chromium
Testes usando iframes com larguras de 320 / 375 / 768 / 1024 / 1440 px (área útil com scrollbars de 305 / 360 / 753 / 1009 / 1425 px, respectivamente).

| Verificação | Resultado |
| --- | --- |
| Overflow horizontal | Nenhum nas cinco larguras |
| Manifesto e badges | Dentro dos limites nas cinco larguras |
| Âncoras | Todos os destinos existem; clique de navegação e margem do header verificados |
| Menu mobile | Abertura e fechamento após clique; implementação com suporte a Escape |
| Produtos | Exatamente três cards e opções do portfólio; seletor preenchido corretamente via CTA |
| Integração | Interesse selecionado automaticamente |
| Formulário | Bloqueio por campos obrigatórios; dados válidos aceitos; URL do WhatsApp capturada corretamente em teste sem transmissão |
| Privacidade/Termos/logo | HTTP 200 |
| Acessibilidade | Labels explícitos, alt/descrições das interfaces, foco visível, navegação por teclado, redução de movimento, principais alvos de toque de pelo menos 44px. Contraste das principais combinações de cor verificado por cálculo; não é auditoria WCAG completa. |
| Performance | HTML/CSS/JS local, sem dependências externas; não foi realizado benchmark de desempenho em 4G. |
