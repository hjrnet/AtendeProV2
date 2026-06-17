# Politica de IA e minimizacao Beauty IA - R40

Versao: R40-2026-06-16
Status: base operacional obrigatoria para piloto controlado

## Escopo

O Beauty IA usa recomendacoes assistidas apenas para explicacao financeira e operacional de dados calculados pelo AtendePro, como custo real, preco minimo, preco recomendado, margem, lucro e riscos de estoque/pacote.

## Limites

- Nao realiza diagnostico, prescricao, triagem, prognostico ou recomendacao clinica.
- Nao interpreta fotos, anamnese, lesoes, sintomas ou condicoes de saude.
- Nao executa acao automatica sem aprovacao humana.
- Nao altera preco, agenda, estoque, pacote ou mensagem automaticamente.
- Nao treina modelo com dados reais do piloto.

## Minimizacao

O AtendePro deve usar apenas dados necessarios para a recomendacao financeira/operacional. Logs e auditorias devem registrar metadados minimos, sem nomes completos de cliente/paciente, contatos, documentos, fotos, anamnese ou texto clinico livre.

## Aprovacao humana

Qualquer sugestao acionavel deve ser revisada e aprovada pelo profissional ou responsavel da empresa piloto antes de virar alteracao comercial, tarefa operacional ou comunicacao ao cliente/paciente.

## Rastreabilidade

As respostas assistidas devem informar versao de politica, versao de prompt e disclaimer de limite financeiro/operacional.
