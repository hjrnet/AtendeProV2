# Nutri Dashboard Profissional R47

## Objetivo de negocio

Dar a nutricionista uma primeira tela de comando para entender carteira, agenda, producao operacional, adesao administrativa, riscos comerciais e proximas acoes sem sair do Inicio Nutri.

## Funcionalidades entregues

- Dashboard Nutri Pro como primeira tela do workspace Nutri.
- KPIs executivos para carteira ativa, agenda hoje, proximos 7 dias, planos ativos, pacientes sem retorno futuro, receita prevista, pacientes com plano ativo e alertas de preco.
- Grafico de movimento dos proximos 7 dias, separando atendimentos e retornos.
- Grafico de carteira e adesao usando relatorio gerencial Nutri quando disponivel.
- Grafico de producao operacional com planos, avaliacoes, exames, documentos, precificacao e alertas.
- Bloco de proxima melhor acao com prioridades administrativas.
- Acoes prioritarias preservadas para gasto energetico, exames e plano alimentar.
- Agenda resumida, pacientes recentes e pulso comercial na lateral.
- Microcopy profissional para titulos, descricoes, estados vazios e prioridades, com foco em clareza, decisao e valor percebido.

## Fontes de dados

- `GET /api/nutri-pro/visao`
- `GET /api/agenda/compromissos`
- `GET /api/nutri-pro/relatorios/gerencial`
- `GET /api/nutri-pro/comercial`

## Limites de produto

- Dashboard administrativo/comercial.
- Sem IA clinica.
- Sem diagnostico.
- Sem prescricao automatica.
- Sem recomendacao nutricional automatizada.

## Valor para a operacao

A home deixa de ser apenas uma lista de cards e passa a orientar decisao: o que esta acontecendo hoje, onde ha risco comercial, onde existe producao acumulada e qual acao deve ser tomada primeiro.

## Diretriz de texto

Os textos foram revisados para reduzir ambiguidade, antecipar o proximo passo, evitar jargoes desnecessarios e dar feedback claro sobre estado, acao e valor de negocio.
