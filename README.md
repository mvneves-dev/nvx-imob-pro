# NVX Imob Pro

Plataforma client-side de gestão imobiliária, contratos e administração de locações.

![React](https://img.shields.io/badge/React-React-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06b6d4?logo=tailwindcss&logoColor=white)

## Visão geral

O NVX Imob Pro organiza a operação de uma imobiliária brasileira em uma única aplicação: carteira de imóveis, relacionamento com clientes, visitas, contratos e repasses de locação. Os fluxos refletem rotinas encontradas em plataformas comerciais como Vista, Jetimob e Kenlo.

A aplicação funciona integralmente no navegador. Os dados são persistidos em `localStorage`, os relatórios são exportados em CSV compatível com planilhas brasileiras e o estado completo pode ser exportado ou importado em JSON. O projeto inclui dados de demonstração realistas para uma imobiliária em São Paulo.

## Módulos

- **Dashboard:** VGV, ocupação, atividade comercial e inadimplência; gráficos SVG para carteira por status e tipologia, fluxo de locação e funil de leads.
- **Carteira de imóveis:** grade e tabela, filtros combináveis, exportação CSV, ficha 360°, fotos em Data URL e leads compatíveis.
- **Matching automático:** classificação determinística de 0 a 100 com critérios atendidos e divergências entre perfil de busca e imóvel.
- **Simulador SAC e Price:** conversão de taxa anual em mensal, comparativo de parcelas e juros, curvas SVG, saldo devedor e cronograma exportável.
- **Leads e visitas:** funil Kanban com movimentação entre etapas, filtros, pesquisa de imóveis compatíveis e agenda com detecção de conflito de horário.
- **Contratos:** criação e acompanhamento de locações e vendas, assinatura desenhada em Canvas e documento de impressão A4.
- **Aluguéis e repasses:** faturas por competência, composição de cobrança, taxa de administração, inadimplência e fluxo de repasse ao proprietário.
- **Configurações:** cadastro da imobiliária, equipe e proprietários, além de backup e restauração de dados locais.

## Engenharia

- TypeScript estrito, sem `any` e sem supressões de verificação de tipos.
- Matching multicritério determinístico com compatibilidade por finalidade, tipologia, preço, localização, área, dormitórios, vagas, pets e financiamento.
- Financiamento SAC e Price calculado mês a mês, com renda mínima recomendada limitada a 30% de comprometimento.
- Ativação de locação atualiza o estado do imóvel e cria faturas futuras sem duplicar competências existentes.
- Controle de acesso simulado por perfil e corretor ativo, com escopos distintos para administração, corretagem e financeiro.
- Persistência local validada com fallback para dados iniciais, exportação CSV com BOM UTF-8 e impressão de contratos em A4.

## Perfis de acesso

| Perfil | Escopo principal |
| --- | --- |
| Administrador | Operação completa, cadastros, contratos, repasses, equipe, padrões e backup. |
| Corretor | Carteira, leads e visitas próprios, matching, simulador e contratos vinculados. |
| Financeiro | Contratos, cobrança, repasses, inadimplência, proprietários e backup. |

## Estrutura

```text
src/
├── components/
│   ├── contracts/       # Contratos, documento A4 e assinatura
│   ├── dashboard/       # Indicadores e gráficos SVG
│   ├── layout/          # Sidebar e cabeçalho
│   ├── leads/           # Funil, agenda e formulários
│   ├── matching/        # Central de compatibilidade
│   ├── properties/      # Carteira, ficha, formulário e fotos
│   ├── rentals/         # Faturas e resumo de repasses
│   ├── settings/        # Equipe, proprietários e backup
│   └── simulator/       # Financiamento SAC e Price
├── data/                # Dados iniciais da NVX Prime
├── hooks/               # Store global persistido localmente
├── types/               # Tipos do domínio imobiliário
└── utils/               # Cálculos, formatação, matching e CSV
```

## Executar localmente

Requer Node.js e npm instalados.

```bash
git clone https://github.com/mvneves-dev/nvx-imob-pro.git
cd nvx-imob-pro
npm install
npm run dev
```

Para gerar a compilação de produção:

```bash
npm run build
```

## Autor

**Marcus Vinícius Neves** · [github.com/mvneves-dev](https://github.com/mvneves-dev)
