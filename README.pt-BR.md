# Clínica / Vue 3

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

App clínico em Vue 3 + Tailwind: site da clínica (especialidades, corpo clínico) e área do médico/recepção com dashboard, agenda de consultas, pacientes, prontuário eletrônico (evolução, prescrição, exames) com alertas de alergia, prescrições e exames. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Prontuário eletrônico: evolução, prescrição e exames
- Alertas de alergia sempre visíveis na ficha
- Pacientes com histórico e agenda de consultas
- Dashboard: consultas, ocupação e por especialidade
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Especialidades: Corpo clínico e serviços
- Prontuário: Evolução, prescrição, exames
- Pacientes: Ficha e histórico
- Dashboard: Consultas e ocupação

## Stack

- Vue 3
- TypeScript
- Vite 6
- Tailwind CSS v4
- Pinia
- Vue Router 4
- ApexCharts
- VeeValidate

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `medico@clinica.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, clinic, layout, ui
├── composables/
├── data/
├── i18n/  locales
├── lib/
├── router/
├── stores/
├── views/  app, public
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- React 19: https://github.com/danilo62x/clinic-react
- Angular 19: https://github.com/danilo62x/clinic-angular
- Laravel 11: https://github.com/danilo62x/clinic-laravel
- HTML estático: https://github.com/danilo62x/clinic-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
