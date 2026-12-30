# Documentos do ciclo

Adapte o tamanho ao projeto. Use IDs estáveis e substitua os exemplos pelas evidências reais. Mantenha o plano e o backlog separados para que a aprovação anteceda os testes.

## PLANO-TDD.md

- **Escopo e revisão** — nome, revisão, estado (rascunho, aguardando aprovação, aprovado ou em revisão) e referência da aprovação, se houver.
- **Fontes** — documento e seção, interfaces e testes existentes com caminhos. Informe a versão ou commit se conhecido.
- **Objetivo** — quem usa, o que muda e o que permanece igual.
- **Decisões** — indique a dúvida, a resposta do desenvolvedor e os critérios afetados. Mantenha as pendências visíveis.
- **MVPs** — resultado mínimo, dependências e ordem de execução. Liste o que fica fora do escopo.
- **Estratégia de teste** — ambiente, recursos isolados, comando inicial, comandos por MVP e verificação conjunta.

| MVP | Requisito e origem | Critério | Dado | Quando | Então | Nível e alvo do teste |
|---|---|---|---|---|---|---|
| M01 | R01 · campanha, decisão D01 | C01 | Subtotal de 10.000 centavos | Calcular frete | Retornar 0 | Unitário · frete.test.mjs |

Ao enviar o plano para revisão, mencione o arquivo e a versão. Exemplo de pergunta — “Você aprova a revisão 2 do PLANO-TDD.md para criar e executar os testes de todos os MVPs descritos?”

## BACKLOG-GREEN.md

Identifique o plano aprovado e o comando de referência inicial. Se houver execução parcial, sinalize isso no início. Repita a seção abaixo dentro do mesmo arquivo para cada MVP. Deixe claro quais testes são novos e quais já existiam.

### M01 · Frete grátis no limite

**Prioridade e dependências** — primeira entrega, sem dependências.

| Critério | Arquivo e teste | Resultado | Esperado | Observado |
|---|---|---|---|---|
| C01 | frete.test.mjs · frete grátis em R$ 100 | Red confirmado | 0 centavos | 1.500 centavos |
| C02 | frete.test.mjs · cobra R$ 15 em R$ 99,99 | Já atendido | 1.500 centavos | 1.500 centavos |

**Tarefa do desenvolvedor**

- [ ] R01 / C01 — Conceder frete grátis em R$ 100 mantendo a cobrança abaixo do limite.

**Como validar** — Execute `node --test frete.test.mjs`. Para concluir M01, C01 e C02 devem passar sem regressões. Liste os comandos reais com o diretório de trabalho.

**Pendências** — se um critério não foi exercitado, indique o motivo, a ação necessária e o comando para retomar. Não use valores observados fictícios.

## Fechamento

Registre o resultado da execução conjunta e falhas pré-existentes. Se houver mais de um MVP, inclua uma visão geral com dependências e quantidades por estado. Evite duplicar a mesma tarefa em vários MVPs. Preserve marcações manuais e registre mudanças de estado nas próximas rodadas.
