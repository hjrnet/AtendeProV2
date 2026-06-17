# R40 - Politica de IA e minimizacao de dados sensiveis

Status: vigente para piloto controlado
Versao da politica: POLITICA_IA_MINIMIZACAO_R40_V1
Versao de prompt aprovada: COPILOTO_LUCRO_R40_V1
Release: R40

## Objetivo

Definir guardrails para que o Beauty IA use IA apenas como explicacao financeira e operacional, com minimizacao de dados pessoais e sensiveis, sem decisao clinica, sem automacao autonoma e sem treinamento com dados reais do piloto.

## Escopo permitido

- Explicar custo real, preco minimo, preco recomendado, margem e lucro ja calculados pelo backend.
- Priorizar riscos operacionais de margem, estoque, validade, pacote, desconto, taxa, sala, tempo e comissao.
- Preparar sugestoes de acao comercial ou operacional para revisao humana.
- Registrar metadados minimos de geracao para auditoria.

## Dados permitidos

- IDs internos de empresa, usuario e simulacao.
- Nome do procedimento quando necessario para a interface.
- Valores financeiros ja calculados pelo backend.
- Status de margem e indicadores operacionais resumidos.
- Versoes da politica e do prompt.

## Dados proibidos em prompt/log

- Fotos, anamnese, sintomas, lesoes, historico clinico e observacoes livres sensiveis.
- Documento, telefone, email, endereco ou nome completo de cliente/paciente.
- Conteudo integral de prontuario, ficha estetica, termo, diario, mensagem ou suporte.
- Segredos, tokens, payloads financeiros ou webhooks.

## Saida obrigatoria

Toda resposta assistida deve conter:

- `policyVersion = POLITICA_IA_MINIMIZACAO_R40_V1`;
- `promptVersion = COPILOTO_LUCRO_R40_V1`;
- disclaimer financeiro/operacional;
- `requerAprovacaoHumana = true` para qualquer sugestao acionavel;
- nenhuma promessa clinica, diagnostica ou automatica.

## Logs e auditoria

Registrar apenas:

- empresa;
- usuario quando disponivel;
- simulacao ou referencia interna;
- status de margem;
- quantidade de sugestoes;
- versao da politica;
- versao do prompt;
- origem operacional.

Nao registrar prompt completo, resposta completa, dados clinicos, nomes de cliente/paciente ou campos livres sensiveis.

## Bloqueios

- Nao diagnosticar, prescrever, triar, prognosticar ou indicar tratamento.
- Nao interpretar imagem, anamnese, lesao, sintoma ou condicao de saude.
- Nao alterar preco, pacote, estoque, agenda ou mensagem automaticamente.
- Nao enviar WhatsApp, email, SMS ou notificacao automaticamente.
- Nao usar dados reais para treinamento de modelo.
- Nao conectar provedor LLM externo sem nova task de DPIA/minimizacao, secrets e auditoria.

## Criterios de aceite

- Politica referenciada nos documentos legais e de producao R40.
- Backend retorna versoes, disclaimer e aprovacao humana obrigatoria.
- Auditoria registra metadados minimos.
- UI informa limite financeiro/operacional de forma visivel.
- Testes focados validam contrato e catalogo legal.
