# Calendário Escala 2x2

**Status: projeto pessoal/estudo, sem publicação oficial.**

Este projeto exibe um calendário visual baseado na escala de trabalho **2x2** (2 dias de trabalho, 2 dias de folga), iniciando a contagem em **10 de junho de 2025**.

## Funcionalidades

- Calendário mensal com cores:
  - **Cinza:** dias de trabalho
  - **Verde:** dias de folga
  - **Vermelho:** feriados (pré-configurados)
- Numeração das semanas do ano alinhada com as datas
- Seleção de qualquer mês/ano entre 2025 e 2029
- Design responsivo (funciona em dispositivos móveis)

## Como alterar a data de início da escala

Se você deseja iniciar a contagem da escala em outra data (ex: primeiro dia de trabalho de outro funcionário), siga estes passos:

1. Acesse o arquivo `work_calendar/static/js/script.js`.
2. Na primeira linha, edite a data conforme necessário:

```js
const startDate = new Date('2025-06-10'); // Substitua por outra data de início, como '2026-01-01'
