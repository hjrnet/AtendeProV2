# R45 — Validacao Operacional Nutri Comercial MVP

## Checklist

- Endpoint comercial protegido pelo mesmo fluxo de permissao de verticais e empresa.
- DTOs proprios na API, sem expor entidade JPA.
- Dados calculados a partir de tabelas ja existentes.
- Tela adicionada no menu do workspace Nutri Pro.
- Templates exibidos apenas para copia manual.
- Sem envio automatico e sem IA clinica.

## Riscos conhecidos

- Precificacao usa referencia administrativa padrao e deve virar configuravel em release futura.
- Receita prevista e uma estimativa comercial simples, nao um extrato financeiro.
- Oportunidades dependem da qualidade de agenda, planos e diario alimentar registrados.

## Go/no-go

GO para homologacao local do MVP comercial Nutri.
