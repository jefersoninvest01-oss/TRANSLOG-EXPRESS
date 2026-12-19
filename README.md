# 🚛 TransLog Express — Plataforma de Logística, Simulação de Frete & Gestão de Frota

Aplicação web desenvolvida para apresentação de serviços de transporte de cargas, simulação interativa de rotas rodoviárias (11 cidades) e rodofluviais (5 portos) selecionadas e gerenciamento operacional de motoristas.

Acesse o projeto online: [https://jefersoninvest01-oss.github.io/TRANSLOG-EXPRESS/](https://jefersoninvest01-oss.github.io/TRANSLOG-EXPRESS/)

---

## 🖥️ Prévia do Projeto

![Prévia Desktop e Mobile](./IMG/preview.jpg)

---

## 📌 Funcionalidades

- **Layout Responsivo & Design Dark Neon:** Interface adaptada para celulares, tablets, notebooks e monitores ultrawide (Mobile-First).
- **Simulador Cartográfico Real:**
  - **Modal Rodoviário:** Integração com mapa interativo ([OpenStreetMap](https://www.openstreetmap.org/)) e cálculo de rotas reais por rodovias via API OSRM.
  - **Modal Rodofluvial:** Simulação integrada de transporte rodoviário e fluvial atendendo polos da Região Norte (AM, PA, RO, AP).
- **Cálculo Tarifário Detalhado:** Estimativa baseada na distância real (km) entre estados, peso bruto, estimativas de **Ad Valorem + GRIS**, pedágios e prazo de entrega em dias úteis.
- **Painel Gerenciador de Motoristas (CRUD + LocalStorage):** Cadastro de condutores (CNH, placa, veículo e rota), filtros por disponibilidade (*Disponível*, *Em Rota*, *Manutenção*) e indicadores rápidos (KPIs) da frota.
- **Rastreamento de Cargas:** Consulta demonstrativa com códigos de demonstração (`TL1001BR` e `TL2026BA`).
- **Canais de Atendimento Integrados:** Envio real de cotações e chamados de suporte por e-mail via API e botão flutuante para contato direto no WhatsApp.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e acessibilidade (WAI-ARIA).
- **CSS3 Moderno:**
  - CSS Grid e Flexbox para layouts fluidos;
  - Variáveis CSS (`:root`) e tipografia responsiva com `clamp()`;
  - Glassmorphism, cursores personalizados e efeitos de iluminação/shimmer em CSS puro.
- **JavaScript (Vanilla ES6+):**
  - Manipulação dinâmica de DOM e persistência de dados no navegador com `localStorage`;
  - Consumo assíncrono (`fetch`) de APIs externas para roteamento geográfico e envio de formulários.
- **Bibliotecas & Serviços Externos:**
  - [Leaflet.js](https://leafletjs.com/) — Renderização de mapas interativos;
  - [OpenStreetMap](https://www.openstreetmap.org/) & **OSRM** — Camada cartográfica e cálculo de rotas reais;
  - [Web3Forms](https://web3forms.com/) — Envio de formulários diretamente para e-mail sem necessidade de backend próprio.

---

## 📂 Estrutura do Projeto

```text
ProjetoTransporte/
├── IMG/
│   ├── caminhao-bg.jpg    # Imagem principal da seção Hero
│   └── preview.jpg        # Mockup das versões Desktop e Mobile
├── index.html             # Estrutura semântica da aplicação
├── styles.css             # Estilização temática e responsividade
├── scripts.js             # Painel de motoristas (CRUD + localStorage)
└── README.md              # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

1. Clone o repositório ou baixe os arquivos:
   ```bash
   git clone https://github.com/jefersoninvest01-oss/TRANSLOG-EXPRESS.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd TRANSLOG-EXPRESS
   ```
3. Abra a pasta no **VS Code** e inicie com a extensão **Live Server** (clique com o botão direito em `index.html` ➔ *Open with Live Server*) para habilitar o envio de e-mails e o carregamento das rotas no mapa.
