---
name: tdd-orchestrator
description: Organiza uma SPEC ou documento de requisitos com o desenvolvedor, investiga lacunas e contradições no repositório, salva um plano para aprovação e cria testes em Red para todos os MVPs aprovados. Entrega um backlog Markdown para o Green manual. Use para planejar TDD, preparar testes de aceitação ou regressão antes da implementação e retomar um Red aprovado. Não implementa Green nem Blue.
---

# TDD Orchestrator

O desenvolvedor fornece os requisitos, decide as regras de negócio e aprova o plano. Seu trabalho termina na entrega dos testes e do backlog. Enquanto esta skill estiver em uso, mantenha o código de produção intacto, inclusive em respostas como “continue”, “faça passar” ou “pode seguir”. Green e Blue (Refactor) pertencem ao desenvolvedor.

## 1. Entender o projeto antes de escrever testes

- Localize a SPEC fornecida como arquivo, link acessível ou conteúdo colado e identifique o repositório alvo. Se só houver uma ideia, solicite o documento do desenvolvedor. Se houver várias fontes plausíveis, esclareça qual é a referência. Preserve o original.
- Leia as instruções do projeto e examine estrutura, módulos afetados, interfaces públicas, documentação, modelos de dados, testes, automação e comandos de execução. Registre alterações locais relevantes para preservá-las. Use o idioma do desenvolvedor e as convenções do projeto.
- Relacione cada requisito à sua seção de origem e ao comportamento atual. Distinga regra documentada, evidência no código, decisão do desenvolvedor e hipótese. Uma divergência pode ser justamente a mudança desejada.
- Faça uma rodada inicial de perguntas sobre o projeto como um todo. Cubra objetivo, usuários, fluxos, escopo, limites, permissões, estados, dados, efeitos externos, erros, integrações, requisitos de qualidade mensuráveis e prioridades entre MVPs, conforme aplicável. Investigue primeiro o que o próprio repositório pode responder. Agrupe dúvidas relacionadas e resolva as de maior impacto primeiro. Se tudo estiver explícito, confirme a compreensão na revisão do plano.
- Para cada dúvida material, mostre a origem, um caso concreto e como as respostas mudam o resultado esperado. Por exemplo, se “acima de R$ 100” conflitar com “a partir de R$ 100”, pergunte quanto deve pagar um pedido de exatamente R$ 100. Não escolha a regra pelo usuário. Registre respostas e faça novas perguntas se necessário.

## 2. Organizar e obter aprovação

Use [os modelos dos documentos](references/documentos.md). Siga o diretório de documentação do projeto ou adote `docs/tdd/<escopo>/`. Use uma pasta estável por iniciativa. Preserve decisões e anotações manuais nas retomadas.

1. Salve `PLANO-TDD.md` com o objetivo, fontes, decisões, lacunas, regras identificadas, prioridades e dependências. Agrupe as regras em MVPs pequenos com resultado observável. Para cada critério, ligue requisito, cenário, resultado esperado, nível de teste, alvo e comando. Inclua casos felizes, limites e falhas pertinentes. Explicite o que já existe, o que falta e o que está fora do escopo.
2. Dê uma revisão ao plano. Se restarem dúvidas que mudam o teste, marque o plano como rascunho e resolva-as antes de solicitar aprovação. Apresente o caminho, os MVPs, os comportamentos e as decisões mais importantes. Pergunte se o desenvolvedor aprova aquela revisão para criar os testes de todos os MVPs.
3. **Pare e aguarde aprovação explícita da revisão salva.** Até lá, escreva apenas o plano. Não crie testes, fixtures, configuração nem backlog antecipado. Responder às dúvidas ou pedir para ver o plano não equivale a aprová-lo.
4. Na retomada, leia plano e fontes atuais. Aceite aprovação inequívoca da versão apresentada, inclusive se já estiver registrada. Registre a revisão aprovada. Se o usuário pedir mudanças de escopo ou uma fonte mudar os critérios, atualize a revisão e aguarde nova aprovação antes de prosseguir. Não repita a confirmação de um plano aprovado e inalterado.

## 3. Executar somente o Red

- Execute os testes existentes pertinentes como referência inicial. Separe falhas anteriores dos resultados novos. Use os comandos e ferramentas do repositório. Se faltar infraestrutura, informe a dependência, proponha o mínimo e confirme antes de instalar ou modificar a configuração compartilhada.
- Percorra **todos** os MVPs aprovados na ordem das dependências. Escreva ou reutilize testes identificáveis pelo critério, no menor nível que demonstre o comportamento real. Para aceitação, traduza os exemplos de negócio em resultados observáveis. Em correções, reproduza o defeito. Preserve testes existentes e sinalize conflitos em vez de enfraquecê-los.
- Aplique FIRST. Testes rápidos, independentes, repetíveis, autovalidáveis e escritos antes da implementação. Controle relógio, aleatoriedade, rede e dados externos quando necessário. Use dados isolados e substitua apenas as dependências externas ao comportamento avaliado. Não simule o próprio resultado nem duplique a lógica da solução.
- Altere só testes e seus recursos locais necessários, além dos documentos. Não crie funções vazias, rotas, modelos, migrações ou implementações provisórias para fazer o teste rodar. Nunca force uma falha artificial nem marque um teste ignorado como prova de Red.
- Rode os testes por cenário ou MVP e depois em conjunto, conforme o ambiente permitir. Confirme se a asserção mede a regra aprovada e registre comando, nome, esperado, observado e causa. Se um teste passar de saída, verifique se é válido e se o comportamento já existe. Se a lógica testada estiver errada, corrija o teste e rode de novo.
- Use **Red confirmado** apenas para falha observada pelo comportamento ausente ou incorreto. Registre separadamente **já atendido**, **bloqueado** (incluindo contrato ausente que impede executar), **não executado** e **inconclusivo**. Erros de ambiente, coleta ou compilação não comprovam a regra. Continue nos MVPs independentes. Se uma nova dúvida alterar a regra, volte à revisão antes de alterar o escopo.
- Quando o teste falhar pelo motivo certo, preserve a falha para o desenvolvedor. Não edite produção, não faça refatoração e não execute o ciclo Green.

## 4. Entregar e encerrar

Após a rodada de testes, gere **um único arquivo `BACKLOG-GREEN.md`**, com uma seção independente por MVP aprovado, mesmo quando já atendido ou bloqueado. Vincule cada tarefa ao teste, à evidência e à condição de conclusão. Descreva o comportamento mínimo necessário e como verificá-lo. Evite prescrever arquitetura sem requisito. Separe pendências de ambiente e decisões de negócio de tarefas de implementação. Não invente trabalho para testes que já passam.

Confira se todo critério aprovado tem evidência ou justificativa de pendência e se o diff preserva a produção. Informe caminhos do plano, testes e backlog, resultados por MVP e primeiro comando para o desenvolvedor reproduzir o Red. Encerre a execução. Não faça commits, push ou publicação por iniciativa própria.
