# Simulador Bradesco Net Empresas

Sistema profissional para geração de simulações bancárias do Bradesco Net Empresa com **parser automático**, **PDF de alta qualidade** e **imagem estilo "print da tela"**.

## 🎯 Funcionalidades

### 📋 Parser Automático
Cole o texto no formato Bradesco/Receita Federal e o sistema extrai automaticamente:
- Razão Social, CNPJ, Situação, Segmento, Capital Social
- Telefone, Email, Cidade/UF, Inscrições
- Sócios (nome, CPF, cargo, telefone, status)
- Suporta múltiplos sócios

### 📄 5 Tipos de Simulação
| Simulação | Descrição |
|-----------|-----------|
| **Pendência Atualização** | Alerta de cadastro desatualizado >180 dias (CMN 4.967) |
| **PRONAMPE Capital Giro** | Crédito com garantia FGO, taxa Selic+6%, carência 11 meses |
| **Análise de Crédito/Limite** | Conta Garantida, Cheque Especial, Cartão BNDES |
| **Capital de Giro Comum** | Tabela Price, taxa personalizada, CET, IOF |
| **Antecipação Recebíveis** | Desconto duplicatas/boletos, taxa mensal, prazo médio |

### 📤 Saídas Profissionais
- **PDF A4** - Layout oficial Bradesco (logo vermelho #E60012, tabelas, alertas, protocolo BRD)
- **Imagem PNG 2x** - Réplica exata da tela do Net Empresa (header, navegação, cards, botões)

## 🚀 Como Usar

### Opção 1: Abrir direto no navegador
```bash
# Duplo clique no index.html ou
open index.html
```

### Opção 2: Via terminal
```bash
cd bradesco-simulador
# Abre no navegador padrão
xdg-open index.html   # Linux
open index.html       # macOS
start index.html      # Windows
```

## 📝 Formato de Entrada (Parser)

Cole textos neste formato:
```
########################################################
[======================================================]
         MINHA EMPRESA LTDA
[======================================================]

➤ CNPJ           : 44.471.158/0001-15
➤ SITUACAO       : ATIVA
➤ SEGMENTO       : MICROEMPRESA (ME)
➤ CAPITAL        : R$ 30.000,00
➤ TELEFONE       : 6293513215 CELULAR
➤ EMAIL          : email@teste.com
➤ CIDADE/UF      : GOIANIA/GO
......................................................
♚ SOCIO MASTER
➤ NOME           : JOAO SILVA
➤ CPF            : 123.456.789-00
➤ TELEFONE       : *********12 > 62992689312 CELULAR GOV
➤ CARTOESPJ      : [ SIM ]
➤ STATUS         : [CONFIRMADO]
......................................................
########################################################
```

### Atalhos
- `Ctrl+E` - Carrega exemplo real
- `Ctrl+M` - Carrega mock rápido (aba parser)

## 🧪 Testes

```bash
# Testes unitários (Node.js)
node run-tests.js

# Testes visuais no navegador
open test-suite.html
```

### Cobertura: 47 testes ✅
| Categoria | Testes | Status |
|-----------|--------|--------|
| Parser | 13 | ✅ 100% |
| Cálculos | 9 | ✅ 100% |
| PDF | 10 | ✅ 100% |
| Imagem | 10 | ✅ 100% |
| UI/UX | 5 | ✅ 100% |

## 🏗️ Arquitetura

```
bradesco-simulador/
├── index.html          # App principal (single-file, zero build)
├── test-suite.html     # Suite visual de testes no browser
├── run-tests.js        # Testes unitários Node.js
├── test-runner.html    # Testes simples (legado)
└── README.md
```

### Tecnologias
- **Tailwind CSS** (via CDN) - Estilização
- **jsPDF** (via CDN) - Geração PDF
- **html2canvas** (via CDN) - Captura de tela para imagem
- **Vanilla JS** - Zero dependências de build
- **Fontes**: Inter + Roboto Mono

## 📋 Exemplos de Saída

### PDF Gerado
- Header com logo Bradesco vermelho
- Seção "Dados da Empresa" (grid 2 colunas)
- Seção "Quadro Societário"
- Seção específica da simulação (tabelas de cálculo)
- Alert boxes coloridos (vermelho/amarelo/azul/verde)
- Rodapé com protocolo único `BRD{timestamp}`

### Imagem (Print Style)
- Header Net Empresa (logo + agência/conta)
- Breadcrumbs navegação
- Cards de informação da empresa (grid 4 colunas)
- Cards específicos por simulação
- Botões de ação (Contratar/Salvar/Imprimir)
- Captura 2x para alta qualidade

## 🔧 Personalização

### Adicionar nova simulação
1. Adicione em `SIMULACOES` array no index.html
2. Crie case em `gerarSecaoPDF()` para PDF
3. Crie case em `renderSimContent()` para imagem
4. Adicione cálculos em `gerarConteudoPDF()`

### Cores Bradesco
```css
--bradesco-red: #E60012;
--bradesco-dark-red: #B3000F;
--bradesco-light-red: #FF3B3B;
```

## 📄 Licença

Projeto interno para uso demonstrativo. Bradesco® é marca registrada do Banco Bradesco S.A.

---

**Desenvolvido para automatizar simulações Bradesco Net Empresa**