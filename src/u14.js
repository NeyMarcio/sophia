CONTEUDO.unidades.push({
id: '1.4', titulo: 'Ética e governança', modulo: 1, revisado: '24/12/2026',
objetivos: ['Analisar uma decisão além do que a regra permite ou proíbe.', 'Reconhecer um conflito de interesses e lidar com ele.', 'Explicar como a governança ajuda pessoas comuns a decidir bem.'],
abertura: {
  enunciado: 'Marta é gerente de compras. Ela pediu três orçamentos para a manutenção das máquinas: R$ 90 mil, R$ 100 mil e R$ 104 mil. O mais barato é da empresa do irmão dela. O que ela deveria fazer?',
  ops: [
    { t: 'Contratar o irmão, pois a empresa economiza R$ 10 mil.', r: 'O preço é mesmo menor. Mas Marta é a única que sabe do parentesco, e ninguém pode conferir se a comparação foi justa. Na demonstração, você verá o que ela deixou de notar.' },
    { t: 'Descartar o irmão, para evitar qualquer suspeita.', r: 'Evita a suspeita, mas pode prejudicar a empresa e o próprio irmão, se a proposta dele for a melhor. Além disso, ninguém fica sabendo que havia um conflito.' },
    { t: 'Informar o parentesco e deixar que outra pessoa decida.', r: 'É o caminho mais sólido. A proposta do irmão continua na disputa, mas quem decide não tem interesse no resultado. O conflito é tratado sem esconder e sem punir.' }
  ]
},
secoes: [
{ id: 'problema', t: 'Problema de abertura', h: `<p>Marta é honesta e quer o melhor para a empresa. Isso basta?</p><!--ABERTURA-->` },
{ id: 'etica', t: 'Permitido não é o mesmo que correto', h: `
<p>A lei define o que é obrigatório e o que é proibido. A <strong>ética</strong> pergunta o que devemos fazer, inclusive onde a lei não chega. As duas se cruzam, mas não são iguais. Já houve práticas permitidas que hoje consideramos injustas, e há atitudes erradas que nenhuma lei proíbe.</p>
<p>Isso não quer dizer que ética seja só opinião. Opiniões podem ser examinadas. Três perguntas ajudam, e cada uma vem de uma tradição do pensamento:</p>
<ul>
<li><strong>Consequências:</strong> quem ganha, quem perde e quanto?</li>
<li><strong>Deveres e direitos:</strong> alguém está sendo enganado, forçado ou usado? Prometemos algo?</li>
<li><strong>Caráter:</strong> que tipo de pessoa ou organização nos tornamos ao agir assim?</li></ul>
<p>Quando as três apontam para o mesmo lado, a decisão costuma ser clara. Quando divergem, há um <strong>dilema</strong>. Nesse caso, explicar o que se está sacrificando faz parte da resposta.</p>
<h3>Um teste rápido</h3>
<p>Você conseguiria explicar a decisão, com o motivo verdadeiro, para quem será prejudicado por ela? Se for preciso esconder o motivo, vale parar e olhar de novo. O teste não decide por você, mas mostra onde investigar.</p>
<p class="pense"><strong>Pense:</strong> qual regra do seu dia a dia pode ser cumprida ao pé da letra e, mesmo assim, desrespeitada na intenção?</p>` },
{ id: 'governanca', t: 'O que é governança', h: `
<p>Em um negócio de uma pessoa só, quem decide, ganha e perde é a mesma pessoa. Quando a organização cresce, alguém passa a decidir <strong>em nome de outros</strong>: o gerente pelos sócios, o síndico pelos moradores, a diretoria pelos associados.</p>
<p>Surgem duas dificuldades. Quem decide pode ter interesses próprios. E sabe coisas que os outros não sabem.</p>
<p><strong>Governança</strong> é o conjunto de regras, papéis e controles que orienta como uma organização é dirigida e como quem decide presta contas. Ela responde a três perguntas: quem decide? Quem acompanha? Quem responde se der errado?</p>
<h3>Cinco princípios</h3>
<p>O código do Instituto Brasileiro de Governança Corporativa (IBGC), em sua 6ª edição, de 2023, adota cinco. Em palavras simples:</p>
<ul>
<li><strong>Integridade:</strong> agir de acordo com o que se diz.</li>
<li><strong>Transparência:</strong> informar o que é relevante, não só o obrigatório.</li>
<li><strong>Equidade:</strong> tratar as partes interessadas de forma justa.</li>
<li><strong>Responsabilização:</strong> assumir as consequências do que se decide.</li>
<li><strong>Sustentabilidade:</strong> cuidar para que a organização continue viável, considerando seus efeitos sobre as pessoas e o ambiente.</li></ul>
<p>Governança não é só para grandes empresas. Uma associação de bairro que publica suas contas todo mês já a pratica.</p>` },
{ id: 'mecanismos', t: 'Como tornar o certo mais fácil', h: `
<p>Contar apenas com pessoas boas é arriscado, porque gente honesta também erra, sofre pressão e se engana. Boas organizações criam condições para que o comportamento correto seja o mais simples.</p>
<h3>Conflito de interesses</h3>
<p>Existe quando alguém precisa decidir em nome da organização, mas tem um interesse pessoal que <strong>pode</strong> influenciar. Repare: o conflito é a situação, não a culpa. Ele existe mesmo que a pessoa decida corretamente. O problema começa quando fica escondido.</p>
<h3>Quatro mecanismos</h3>
<ul>
<li><strong>Separar funções:</strong> quem pede não aprova, e quem aprova não paga.</li>
<li><strong>Declarar e se afastar:</strong> quem tem conflito informa e deixa outra pessoa decidir.</li>
<li><strong>Proteger quem avisa:</strong> um canal que não passe pelo denunciado e não permita vingança.</li>
<li><strong>Cuidar dos incentivos:</strong> verificar que comportamento a meta realmente premia.</li></ul>
<h3>O poder das metas</h3>
<p>Se um banco premia apenas o número de contas abertas, alguém vai abrir contas que o cliente não pediu. O cartaz na parede fala em respeito. A meta ensina outra coisa.</p>` },
{ id: 'demonstracao', t: 'Demonstração', h: `
<p>Marta informou o parentesco ao diretor e se afastou da decisão. Ele passou os orçamentos a Paulo, que não conhece nenhum dos fornecedores.</p>
<p>Paulo montou a comparação com os mesmos critérios para todos. Os valores são em milhares de reais e foram criados para o exemplo.</p>
<table><thead><tr><th>Fornecedor</th><th>Preço</th><th>Peças não incluídas</th><th>Custo total</th></tr></thead><tbody>
<tr><td>A (irmão de Marta)</td><td>90</td><td>15</td><td>105</td></tr><tr><td>B</td><td>100</td><td>0</td><td>100</td></tr><tr><td>C</td><td>104</td><td>0</td><td>104</td></tr></tbody></table>
<h3>O raciocínio</h3>
<ol>
<li><strong>Marta mentiu?</strong> Não. Ela viu o menor preço e parou de procurar. É o viés de confirmação, da unidade 1.3: aceitamos mais rápido o que gostaríamos que fosse verdade.</li>
<li><strong>O irmão agiu mal?</strong> Não sabemos. Ele pode ter avisado em uma linha que ninguém leu.</li>
<li><strong>E se A fosse mesmo o melhor?</strong> Poderia ser contratado, com o parentesco registrado. A decisão resistiria a perguntas.</li>
<li><strong>Quem ganhou?</strong> A empresa economizou R$ 5 mil. Marta ficou protegida de uma suspeita que, mais tarde, seria difícil de afastar.</li></ol>
<p>O mecanismo não partiu da ideia de que Marta é desonesta. Partiu da ideia de que ela é humana.</p>
<!--RETORNO-ABERTURA-->` },
{ id: 'limites', t: 'Limites e erros comuns', h: `
<h3>Quando ter cuidado</h3>
<ul>
<li><strong>Controle também custa.</strong> Exigir cinco assinaturas para comprar uma caneta desperdiça tempo e ensina a assinar sem ler. O controle deve acompanhar o risco.</li>
<li><strong>Papel não é prática.</strong> Um código de ética bem escrito não compensa um chefe que ri dele.</li>
<li><strong>Há discordância honesta.</strong> Pessoas sérias podem pesar valores de formas diferentes. O que se espera é clareza sobre as razões.</li>
<li><strong>Esta unidade não substitui orientação jurídica.</strong> As regras mudam conforme o lugar, o setor e o tempo.</li></ul>
<h3>Erros frequentes</h3>
<ul>
<li>Usar "é legal" para encerrar a conversa.</li>
<li>Tratar toda pessoa com conflito de interesses como desonesta.</li>
<li>Achar que ausência de denúncias prova ausência de problemas.</li>
<li>Culpar uma pessoa e manter a meta que a empurrou.</li></ul>` },
{ id: 'sintese', t: 'Síntese e conexões', h: `
<p>Responda em voz alta: qual é a diferença entre legal e ético? Quando existe conflito de interesses? Por que não basta contratar pessoas honestas?</p>
<details><summary>Conferir</summary><ul>
<li>A lei diz o que é obrigatório ou proibido. A ética também pergunta o que devemos fazer onde a lei permite.</li>
<li>Quando um interesse pessoal pode influenciar uma decisão tomada em nome de outros, mesmo que não influencie.</li>
<li>Porque pessoas honestas também se enganam, sofrem pressão e seguem incentivos.</li></ul></details>
<h3>Onde isso reaparece</h3>
<ul>
<li><strong>Stakeholders (1.2):</strong> quem é afetado e não tem poder para reclamar.</li>
<li><strong>Vieses (1.3):</strong> por que boas intenções não bastam.</li>
<li><strong>Indicadores (6.4):</strong> como metas mal desenhadas distorcem o trabalho.</li>
<li><strong>Cultura (9.2):</strong> por que o exemplo pesa mais do que o cartaz.</li></ul>
<p>Com esta unidade, você completa o primeiro módulo. No Oráculo, passam a aparecer desafios que ligam os quatro temas.</p>
<h3>Para aprofundar</h3>
<ul>
<li>INSTITUTO BRASILEIRO DE GOVERNANÇA CORPORATIVA. <em>Código das Melhores Práticas de Governança Corporativa</em>. 6. ed. São Paulo: IBGC, 2023. As explicações dos princípios nesta unidade são simplificações nossas.</li></ul>` }
],
exercicios: [
{ id: '1.4-01', tipo: 'escolha', comp: 'analise', secao: 'etica',
  enunciado: 'Um site de assinaturas aceita inscrições com um clique, mas só cancela por telefone, em horário comercial. Suponha que o contrato informe isso e seja legal. A diretora diz: "O cliente aceitou". O que falta nesse argumento?',
  dica: 'Por que a empresa escolheu um caminho fácil para entrar e difícil para sair?',
  ops: [
    { t: 'Falta provar que os clientes leram o contrato antes de aceitar.', d: 'Aproxima-se do problema, mas mesmo quem leu continuaria preso à dificuldade.', c: 'A empresa poderia exigir uma confirmação de leitura e manter o obstáculo.' },
    { t: 'Falta explicar por que sair é mais difícil do que entrar.', forte: 1, d: 'Se o motivo verdadeiro é ganhar com quem desistiu de tentar, a empresa não conseguiria dizê-lo ao cliente.', c: 'A receita vem de quem já não quer o serviço. Isso infla os números, esconde a insatisfação e desgasta a confiança.' },
    { t: 'Não falta nada, pois um contrato legal aceito encerra a questão.', d: 'Encerra a questão jurídica suposta aqui. A ética pergunta também sobre intenção e efeito.', c: 'A empresa pode estar dentro da regra e, ao mesmo tempo, perdendo o respeito de quem a sustenta.' },
    { t: 'Falta oferecer um desconto para quem ligar pedindo o cancelamento.', d: 'Pode reter alguns clientes, mas aumenta o esforço de quem só quer sair.', c: 'O obstáculo ganharia mais uma etapa, agora com aparência de benefício.' }],
  comp_txt: 'A resposta mais forte pede o motivo verdadeiro e verifica se ele poderia ser dito em voz alta.',
  principio: '"Ele aceitou" não responde a "por que você dificultou?".' },
{ id: '1.4-02', tipo: 'escolha', comp: 'pessoas', secao: 'mecanismos',
  enunciado: 'Em qual situação existe conflito de interesses?',
  dica: 'Procure alguém que decide em nome de outros e tem algo pessoal em jogo.',
  ops: [
    { t: 'Dois diretores discordam, em várias reuniões, sobre qual cidade deve receber a nova loja.', d: 'É um conflito de opiniões. Os dois podem querer o melhor para a empresa.', c: 'Tratar discordância como conflito de interesses afastaria quem mais contribui com o debate.' },
    { t: 'Um médico indica exames na clínica da qual é sócio, e os exames são necessários.', forte: 1, d: 'Ele decide em nome do paciente e ganha com a indicação. O conflito existe mesmo que os exames sejam corretos.', c: 'Informar a sociedade e oferecer outras clínicas permite ao paciente avaliar. Esconder tornaria suspeita até a boa indicação.' },
    { t: 'Um comprador escolhe, por engano, um fornecedor caro demais.', d: 'Houve um erro, mas não um interesse pessoal na escolha.', c: 'A solução é melhorar a comparação de preços, não afastar o comprador.' },
    { t: 'Uma funcionária pede aumento porque recebeu outra proposta.', d: 'Ela defende o próprio interesse abertamente, em nome de si mesma. Não decide por ninguém.', c: 'Quem decide o aumento é outra pessoa. A negociação é transparente.' }],
  comp_txt: 'As outras têm discordância, erro ou interesse declarado. Só a mais forte junta decidir por outro e ganhar com isso.',
  principio: 'Conflito de interesses é uma situação, não uma acusação. Ele existe antes de qualquer erro.' },
{ id: '1.4-03', tipo: 'calculo', comp: 'financeiro', secao: 'mecanismos',
  gera() { return { k: sorteia(5, 12) * 200, r: sorteia(6, 7) }; },
  enunciado: v => `Um vendedor recebe 5% de comissão sobre o preço final. Um equipamento custa ${reais(v.k * v.r / 10)} para a empresa e é vendido por ${reais(v.k)}. Para fechar rápido, ele dá 10% de desconto. Quanto sobra para a empresa, depois da comissão?`,
  resposta: v => v.k * .9 * .95 - v.k * v.r / 10, dica: 'Calcule na ordem: preço com desconto, comissão sobre esse preço e, por fim, o custo.',
  erros: [[v => v.k * .9 - v.k * v.r / 10, 'Falta descontar a comissão do vendedor.'], [v => v.k * .95 - v.k * v.r / 10, 'Você esqueceu o desconto de 10%.'], [v => v.k * .85 - v.k * v.r / 10, 'Quase: a comissão é de 5% sobre o preço com desconto, não sobre o preço cheio.']],
  resolucao: v => { const p = v.k * .9, c = v.k * v.r / 10, antes = v.k * .95 - c, dep = p * .95 - c; return `Preço com desconto: ${reais(p)}. Comissão: ${reais(p * .05)}. Sobra: ${p.toLocaleString('pt-BR')} − ${(p * .05).toLocaleString('pt-BR')} − ${c.toLocaleString('pt-BR')} = <strong>${reais(Math.round(dep))}</strong>. Sem o desconto, sobrariam ${reais(antes)}. A comissão do vendedor caiu 10%, mas o ganho da empresa caiu ${Math.round((1 - dep / antes) * 100)}%. Para ele, o desconto quase não custa.`; },
  principio: 'Antes de culpar quem vende, veja o que a comissão premia.' },
{ id: '1.4-04', tipo: 'escolha', comp: 'operacoes', secao: 'mecanismos',
  enunciado: 'Uma central de atendimento premia ligações curtas. O tempo médio caiu pela metade. Um mês depois, o número de ligações quase dobrou e os clientes estão irritados. O que provavelmente aconteceu?',
  dica: 'Qual é a maneira mais fácil de encurtar uma ligação?',
  ops: [
    { t: 'Os atendentes contratados são preguiçosos e precisam ser trocados por outros mais dedicados.', d: 'Se quase todos mudaram ao mesmo tempo, a causa provavelmente não está no caráter de cada um.', c: 'Os novos receberiam a mesma meta e aprenderiam o mesmo comportamento.' },
    { t: 'A empresa cresceu e recebeu mais clientes no mesmo período.', d: 'É possível e merece verificação. Mas não explica a irritação nem a coincidência com a meta.', c: 'Contratar mais gente aumentaria o custo e deixaria o problema original intacto.' },
    { t: 'A meta levou a encerrar ligações sem resolver, e os clientes ligam de novo.', forte: 1, d: 'Os três fatos se encaixam: ligação curta, repetição e irritação. A meta premiou terminar, não resolver.', c: 'Para confirmar, basta ver quantos clientes ligam de novo pelo mesmo motivo. Medir a solução na primeira ligação mudaria o incentivo.' },
    { t: 'Os clientes não perceberam a melhora e precisam ser informados.', d: 'Parte do tempo medido como melhoria foi transferida para o cliente, que agora liga duas vezes.', c: 'Comemorar em público um resultado que o cliente sente como piora aumentaria a irritação.' }],
  comp_txt: 'A resposta mais forte explica todos os fatos de uma vez e aponta como testar a explicação.',
  principio: 'As pessoas entregam o que é medido. Verifique se é isso que você quer.' },
{ id: '1.4-05', tipo: 'escolha', comp: 'operacoes', secao: 'mecanismos',
  enunciado: 'Em uma ONG, a mesma pessoa cadastra fornecedores, aprova compras e faz os pagamentos. Ela trabalha ali há 15 anos e todos confiam nela. O que recomendar?',
  dica: 'Se ocorresse um erro honesto, quem o perceberia?',
  ops: [
    { t: 'Manter como está, pois 15 anos sem problemas são prova suficiente.', d: 'Não houve problemas ou ninguém poderia percebê-los? Com esse arranjo, não dá para saber.', c: 'Um erro de digitação pode se repetir por anos. E, se ela adoecer, ninguém sabe fazer o trabalho.' },
    { t: 'Substituí-la por alguém de fora, sem vínculos com a equipe.', d: 'Troca a pessoa e mantém o arranjo. O risco está na concentração, não nela.', c: 'A ONG perderia 15 anos de experiência e continuaria com uma só pessoa controlando tudo.' },
    { t: 'Contratar uma auditoria completa para investigar o trabalho dela.', d: 'Uma auditoria pode ser útil, mas, sem nenhum indício, começa pela suspeita e olha só para o passado.', c: 'A relação ficaria abalada, e o arranjo que permite erros continuaria igual depois.' },
    { t: 'Dividir as etapas entre pessoas diferentes e explicar o motivo.', forte: 1, d: 'Um segundo olhar pega erros e afasta suspeitas. A explicação mostra que a mudança é sobre o processo.', c: 'Em uma equipe pequena, basta que outra pessoa aprove os pagamentos. O custo é baixo, e a funcionária deixa de carregar tudo sozinha.' }],
  comp_txt: 'As outras discutem se a pessoa merece confiança. A mais forte muda a pergunta: por que tudo depende de uma pessoa?',
  principio: 'Um bom controle não diz "desconfio de você". Diz "ninguém deveria carregar isso sozinho".' },
{ id: '1.4-06', tipo: 'escolha', comp: 'pessoas', secao: 'mecanismos',
  enunciado: 'Uma empresa criou um canal de denúncias. As mensagens chegam ao diretor de operações, que chefia 80% dos funcionários. Qual é a mudança mais importante?',
  dica: 'Imagine que a denúncia seja sobre o próprio diretor, ou sobre alguém próximo dele.',
  ops: [
    { t: 'Divulgar mais o canal, com cartazes, reuniões e mensagens frequentes.', d: 'Divulgar ajuda, desde que o canal mereça confiança. Antes disso, só expõe quem acreditar nele.', c: 'Uma denúncia que chega à pessoa errada pode custar o emprego de quem a fez e calar os outros.' },
    { t: 'Fazer as denúncias chegarem a alguém que não chefia os envolvidos.', forte: 1, d: 'Resolve o conflito de interesses na raiz. Quem recebe não pode ser parte nem depender do denunciado.', c: 'As pessoas passam a ter um motivo real para falar. Regras contra vingança completam a proteção.' },
    { t: 'Exigir que cada denúncia venha acompanhada de provas.', d: 'Quer evitar acusações falsas, mas transfere a investigação para quem tem menos poder.', c: 'Problemas sérios deixariam de ser relatados, porque quem os viu não consegue prová-los sozinho.' },
    { t: 'Premiar em dinheiro as denúncias que forem confirmadas.', d: 'Pode aumentar o número de relatos, mas também cria um interesse pessoal em denunciar.', c: 'O prêmio não protegeria ninguém, já que as mensagens continuariam indo para a mesma mesa.' }],
  comp_txt: 'As outras mudam a quantidade ou o tipo de denúncia. A mais forte muda quem as recebe, que é onde o canal falha.',
  principio: 'Um canal só funciona se quem mais precisa dele não tiver medo de usá-lo.' },
{ id: '1.4-07', tipo: 'escolha', comp: 'comunicacao', secao: 'etica',
  enunciado: 'Uma fábrica de biscoitos descobre que um lote saiu sem avisar no rótulo que contém amendoim. Ninguém reclamou. Faltam dois dias para uma entrevista importante. O que fazer?',
  dica: 'Quem corre risco enquanto a empresa espera? Essa pessoa sabe disso?',
  ops: [
    { t: 'Avisar o público agora e recolher o lote.', forte: 1, d: 'Uma alergia grave pode matar. Quem está em risco não sabe, e só a empresa pode avisar. O órgão responsável também deve ser informado.', c: 'O custo e o constrangimento são reais, mas limitados. A informação clara permite que as pessoas se protejam.' },
    { t: 'Corrigir os próximos lotes e acompanhar se surge alguma reclamação.', d: 'Corrige o futuro, mas deixa nas casas o produto que já é perigoso.', c: 'A primeira "reclamação" pode ser uma internação. A empresa teria sabido antes e se calado.' },
    { t: 'Esperar a entrevista passar e só então anunciar o problema.', d: 'Coloca a imagem da empresa à frente da segurança por dois dias.', c: 'Se alguém passar mal nesse intervalo, a demora será pior do que o erro. O motivo dela não poderia ser explicado à família.' },
    { t: 'Recolher o lote das lojas sem dizer o motivo, para evitar pânico.', d: 'Reduz parte do risco, mas não alcança quem já comprou.', c: 'As pessoas com alergia são justamente as que mais precisariam saber, e continuariam sem aviso.' }],
  comp_txt: 'As outras protegem a empresa primeiro. A mais forte começa por quem corre risco sem saber.',
  principio: 'Quando só você conhece o perigo, ficar em silêncio também é agir.' },
{ id: '1.4-08', tipo: 'ordem', comp: 'pessoas', secao: 'mecanismos',
  enunciado: 'Você participa da escolha de um novo funcionário e descobre que um amigo próximo se candidatou. Coloque os passos na ordem mais adequada.',
  dica: 'Primeiro perceba e informe. A decisão vem depois, com outra pessoa.',
  itens: [['Reconhecer que a amizade pode influenciar sua avaliação.', 'Quem não percebe o conflito não tem como tratá-lo.'], ['Informar a amizade a quem coordena a seleção.', 'A informação permite que a organização decida como agir.'], ['Deixar de avaliar os candidatos dessa vaga.', 'Afastar-se protege o processo, o amigo e você.'], ['Outra pessoa comparar todos com os mesmos critérios.', 'Seu amigo continua com chance, nem maior nem menor.'], ['Registrar como a escolha foi feita.', 'O registro responde a dúvidas que surjam mais tarde.']],
  principio: 'Perceber, declarar, afastar-se, decidir com critérios e registrar.' },
{ id: '1.4-09', tipo: 'escolha', comp: 'estrategia', secao: 'limites',
  enunciado: 'Depois de uma fraude pequena, uma empresa passou a exigir quatro assinaturas em qualquer compra, até de material de limpeza. As compras atrasam, e os gestores assinam sem ler. Qual é o melhor ajuste?',
  dica: 'Quatro pessoas assinam. Quantas estão realmente verificando?',
  ops: [
    { t: 'Voltar à regra antiga, pois o controle só atrapalha.', d: 'O excesso atrapalha, mas a fraude mostrou que faltava algum controle.', c: 'A empresa trocaria o atraso pelo risco que já se concretizou uma vez.' },
    { t: 'Punir os gestores que assinarem sem ler o pedido.', d: 'Cobra atenção que o volume torna impossível.', c: 'O medo tornaria tudo ainda mais lento, sem separar o que importa do que não importa.' },
    { t: 'Exigir uma quinta assinatura, da diretoria, nas compras maiores.', d: 'Concentra a atenção no que é maior, o que é bom, mas mantém a falha: cada um confia que o outro leu.', c: 'Com cinco assinaturas, cada um pode supor que outro já verificou.' },
    { t: 'Controlar mais o que tem maior risco e simplificar o resto.', forte: 1, d: 'A atenção é limitada. Usá-la onde a perda pode ser grande torna o controle real.', c: 'As compras pequenas podem ter um limite mensal e uma conferência por amostra. As grandes, uma análise de verdade.' }],
  comp_txt: 'As outras tiram, aumentam ou endurecem o controle por igual. A mais forte o distribui conforme o risco.',
  principio: 'Controle demais sobre tudo acaba virando controle nenhum.' },
{ id: '1.4-10', tipo: 'escrita', comp: 'comunicacao', secao: 'etica',
  enunciado: 'Descreva uma situação em que algo é permitido, mas lhe parece errado. Use as três perguntas da unidade (consequências, deveres e caráter) e apresente também o melhor argumento de quem discorda de você.',
  referencia: 'Exemplo: uma loja anuncia "últimas unidades" com o depósito cheio. Consequências: a loja vende mais, e o cliente compra com pressa algo que talvez não queira. Deveres: há engano, porque a frase leva a uma conclusão falsa. Caráter: a empresa se acostuma a tratar o cliente como alguém a ser manobrado. Quem discorda diria que todo anúncio exagera e que o cliente adulto sabe disso. É um bom argumento para elogios como "o melhor café da cidade". Mas a quantidade em estoque é um fato que o cliente não pode conferir. Por isso, continuo achando errado.',
  criterios: ['Separou o que é permitido do que é correto.', 'Usou as três perguntas.', 'Identificou quem é prejudicado.', 'Apresentou o argumento contrário em sua melhor forma.', 'Respondeu ao argumento, sem apenas repetir sua opinião.'],
  principio: 'Você entende bem uma posição quando consegue defendê-la melhor do que quem a adota, e ainda assim discordar.' },
{ id: '1.4-O1', oraculo: 1, tipo: 'escolha', comp: 'financeiro', secao: 'governanca',
  enunciado: 'O dono de uma loja paga a escola dos filhos e o mercado de casa com o caixa da empresa. Ele diz: "A loja é minha, o dinheiro é meu". A loja tem dois sócios minoritários e um empréstimo no banco. Qual é a melhor resposta?',
  dica: 'Quem mais depende das informações sobre o caixa da loja?',
  ops: [
    { t: 'Ele tem razão, pois é quem mais investiu e mais trabalha na loja.', d: 'Isso pode justificar uma remuneração maior, mas combinada e visível.', c: 'Os sócios receberiam menos sem saber por quê. O conflito viria quando já houvesse perda.' },
    { t: 'O problema é só de organização: basta guardar os recibos.', d: 'Guardar recibos ajuda, mas registra a mistura em vez de resolvê-la.', c: 'A loja continuaria sem saber se dá lucro, e os sócios, sem ter concordado.' },
    { t: 'Ele deve separar as contas e combinar uma remuneração.', forte: 1, d: 'Outros têm direitos e tomam decisões com base nesse caixa. A separação mostra quanto a loja realmente rende.', c: 'Combinada com os sócios, a remuneração pode até ter o mesmo valor, agora de forma transparente. Sócios e banco passam a ver números verdadeiros.' },
    { t: 'Ele deve devolver tudo o que gastou antes de qualquer outra medida.', d: 'Pode haver algo a acertar, mas ninguém sabe ainda quanto, nem o que foi combinado antes.', c: 'Exigir a devolução sem mudar o arranjo permitiria que a mistura recomeçasse no mês seguinte.' }],
  comp_txt: 'As outras discutem o merecimento, o recibo ou o passado. A mais forte cria um acordo visível para quem depende dele.',
  principio: 'Quando outros dependem dos números, misturar as contas deixa de ser assunto particular.' },
{ id: '1.4-O2', oraculo: 1, tipo: 'escolha', comp: 'pessoas', secao: 'governanca',
  enunciado: 'O conselho de uma empresa aprovou por unanimidade as últimas 40 propostas do presidente. Todos os conselheiros foram indicados por ele. Um deles diz: "Isso mostra como estamos alinhados". O que você pensaria?',
  dica: 'Se uma das 40 propostas fosse ruim, o que veríamos de diferente?',
  ops: [
    { t: 'Que o presidente é excelente, pois acertou em 40 propostas.', d: 'Aprovação não é acerto. Falta saber o que aconteceu depois de cada proposta.', c: 'O conselho confundiria a própria concordância com evidência de bons resultados.' },
    { t: 'Que a unanimidade pode vir da dependência, e não da análise.', forte: 1, d: 'Quem deve o cargo ao presidente tem um motivo para não discordar. O placar não separa as duas explicações.', c: 'Vale olhar as atas: houve perguntas, mudanças ou propostas retiradas? Conselheiros independentes ajudariam.' },
    { t: 'Que os conselheiros combinaram os votos e devem ser afastados.', d: 'A unanimidade levanta uma dúvida, mas não prova um acordo.', c: 'Acusar sem evidência repetiria o erro do conselho: concluir antes de examinar.' },
    { t: 'Que o conselho deveria discordar de algumas propostas por regra.', d: 'Discordar para cumprir cota é tão vazio quanto concordar sempre.', c: 'O placar ficaria mais bonito, e as propostas continuariam sem exame.' }],
  comp_txt: 'A resposta mais forte nota que o mesmo placar apareceria com boas ou más propostas. Por isso, ele informa pouco.',
  principio: 'Um controle que nunca discorda pode estar satisfeito ou apenas calado. Descubra qual dos dois.' },
{ id: '1.4-O3', oraculo: 1, liga: ['1.2', '1.4'], tipo: 'escolha', comp: 'estrategia', secao: 'etica',
  enunciado: 'Uma marca de roupas descobre que uma oficina contratada paga seus costureiros com meses de atraso. O diretor diz: "Eles não são nossos funcionários". Suponha que, pela lei, isso esteja correto. Qual é a resposta mais forte?',
  dica: 'O modelo de negócio da marca depende de quem? Que poder ela tem sobre a situação?',
  ops: [
    { t: 'Ele tem razão: cada empresa responde por seus próprios funcionários.', d: 'Pode encerrar a questão legal suposta aqui. Mas os costureiros são afetados pela marca, e a marca depende deles.', c: 'O problema continuaria escondido na cadeia até aparecer como falta de produto ou escândalo.' },
    { t: 'A marca deve romper já o contrato, para não se associar ao caso.', d: 'Afasta a marca do problema, mas não os costureiros. Eles podem perder também o que ainda têm a receber.', c: 'A imagem melhora por um tempo. As pessoas prejudicadas ficam em situação pior.' },
    { t: 'A marca depende deles e pode exigir a regularização.', forte: 1, d: 'Eles são afetados e ajudam a criar o valor que a marca vende. Como cliente, ela tem poder para agir.', c: 'A marca pode ligar os próximos pedidos ao pagamento em dia e rever se seu preço e seu prazo tornam isso possível.' },
    { t: 'A marca deve pagar os salários atrasados e seguir com a oficina.', d: 'Alivia o problema imediato, o que tem valor, mas ensina que atrasar compensa.', c: 'Sem descobrir a causa, o atraso pode voltar. A causa pode estar até no preço que a própria marca impõe.' }],
  comp_txt: 'Junta-se aqui a noção de stakeholder, da unidade 1.2, à pergunta ética sobre o que fazer com o poder que se tem.',
  principio: 'Quem se beneficia de uma cadeia e pode melhorá-la não está fora dela.' },
{ id: '1.4-O4', oraculo: 1, liga: ['1.3', '1.4'], tipo: 'escolha', comp: 'analise', secao: 'limites',
  enunciado: 'Um relatório afirma: "Nosso canal de denúncias não recebeu nenhuma mensagem em três anos. Isso confirma que não há problemas". Qual é a melhor análise?',
  dica: 'Se houvesse problemas e medo, quantas mensagens chegariam?',
  ops: [
    { t: 'O dado é compatível com uma empresa sem problemas e com uma cheia de medo.', forte: 1, d: 'As duas explicações preveem zero mensagens. Então o zero não ajuda a escolher entre elas.', c: 'Uma pesquisa anônima sobre conhecimento e confiança no canal separaria as hipóteses. Entrevistas de saída também.' },
    { t: 'O dado confirma a conclusão, pois três anos é bastante tempo.', d: 'Mais tempo com um canal que ninguém usa não o torna mais informativo.', c: 'A empresa deixaria de investigar justamente onde tem menos visão.' },
    { t: 'O dado prova que há problemas sendo escondidos pela direção.', d: 'Você viu que a conclusão era fraca e saltou para a oposta, com a mesma falta de evidência.', c: 'Uma acusação sem base faria a direção se defender, em vez de verificar.' },
    { t: 'O canal deve ser encerrado, já que ninguém precisou dele durante todo esse tempo.', d: 'Supõe que falta de uso é falta de necessidade.', c: 'Se o motivo for medo ou desconhecimento, o fim do canal confirmaria que não vale a pena falar.' }],
  comp_txt: 'A unidade 1.3 ensina que ausência de evidência não é evidência de ausência. A 1.4 explica por que, aqui, o silêncio pode ter causa.',
  principio: 'Antes de comemorar o silêncio, verifique se era seguro falar.' }
]});
Object.assign(CONTEUDO, { glossario: CONTEUDO.glossario.concat([
  ['Ancoragem', 'Tendência de deixar o primeiro número ou ideia influenciar demais o julgamento seguinte.'],
  ['Conflito de interesses', 'Situação em que alguém decide em nome de outros e tem um interesse pessoal que pode influenciar a decisão.'],
  ['Custo afundado', 'Gasto que já ocorreu e não pode ser recuperado. Não deve pesar nas próximas decisões.'],
  ['Ética', 'Reflexão sobre o que devemos fazer e por quê, inclusive quando a lei permite mais de um caminho.'],
  ['Governança', 'Regras, papéis e controles que orientam como uma organização é dirigida e como quem decide presta contas.'],
  ['Hipótese', 'Explicação possível que ainda precisa ser testada.'],
  ['Modelo de negócio', 'Lógica pela qual uma organização cria, entrega e captura valor.'],
  ['Ponto percentual', 'Unidade da diferença entre duas porcentagens. De 20% para 25%, são 5 pontos percentuais.'],
  ['Proposta de valor', 'O benefício que uma organização promete a um grupo de clientes.'],
  ['Stakeholder', 'Pessoa ou grupo que pode afetar uma organização ou ser afetado por ela. Também chamado de parte interessada.'],
  ['Viés', 'Erro de raciocínio que tende a se repetir na mesma direção.'],
  ['Viés de confirmação', 'Tendência de procurar e valorizar o que apoia aquilo em que já acreditamos.']
]).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')) });
