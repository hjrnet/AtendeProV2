# AtendePro Direcao Visual

## Status

Em decisao antes da R40.

## Objetivo

Definir a direcao visual oficial do AtendePro antes de iniciar producao controlada, LGPD e seguranca.

A decisao deve equilibrar:

- produto inicial vendavel Beauty IA;
- plataforma SaaS multiempresa e multi-area;
- operacao segura com dados reais;
- Admin SaaS, pagamentos, auditoria e suporte;
- experiencia limpa em desktop e mobile.

## Rota de comparacao

Rota local:

```text
/design-directions
```

A rota apresenta tres direcoes navegaveis com o mesmo conteudo-base:

- landing;
- planos;
- login;
- shell/app.

## Menu de tema

A rota `/design-directions` tambem possui um menu de tema persistente.

Temas disponiveis:

- Clinico Premium.
- Beauty IA Comercial.
- SaaS Executivo.

A escolha fica salva no navegador com a chave:

```text
atendepro.design.theme.v1
```

E tambem fica refletida na URL, por exemplo:

```text
/design-directions?tema=clinico-premium
/design-directions?tema=beauty-comercial
/design-directions?tema=saas-executivo
```

Esse parametro permite recarregar, favoritar ou compartilhar a tela ja com o tema escolhido.

Nesta etapa, a persistencia vale apenas para a tela de decisao visual. Ela ainda nao altera globalmente `/`, `/planos`, `/login` ou `/app`.

## Direcao 1 - Clinico Premium

Proposta:

- saude, confianca e privacidade;
- visual calmo para uso profissional recorrente;
- bom encaixe para LGPD, dados reais e multi-area.

Melhor uso:

- plataforma oficial ampla;
- telas logadas com dados sensiveis;
- onboarding de clinicas e studios que valorizam seriedade.

Risco:

- pode ser menos forte comercialmente para Beauty IA se a promessa de lucro ficar discreta.

## Direcao 2 - Beauty IA Comercial

Proposta:

- foco em lucro real, piloto pago e conversao;
- linguagem visual mais energica para estetica e beleza;
- melhor leitura para landing, planos e demo comercial.

Melhor uso:

- produto inicial Beauty IA;
- funil de piloto pago;
- paginas publicas e apresentacao de valor.

Risco:

- pode parecer comercial demais para verticais clinicas ou telas de governanca.

## Direcao 3 - SaaS Executivo

Proposta:

- cockpit operacional mais denso;
- foco em Admin SaaS, pagamentos, auditoria e empresas;
- leitura mais executiva para operacao e suporte.

Melhor uso:

- Admin SaaS;
- observabilidade;
- pagamentos;
- gestao multiempresa.

Risco:

- pode parecer frio para capturar profissional solo no topo do funil Beauty IA.

## Recomendacao tecnica inicial

Usar uma decisao combinada, se o usuario aprovar:

- **Beauty IA Comercial** para paginas publicas, funil de piloto e promessa de lucro real;
- **Clinico Premium** como base do produto logado e telas com dados sensiveis;
- **SaaS Executivo** para Admin SaaS, pagamentos, auditoria e operacao interna.

Se for obrigatorio escolher uma unica direcao para todo o produto, a recomendacao inicial e:

```text
Clinico Premium com acentos Beauty IA Comercial nas paginas de venda.
```

## Criterios de escolha

- Clareza da promessa em ate 5 segundos.
- Confianca para inserir dados reais.
- Compatibilidade com Beauty IA como produto inicial.
- Compatibilidade com AtendePro como SaaS multi-area.
- Boa leitura de cards, tabelas, formularios e estados vazios.
- Mobile sem excesso visual.
- Desktop sem cara de landing vazia quando o usuario esta operando o sistema.

## Proxima decisao humana

Escolher uma das opcoes:

1. Clinico Premium como identidade oficial.
2. Beauty IA Comercial como identidade oficial.
3. SaaS Executivo como identidade oficial.
4. Hibrido recomendado: Clinico Premium no app, Beauty IA Comercial no comercial e SaaS Executivo no Admin.

Depois da escolha, abrir uma task de aplicacao visual oficial antes da R40.

## Proxima task candidata

Depois da escolha do tema ou aprovacao do hibrido, criar uma task para aplicar a direcao visual oficial no produto real:

- paginas publicas;
- login;
- shell logado;
- componentes comuns;
- Admin SaaS quando fizer sentido.
