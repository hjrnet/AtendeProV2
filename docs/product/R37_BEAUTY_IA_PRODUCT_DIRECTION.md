# R37 - AtendePro Beauty IA product direction

Status: CONCLUIDO  
Data-base: 2026-06-15  
Origem: direcao estrategica enviada em `ATENDEPRO_R37_RUMO_PRODUTO_VENDAVEL_BEAUTY_IA.md`.

## Decisao central

O AtendePro deve concentrar a proxima fase comercial em estetica primeiro, com Nutri depois.

Oferta inicial:

> AtendePro Beauty IA: gestao, precificacao e IA para estetica lucrativa.

Promessa:

> Descubra o lucro real de cada procedimento de estetica e saiba exatamente o que ajustar para ganhar mais.

O produto nao deve ser vendido inicialmente como uma suite generica para todas as verticais. A venda deve focar em lucro real por procedimento, precificacao, pacotes, estoque, validade, pos-venda e decisoes operacionais assistidas.

## Posicionamento

O cliente deve entender rapidamente:

- agenda cheia nao garante lucro;
- procedimento popular pode ter margem ruim;
- pacote com desconto pode destruir margem;
- produto vencendo vira dinheiro parado;
- estoque, tempo, taxa, sala, comissao e insumos precisam entrar no preco;
- a IA deve ajudar a explicar e priorizar acoes, nao tomar decisao clinica.

## ICP inicial

Prioridade:

- esteticista solo com agenda ativa;
- clinica pequena de estetica;
- studio facial/corporal;
- espaco de beleza com procedimentos;
- profissional que vende pacotes de sessoes;
- profissional que controla estoque em planilha, caderno ou memoria.

Evitar no piloto:

- redes/franquias;
- clinicas com financeiro complexo;
- cliente que quer apenas agenda barata;
- demanda por IA clinica ou diagnostico automatizado;
- operacao que exige fiscal/ERP completo no primeiro contato.

## Oferta do piloto

Em 7 dias, o profissional cadastra seus principais procedimentos e descobre quais realmente dao lucro.

Resultado esperado:

- 5 a 10 procedimentos cadastrados;
- 5 produtos/lotes cadastrados;
- 3 kits por procedimento;
- 1 pacote de sessoes simulado;
- 1 relatorio de lucro real;
- 3 acoes recomendadas pelo copiloto;
- pelo menos 1 ajuste real identificado em preco, pacote, compra ou retorno.

## Momento UAU

O usuario informa:

1. procedimento;
2. preco cobrado;
3. tempo medio;
4. insumos/produtos usados;
5. custo fixo, sala, taxa ou comissao aproximada;
6. margem desejada.

O sistema mostra:

- custo real;
- lucro estimado;
- margem;
- preco minimo;
- preco recomendado;
- status: saudavel, atencao, prejuizo ou sem dados;
- explicacao simples;
- acao recomendada.

## Regra de IA

A IA nao calcula dinheiro. O backend calcula custo, margem, preco minimo e preco recomendado.

A IA pode:

- explicar margem baixa;
- sugerir reajuste com base no calculo deterministico;
- sugerir limite de desconto;
- explicar impacto de taxa, comissao, sala ou insumo;
- sugerir uso operacional de produto proximo do vencimento quando ele ja faz parte de protocolos permitidos;
- sugerir retorno/recompra;
- preparar mensagem para aprovacao humana;
- gerar resumo semanal.

A IA nao pode:

- diagnosticar cliente;
- indicar procedimento clinico;
- interpretar foto/anamnese para decisao clinica;
- substituir profissional;
- alterar preco automaticamente;
- enviar mensagem automaticamente sem aprovacao;
- inventar benchmark;
- calcular margem sozinha;
- receber dados sensiveis sem necessidade.

## Escopo da R37

Concluido nesta release:

- direcao oficial Beauty IA;
- matriz vender agora / beta / demo / futuro;
- foco de navegacao Beauty IA;
- landing publica reposicionada para lucro real em estetica;
- calculadora publica ajustada para estetica;
- primeira versao do Painel de Lucro Real no workspace Beauty;
- especificacao segura do Copiloto de Lucro;
- roteiro de demo comercial;
- checklist de piloto/producao.

Fora do escopo:

- IA real integrada a LLM;
- pagamento em producao;
- WhatsApp oficial;
- assinatura digital real;
- mobile publicado em loja;
- Biomed/Fisio profundos;
- IA clinica;
- upload real de fotos antes/depois.
