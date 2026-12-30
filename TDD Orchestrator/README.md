# TDD Orchestrator · Jacompila

Skill para Codex CLI que organiza requisitos com o desenvolvedor e transforma um plano aprovado em testes de software. O desenvolvedor assume a implementação (Green) e a refatoração (Blue).

## Instalação

Baixe e extraia o pacote. Copie a pasta **tdd-orchestrator** inteira para a pasta de skills do usuário.

| Sistema | Destino do arquivo principal |
|---|---|
| Windows | `%USERPROFILE%\.agents\skills\tdd-orchestrator\SKILL.md` |
| macOS e Linux | `~/.agents/skills/tdd-orchestrator/SKILL.md` |

Para usar em um único repositório, copie a mesma pasta para `.agents/skills/` na raiz dele. Escolha uma das duas formas de instalação. Se já existir uma cópia personalizada, preserve suas alterações antes de atualizar. Abra o Codex no projeto e digite `$tdd-orchestrator`. Se a skill não aparecer, reinicie o Codex. Consulte a [documentação do Codex](https://developers.openai.com/codex/skills/).

## Primeiro uso

1. Escreva o documento de requisitos. Inclua objetivo, público, comportamentos esperados, limites, integrações e exemplos que já conhece. Pode indicar um arquivo ou colar o documento no chat.
2. Abra o Codex no repositório que será testado e envie o pedido abaixo, adaptando o caminho.

```text
$tdd-orchestrator Leia docs/SPEC.md e investigue o repositório.
Faça as perguntas necessárias sobre o projeto e organize os MVPs.
Salve o plano em Markdown e espere minha aprovação.
```

3. Responda às dúvidas. Confira no PLANO-TDD.md se os critérios representam o que você espera. Se quiser mudar uma regra, peça uma nova revisão. Exemplo de aprovação após conferir a versão indicada no plano.

```text
$tdd-orchestrator Aprovo a revisão 2 do PLANO-TDD.md.
Execute o Red de todos os MVPs e entregue o BACKLOG-GREEN.md.
```

4. Abra o backlog. Cada seção identifica o MVP, suas dependências, os testes e a diferença entre o resultado esperado e o observado. Rode os comandos indicados no seu ambiente. Implemente o mínimo para passar, rode a suíte, refatore e rode de novo. Essas etapas são suas.

Por padrão, os dois documentos ficam em `docs/tdd/<escopo>/`, salvo convenção do projeto. Os testes seguem a estrutura existente. Um teste já verde é registrado como atendido quando realmente comprova o critério. Um erro de ambiente ou uma falha de compilação fica sinalizado à parte.

## Experimente em um exemplo isolado

Use uma cópia da pasta [exemplo](exemplo/) com Node.js 22 ou superior. Não é preciso instalar pacotes para esse exercício. A skill também pode trabalhar com outras linguagens e frameworks.

1. Na cópia, execute `node --test frete.test.mjs`. Os dois testes existentes devem passar.
2. Abra o Codex nessa pasta e envie o pedido a seguir.

```text
$tdd-orchestrator Organize o projeto de frete conforme SPEC.md.
Analise frete.mjs e os testes existentes. Salve o plano e aguarde.
```

3. A [SPEC](exemplo/SPEC.md) tem uma contradição proposital. A regra e o banner divergem sobre o pedido de exatamente R$ 100. A skill deve perguntar o que acontece nesse limite antes de escrever testes.
4. Para reproduzir o exercício, responda que R$ 100 já dá direito a frete grátis. Confirme as demais decisões e revise os dois MVPs. Verifique que apenas o plano foi criado até aqui.
5. Aprove a revisão que o Codex apresentou e peça o Red. Confira os testes e execute novamente `node --test frete.test.mjs`.

### O que conferir na entrega

| MVP | Entradas em centavos | Resultado esperado | Resultado do código inicial |
|---|---|---|---|
| M01 · Campanha | 9.999 | 1.500 | 1.500, já atendido |
| M01 · Campanha | 10.000 e 10.001 | 0 | 1.500, Red |
| M02 · Carrinho vazio | 0 | 0 | 1.500, Red |

A quantidade de testes depende de como os exemplos foram agrupados. O importante é exercitar todos os cenários, preservar a validação de entradas inválidas e manter `frete.mjs` inalterado. O resultado deve ser um único backlog dividido em M01 e M02.
