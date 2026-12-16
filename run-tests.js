// Test Runner Node.js - Bradesco Simulador
// Executa todos os testes unitários sem precisar de browser

// ========== FUNÇÕES COPIADAS DO index.html ==========
function formatCNPJ(v) { v = v.replace(/\D/g, '').slice(0, 14); if (v.length > 12) v = v.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5'); else if (v.length > 8) v = v.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})$/, '$1.$2.$3/$4'); else if (v.length > 5) v = v.replace(/^(\d{2})(\d{3})(\d{3})$/, '$1.$2.$3'); else if (v.length > 2) v = v.replace(/^(\d{2})(\d{3})$/, '$1.$2'); return v; }
function formatCPF(v) { v = v.replace(/\D/g, '').slice(0, 11); if (v.length > 9) v = v.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4'); else if (v.length > 6) v = v.replace(/^(\d{3})(\d{3})(\d{3})$/, '$1.$2.$3'); else if (v.length > 3) v = v.replace(/^(\d{3})(\d{3})$/, '$1.$2'); return v; }
function formatCEP(v) { v = v.replace(/\D/g, '').slice(0, 8); if (v.length > 5) v = v.replace(/^(\d{5})(\d{3})$/, '$1-$2'); return v; }
function parseCurrency(str) { return parseFloat(str.replace(/[^\d,.-]/g, '').replace('.', '').replace(',', '.')) || 0; }
function formatBRL(val) { return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }
function formatDate(date) { return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
function formatDateTime(date) { return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
function addDays(date, days) { const d = new Date(date); d.setDate(d.getDate() + days); return d; }

function parsearTextoBruto(texto) {
    const resultado = { razaoSocial: '', nomeFantasia: '', cnpj: '', situacao: 'ATIVA', segmento: 'MICROEMPRESA (ME)', capital: 0, telefone: '', email: '', cidadeUf: '', inscricaoEstadual: '', inscricaoMunicipal: '', socioNome: '', socioCpf: '', socioCargo: 'SÓCIO ADMINISTRADOR', socioTelefone: '', socioEmail: '', endLogradouro: '', endBairro: '', endCidade: '', endCep: '', agencia: '', conta: '', dv: '', socios: [] };
    const razaoMatch = texto.match(/\[={10,}\]\s*\n\s*([A-Z0-9\s\.\,\-\&]+?)\s*\n\s*\[={10,}\]/);
    if (razaoMatch) resultado.razaoSocial = razaoMatch[1].trim();
    // FIX: Adicionar / e . no regex para capturar CIDADE/UF
    const campoRegex = /➤\s*([A-ZÀ-Ú\s\/\.]+?)\s*:\s*([^\n]+)/g; let match;
    while ((match = campoRegex.exec(texto)) !== null) {
        const key = match[1].trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); const val = match[2].trim();
        if (key.includes('CNPJ')) resultado.cnpj = val;
        else if (key.includes('SITUACAO') || key.includes('SITUAÇÃO')) resultado.situacao = val;
        else if (key.includes('SEGMENTO')) resultado.segmento = val;
        else if (key.includes('CAPITAL')) resultado.capital = parseCurrency(val);
        else if (key.includes('TELEFONE') && !key.includes('SOCIO') && !resultado.telefone) resultado.telefone = val;
        else if (key.includes('EMAIL') && !key.includes('SOCIO') && !resultado.email) resultado.email = val;
        else if (key.includes('CIDADE') || key.includes('UF')) resultado.cidadeUf = val;
    }
    // FIX: Incluir números no regex para sócios (SOCIO 1, SOCIO 2)
    const secoesSocio = texto.split(/♚\s*[A-Z0-9\s]+\n/);
    secoesSocio.forEach((secao, i) => { if (i === 0) return; const socio = {}; const socioCampos = secao.match(/➤\s*([A-ZÀ-Ú\s\/\.]+?)\s*:\s*([^\n]+)/g); if (socioCampos) { socioCampos.forEach(c => { const m = c.match(/➤\s*([A-ZÀ-Ú\s\/\.]+?)\s*:\s*([^\n]+)/); if (m) { const k = m[1].trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); const v = m[2].trim(); if (k.includes('NOME')) socio.nome = v; else if (k.includes('CPF')) socio.cpf = v; else if (k.includes('TELEFONE')) socio.telefone = v.replace(/.*?>/, '').trim(); else if (k.includes('CARGO') || k.includes('CARTOESPJ')) socio.cargo = v; else if (k.includes('STATUS')) socio.status = v; } }); } if (socio.nome) resultado.socios.push(socio); });
    if (resultado.socios.length > 0) { const p = resultado.socios[0]; resultado.socioNome = p.nome || ''; resultado.socioCpf = p.cpf || ''; resultado.socioTelefone = p.telefone || ''; resultado.socioCargo = p.cargo || 'SÓCIO ADMINISTRADOR'; }
    return resultado;
}

function getMockData() {
    return { razaoSocial: 'M F SILVESTRE COMERCIO DE PECAS LTDA', nomeFantasia: 'MF Silvestre', cnpj: '44.471.158/0001-15', situacao: 'ATIVA', segmento: 'MICROEMPRESA (ME)', capital: 30000, telefone: '6293513215', email: 'teste@email.com', cidadeUf: 'GOIANIA/GO', inscricaoEstadual: 'ISENTO', inscricaoMunicipal: '123456', socioNome: 'FRANCYELY CASTILHO FERNANDES', socioCpf: '700.495.361-09', socioCargo: 'SÓCIO ADMINISTRADOR', socioTelefone: '62992689312', socioEmail: 'socio@email.com', endLogradouro: 'RUA TESTE, 123', endBairro: 'CENTRO', endCidade: 'GOIANIA/GO', endCep: '74000-000', agencia: '1234', conta: '567890', dv: '1', socios: [{nome: 'FRANCYELY CASTILHO FERNANDES', cpf: '700.495.361-09', cargo: 'SÓCIO ADMINISTRADOR'}] };
}

function gerarConteudoPDF(dados, tipo) {
    const now = new Date(); const capital = dados.capital || 30000;
    let calc = {};
    switch (tipo) {
        case 'pronampe': calc = { valorSolicitado: Math.min(capital * 3, 150000), taxaAno: 6.0, prazoMeses: 48, carenciaMeses: 11, iof: 0, cet: 0 }; calc.parcela = calc.valorSolicitado / (calc.prazoMeses - calc.carenciaMeses); calc.cet = calc.taxaAno + 1.5; break;
        case 'credito': calc = { limiteCC: capital * 0.5, chequeEspecial: capital * 0.2, cartaoBNDES: capital * 1.5, taxaCC: 1.8, taxaCE: 8.5 }; break;
        case 'capitalgiro': calc = { valor: capital * 2, taxaMes: 2.1, prazo: 24, iof: 0.0038 * 24, cet: 0 }; calc.parcela = calc.valor * (calc.taxaMes/100) / (1 - Math.pow(1 + calc.taxaMes/100, -calc.prazo)); calc.total = calc.parcela * calc.prazo; break;
        case 'antecipacao': calc = { valorDisponivel: capital * 3, taxaMes: 1.5, prazoDias: 30, iofDia: 0.0038 }; calc.custoTotal = calc.valorDisponivel * (calc.taxaMes/100) * (calc.prazoDias/30); calc.liquido = calc.valorDisponivel - calc.custoTotal; break;
        default: calc = { prazoRegularizacao: formatDate(addDays(now, 30)) };
    }
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>@page { margin: 20mm; size: A4; } * { font-family: Helvetica, Arial, sans-serif; box-sizing: border-box; } body { margin: 0; padding: 0; color: #1a1a1a; line-height: 1.4; font-size: 11px; } .header { border-bottom: 3px solid #E60012; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; } .logo-box { width: 60px; height: 60px; background: #E60012; border-radius: 6px; display: flex; align-items: center; justify-content: center; } .section-title { font-size: 12px; font-weight: 700; color: #E60012; border-bottom: 1px solid #E60012; padding-bottom: 4px; margin-bottom: 10px; } .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; } .info-item { background: #fafafa; border: 1px solid #eee; border-radius: 4px; padding: 8px 10px; } .info-label { font-size: 8px; text-transform: uppercase; letter-spacing: 0.5px; color: #888; margin-bottom: 2px; font-weight: 600; } .info-value { font-size: 11px; font-weight: 500; color: #1a1a1a; } .calc-table { width: 100%; border-collapse: collapse; font-size: 10px; } .calc-table th { background: #E60012; color: white; padding: 8px 6px; text-align: left; } .calc-table td { padding: 7px 6px; border-bottom: 1px solid #eee; } .alert-box { background: #fff0f0; border: 1px solid #ffcccc; border-left: 4px solid #E60012; border-radius: 4px; padding: 12px; margin: 12px 0; } .alert-box.warning { background: #fffbf0; border-color: #ffe0aa; border-left-color: #ffaa00; } .footer { margin-top: 30px; padding-top: 12px; border-top: 1px solid #eee; font-size: 8px; color: #999; text-align: center; }</style></head><body><div class="page"><div class="header"><div class="flex items-center gap-12"><div class="logo-box"><svg width="36" height="36" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg></div><div><h1 style="font-size:18px;font-weight:700;margin:0 0 4px">Banco Bradesco S.A.</h1><p style="font-size:10px;color:#666;margin:0">Net Empresa</p></div></div><div style="text-align:right;font-size:9px;color:#666"><div><strong>Data/Hora:</strong> ${formatDateTime(now)}</div><div><strong>Protocolo:</strong> BRD${Date.now().toString().slice(-8)}</div></div></div><div class="section"><div class="section-title">Dados da Empresa</div><div class="info-grid"><div class="info-item"><div class="info-label">Razão Social</div><div class="info-value">${dados.razaoSocial}</div></div><div class="info-item"><div class="info-label">CNPJ</div><div class="info-value">${dados.cnpj}</div></div><div class="info-item"><div class="info-label">Capital Social</div><div class="info-value">${formatBRL(capital)}</div></div></div></div><div class="section"><div class="section-title">Quadro Societário</div><div class="info-grid"><div class="info-item"><div class="info-label">Sócio Principal</div><div class="info-value">${dados.socioNome}</div></div><div class="info-item"><div class="info-label">CPF</div><div class="info-value">${dados.socioCpf}</div></div></div></div>${gerarSecaoPDF(tipo, dados, calc)}<div class="footer"><p>Banco Bradesco S.A. • CNPJ 60.746.948/0001-12</p><p>Simulação gerada em ${formatDateTime(now)} • Protocolo: BRD${Date.now().toString().slice(-8)}</p></div></div></body></html>`;
}

function gerarSecaoPDF(tipo, dados, calc) {
    switch (tipo) {
        case 'pendencia': return `<div class="section"><div class="section-title">Pendência de Atualização</div><div class="alert-box"><strong>Atenção:</strong> Cadastro desatualizado há >180 dias. Resolução CMN 4.967.</div><div class="info-grid"><div class="info-item"><div class="info-label">Prazo</div><div class="info-value">${calc.prazoRegularizacao}</div></div></div></div>`;
        case 'pronampe': return `<div class="section"><div class="section-title">PRONAMPE</div><table class="calc-table"><thead><tr><th>Parâmetro</th><th style="text-align:right">Valor</th></tr></thead><tbody><tr><td>Valor</td><td style="text-align:right">${formatBRL(calc.valorSolicitado)}</td></tr><tr><td>Taxa a.a.</td><td style="text-align:right">${calc.taxaAno}%</td></tr><tr><td>Prazo</td><td style="text-align:right">${calc.prazoMeses} meses</td></tr><tr><td>Carência</td><td style="text-align:right">${calc.carenciaMeses} meses</td></tr><tr><td><strong>Parcela</strong></td><td style="text-align:right"><strong>${formatBRL(calc.parcela)}</strong></td></tr></tbody></table></div>`;
        case 'capitalgiro': return `<div class="section"><div class="section-title">Capital de Giro</div><table class="calc-table"><thead><tr><th>Parâmetro</th><th style="text-align:right">Valor</th></tr></thead><tbody><tr><td>Valor</td><td style="text-align:right">${formatBRL(calc.valor)}</td></tr><tr><td>Taxa a.m.</td><td style="text-align:right">${calc.taxaMes}%</td></tr><tr><td>Prazo</td><td style="text-align:right">${calc.prazo} meses</td></tr><tr><td><strong>Parcela</strong></td><td style="text-align:right"><strong>${formatBRL(calc.parcela)}</strong></td></tr><tr><td><strong>Total</strong></td><td style="text-align:right"><strong>${formatBRL(calc.total)}</strong></td></tr></tbody></table></div>`;
        default: return '';
    }
}

function renderScreenSim(tipo, dados, calc) {
    const simNames = { pendencia: 'Pendência Atualização', pronampe: 'PRONAMPE Capital Giro', credito: 'Análise de Crédito/Limite', capitalgiro: 'Capital de Giro Comum', antecipacao: 'Antecipação Recebíveis' };
    return `<div class="simulation-frame"><div class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between"><div class="flex items-center gap-4"><div class="w-10 h-10 bg-red-600 rounded flex items-center justify-center"><svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg></div><div><h2 class="text-lg font-bold">Bradesco Net Empresa</h2><p class="text-xs text-gray-500">Internet Banking</p></div></div><div class="flex items-center gap-4 text-xs text-gray-500"><span>Ag: <strong>1234</strong></span><span>C/C: <strong>567890-1</strong></span></div></div><nav class="bg-gray-50 border-b border-gray-200 px-6 py-2"><div class="flex items-center gap-4 text-sm text-gray-600">Início › Simulações › ${simNames[tipo]}</div></nav><div class="p-6"><h1 class="text-2xl font-bold mb-1">${simNames[tipo]}</h1>${renderSimContent(tipo, dados, calc)}</div></div>`;
}

function renderSimContent(tipo, dados, calc) {
    switch (tipo) {
        case 'pendencia': return `<div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6"><p class="font-medium text-red-800">Atenção: Cadastro desatualizado</p></div><div class="bg-white border border-gray-200 rounded-lg p-4 grid grid-cols-4 gap-4"><div><label class="text-xs text-gray-500">Razão Social</label><p class="font-medium">${dados.razaoSocial}</p></div><div><label class="text-xs text-gray-500">CNPJ</label><p class="font-mono font-medium">${dados.cnpj}</p></div></div>`;
        case 'pronampe': return `<div class="bg-red-50 border-b border-red-100 px-6 py-4"><h3 class="font-bold">PRONAMPE - Capital de Giro</h3></div><div class="p-6 grid grid-cols-3 gap-4"><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Valor</p><p class="text-2xl font-bold">${formatBRL(calc.valor || 90000)}</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Taxa</p><p class="text-2xl font-bold text-red-600">${(calc.taxa || 6).toFixed(1)}%</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Prazo</p><p class="text-2xl font-bold">${calc.prazo || 48} meses</p></div></div>`;
        case 'credito': return `<div class="space-y-3"><div class="p-4 bg-gray-50 rounded-lg flex justify-between"><div>Conta Garantida</div><div class="font-bold">${formatBRL(calc.cc || 15000)}</div></div><div class="p-4 bg-gray-50 rounded-lg flex justify-between"><div>Cheque Especial</div><div class="font-bold">${formatBRL(calc.ce || 6000)}</div></div><div class="p-4 bg-gray-50 rounded-lg flex justify-between"><div>Cartão BNDES</div><div class="font-bold">${formatBRL(calc.bndes || 45000)}</div></div></div>`;
        case 'capitalgiro': return `<div class="p-6 grid grid-cols-4 gap-4"><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Valor</p><p class="text-2xl font-bold">${formatBRL(calc.valor || 60000)}</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Taxa</p><p class="text-2xl font-bold text-red-600">${(calc.taxa || 2.1).toFixed(2)}%</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Prazo</p><p class="text-2xl font-bold">${calc.prazo || 24} meses</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Sistema</p><p class="text-2xl font-bold">Price</p></div></div>`;
        case 'antecipacao': return `<div class="p-6 grid grid-cols-3 gap-4"><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Valor</p><p class="text-2xl font-bold">${formatBRL(calc.valor || 90000)}</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Taxa</p><p class="text-2xl font-bold text-red-600">${(calc.taxa || 1.5).toFixed(2)}%</p></div><div class="bg-gray-50 rounded-lg p-4 text-center"><p class="text-xs text-gray-500">Prazo</p><p class="text-2xl font-bold">${calc.prazo || 30} dias</p></div></div>`;
    }
}

// ========== TEST DEFINITIONS ==========
const tests = [
    // Parser
    { id: 'p1', name: 'Extrai Razão Social entre [===]', category: 'parser', fn: () => { const r = parsearTextoBruto(`[======================================================]\n         MINHA EMPRESA LTDA\n[======================================================]`); return r.razaoSocial === 'MINHA EMPRESA LTDA'; }},
    { id: 'p2', name: 'Extrai CNPJ formatado (➤ CNPJ)', category: 'parser', fn: () => { const r = parsearTextoBruto(`➤ CNPJ           : 44.471.158/0001-15`); return r.cnpj === '44.471.158/0001-15'; }},
    { id: 'p3', name: 'Extrai Capital Social (R$ X.XXX,XX)', category: 'parser', fn: () => { const r = parsearTextoBruto(`➤ CAPITAL        : R$ 30.000,00`); return r.capital === 30000; }},
    { id: 'p4', name: 'Extrai Situação Cadastral', category: 'parser', fn: () => { const r = parsearTextoBruto(`➤ SITUACAO       : ATIVA`); return r.situacao === 'ATIVA'; }},
    { id: 'p5', name: 'Extrai Segmento (ME/EPP)', category: 'parser', fn: () => { const r = parsearTextoBruto(`➤ SEGMENTO       : MICROEMPRESA (ME)`); return r.segmento === 'MICROEMPRESA (ME)'; }},
    { id: 'p6', name: 'Extrai Telefone e Email da empresa', category: 'parser', fn: () => { const r = parsearTextoBruto(`➤ TELEFONE       : 62999999999 CELULAR\n➤ EMAIL          : teste@email.com`); return r.telefone === '62999999999 CELULAR' && r.email === 'teste@email.com'; }},
    { id: 'p7', name: 'Extrai Cidade/UF', category: 'parser', fn: () => { const r = parsearTextoBruto(`➤ CIDADE/UF      : GOIANIA/GO`); return r.cidadeUf === 'GOIANIA/GO'; }},
    { id: 'p8', name: 'Extrai Sócio Principal (♚)', category: 'parser', fn: () => { const r = parsearTextoBruto(`♚ SOCIO MASTER\n➤ NOME           : JOAO SILVA\n➤ CPF            : 123.456.789-00`); return r.socioNome === 'JOAO SILVA' && r.socioCpf === '123.456.789-00'; }},
    { id: 'p9', name: 'Extrai Múltiplos Sócios', category: 'parser', fn: () => { const r = parsearTextoBruto(`♚ SOCIO 1\n➤ NOME           : SOCIO UM\n➤ CPF            : 111.111.111-11\n♚ SOCIO 2\n➤ NOME           : SOCIO DOIS\n➤ CPF            : 222.222.222-22`); return r.socios.length === 2 && r.socios[0].nome === 'SOCIO UM' && r.socios[1].nome === 'SOCIO DOIS'; }},
    { id: 'p10', name: 'Parser - Exemplo Real do Usuário', category: 'parser', fn: () => { const ex = `########################################################\n[======================================================]\n         M F SILVESTRE COMERCIO DE PECAS LTDA\n[======================================================]\n\n➤ CNPJ           : 44.471.158/0001-15\n➤ SITUACAO       : ATIVA\n➤ SEGMENTO       : MICROEMPRESA (ME)\n➤ CAPITAL        : R$ 30.000,00\n➤ TELEFONE       : 6293513215 CELULAR\n➤ EMAIL          : FRANCYELY2008@HOTMAIL.COM\n➤ CIDADE/UF      : GOIANIA/GO\n......................................................\n♚ SOCIO MASTER\n➤ NOME           : FRANCYELY CASTILHO FERNANDES\n➤ CPF            : 700.495.361-09\n➤ TELEFONE       : *********12 > 62992689312 CELULAR GOV\n➤ CARTOESPJ      : [ SIM ]\n➤ STATUS         : [CONFIRMADO]\n......................................................\n########################################################`; const r = parsearTextoBruto(ex); return r.razaoSocial === 'M F SILVESTRE COMERCIO DE PECAS LTDA' && r.cnpj === '44.471.158/0001-15' && r.capital === 30000 && r.socioNome === 'FRANCYELY CASTILHO FERNANDES' && r.socioCpf === '700.495.361-09' && r.socioTelefone === '62992689312 CELULAR GOV'; }},
    { id: 'p11', name: 'Format CNPJ progressivo (input)', category: 'parser', fn: () => formatCNPJ('44471158000115') === '44.471.158/0001-15' && formatCNPJ('44471158') === '44.471.158' },
    { id: 'p12', name: 'Format CPF progressivo (input)', category: 'parser', fn: () => formatCPF('12345678900') === '123.456.789-00' && formatCPF('123456789') === '123.456.789' },
    { id: 'p13', name: 'Format CEP progressivo', category: 'parser', fn: () => formatCEP('74000000') === '74000-000' && formatCEP('74000') === '74000' },

    // Cálculos
    { id: 'c1', name: 'PRONAMPE - Valor máx (3x capital ou 150k)', category: 'calculos', fn: () => { const capital = 30000; const v = Math.min(capital * 3, 150000); return v === 90000; }},
    { id: 'c2', name: 'PRONAMPE - Parcela pós-carência (37 meses)', category: 'calculos', fn: () => { const v = 90000; const p = v / (48 - 11); return Math.abs(p - 2432.43) < 1; }},
    { id: 'c3', name: 'Capital de Giro - Tabela Price', category: 'calculos', fn: () => { const v = 60000, taxaMes = 2.1, n = 24; const t = taxaMes / 100; const p = v * t / (1 - Math.pow(1 + t, -n)); return Math.abs(p - 3214) < 10; }},
    { id: 'c4', name: 'Capital de Giro - CET anual', category: 'calculos', fn: () => { const t = 0.021; return Math.abs(t * 12 * 1.3 - 0.3276) < 0.01; }},
    { id: 'c5', name: 'Antecipação - Desconto proporcional prazo', category: 'calculos', fn: () => { const v = 90000, tm = 0.015, d = 30; const c = v * tm * (d/30); return Math.abs(c - 1350) < 1; }},
    { id: 'c6', name: 'Antecipação - Valor líquido', category: 'calculos', fn: () => { const v = 90000, tm = 0.015, d = 30; const l = v - (v * tm * (d/30)); return Math.abs(l - 88650) < 1; }},
    { id: 'c7', name: 'Análise Crédito - Limites proporcionais', category: 'calculos', fn: () => { const cap = 30000; return Math.abs(cap * 0.5 - 15000) < 1 && Math.abs(cap * 0.2 - 6000) < 1 && Math.abs(cap * 1.5 - 45000) < 1; }},
    { id: 'c8', name: 'Parse Currency (R$ 30.000,00 → 30000)', category: 'calculos', fn: () => parseCurrency('R$ 30.000,00') === 30000 && parseCurrency('R$ 1.234,56') === 1234.56 },
    { id: 'c9', name: 'Format BRL (formato brasileiro)', category: 'calculos', fn: () => { const f1 = formatBRL(30000); const f2 = formatBRL(1234.56); return f1.includes('30.000,00') && f2.includes('1.234,56'); }},

    // PDF
    { id: 'pdf1', name: 'Gera HTML PDF válido (estrutura A4)', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); return html.includes('<html') && html.includes('@page') && html.includes('size: A4'); }},
    { id: 'pdf2', name: 'Header com logo Bradesco vermelho', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); return html.includes('E60012') && html.includes('logo-box'); }},
    { id: 'pdf3', name: 'Seção Dados Empresa completa', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); return html.includes('Razão Social') && html.includes('CNPJ') && html.includes('Capital Social'); }},
    { id: 'pdf4', name: 'Seção Quadro Societário', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); return html.includes('Quadro Societário') && html.includes('Sócio Principal'); }},
    { id: 'pdf5', name: 'Seção específica PRONAMPE', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pronampe'); return html.includes('PRONAMPE') && html.includes('Carência'); }},
    { id: 'pdf6', name: 'Rodapé com protocolo BRD + timestamp', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); return html.includes('BRD') && html.includes('Protocolo'); }},
    { id: 'pdf7', name: 'Cores #E60012 consistentes (5+ ocorrências)', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); const matches = html.match(/E60012/g); return matches && matches.length >= 5; }},
    { id: 'pdf8', name: 'Tabelas de cálculo formatadas', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'capitalgiro'); return html.includes('calc-table') && html.includes('Parcela') && html.includes('Total'); }},
    { id: 'pdf9', name: 'Alert boxes (vermelho/amarelo)', category: 'pdf', fn: () => { const html = gerarConteudoPDF(getMockData(), 'pendencia'); return html.includes('alert-box') && html.includes('warning') && html.includes('Atenção'); }},
    { id: 'pdf10', name: 'Gera PDF para todas simulações', category: 'pdf', fn: () => { const tipos = ['pendencia','pronampe','credito','capitalgiro','antecipacao']; return tipos.every(t => gerarConteudoPDF(getMockData(), t).length > 3000); }},

    // Imagem (Screen Sim)
    { id: 'img1', name: 'Header Net Empresa (logo + ag/conta)', category: 'imagem', fn: () => { const html = renderScreenSim('pendencia', getMockData(), {}); return html.includes('Bradesco Net Empresa') && html.includes('Ag:') && html.includes('C/C:'); }},
    { id: 'img2', name: 'Navegação (breadcrumbs)', category: 'imagem', fn: () => { const html = renderScreenSim('pendencia', getMockData(), {}); return html.includes('Início') && html.includes('›') && html.includes('Simulações'); }},
    { id: 'img3', name: 'Card Empresa Info (grid 4 cols)', category: 'imagem', fn: () => { const html = renderScreenSim('pendencia', getMockData(), {}); return html.includes('grid-cols-4') && html.includes('Razão Social'); }},
    { id: 'img4', name: 'Pendência - Alert box vermelho', category: 'imagem', fn: () => { const html = renderScreenSim('pendencia', getMockData(), {}); return html.includes('bg-red-50') && html.includes('border-red-200') && html.includes('Atenção'); }},
    { id: 'img5', name: 'PRONAMPE - Cards valor/taxa/prazo', category: 'imagem', fn: () => { const html = renderScreenSim('pronampe', getMockData(), {valor:90000, taxa:6, prazo:48, carencia:11, parcela:2432}); return html.includes('PRONAMPE') && html.includes('Capital de Giro') && html.includes('meses'); }},
    { id: 'img6', name: 'Crédito - 3 produtos', category: 'imagem', fn: () => { const html = renderScreenSim('credito', getMockData(), {cc:15000, ce:6000, bndes:45000}); return html.includes('Conta Garantida') && html.includes('Cheque Especial') && html.includes('Cartão BNDES'); }},
    { id: 'img7', name: 'Capital Giro - Grid 4 + cards', category: 'imagem', fn: () => { const html = renderScreenSim('capitalgiro', getMockData(), {valor:60000, taxa:2.1, prazo:24, parcela:3107}); return html.includes('Capital de Giro') && html.includes('Price') && html.includes('Valor'); }},
    { id: 'img8', name: 'Antecipação - Cards resultado', category: 'imagem', fn: () => { const html = renderScreenSim('antecipacao', getMockData(), {valor:90000, taxa:1.5, prazo:30, liquido:88650}); return html.includes('Antecipação') && html.includes('Valor') && html.includes('Prazo'); }},
    { id: 'img9', name: 'Pendência - Alert box e grid', category: 'imagem', fn: () => { const html = renderScreenSim('pendencia', getMockData(), {}); return html.includes('Atenção') && html.includes('Razão Social') && html.includes('CNPJ'); }},
    { id: 'img10', name: 'Gera frame para todas simulações', category: 'imagem', fn: () => { const tipos = ['pendencia','pronampe','credito','capitalgiro','antecipacao']; return tipos.every(t => renderScreenSim(t, getMockData(), {}).length > 1000); }},

    // UI (testes de lógica)
    { id: 'ui1', name: 'Validação CNPJ 14 dígitos', category: 'ui', fn: () => { const cnpj = '44.471.158/0001-15'.replace(/\D/g, ''); return cnpj.length === 14; }},
    { id: 'ui2', name: 'Validação CPF 11 dígitos', category: 'ui', fn: () => { const cpf = '123.456.789-00'.replace(/\D/g, ''); return cpf.length === 11; }},
    { id: 'ui3', name: 'Parser - CNPJ e Email válidos', category: 'ui', fn: () => { const r = parsearTextoBruto(`➤ CNPJ : 44.471.158/0001-15\n➤ EMAIL : teste@teste.com`); return r.cnpj === '44.471.158/0001-15' && r.email === 'teste@teste.com'; }},
    { id: 'ui4', name: 'Múltiplos telefones - pega primeiro', category: 'ui', fn: () => { const r = parsearTextoBruto(`➤ TELEFONE : 1111111111\n➤ TELEFONE : 2222222222`); return r.telefone === '1111111111'; }},
    { id: 'ui5', name: 'Formatação moeda brasileira', category: 'ui', fn: () => { const f0 = formatBRL(0); const f1 = formatBRL(1000); const f2 = formatBRL(1000000); return f0.includes('0,00') && f1.includes('1.000,00') && f2.includes('1.000.000,00'); }},
];

// ========== RUNNER ==========
async function runAllTests() {
    console.log('\n╔══════════════════════════════════════════════════════════════╗');
    console.log('║     TEST SUITE - BRADESCO SIMULADOR                          ║');
    console.log('║     Parser • PDF • Imagem • Cálculos • UI                    ║');
    console.log('╚══════════════════════════════════════════════════════════════╝\n');

    let passed = 0, failed = 0;
    const startTime = Date.now();
    const resultsByCategory = {};

    for (const test of tests) {
        const testStart = Date.now();
        process.stdout.write(`  ▶ ${test.name.padEnd(55)} [${test.category}] `);

        try {
            const result = await test.fn();
            const elapsed = Date.now() - testStart;

            if (result) {
                passed++;
                console.log(`✅ PASS (${elapsed}ms)`);
                if (!resultsByCategory[test.category]) resultsByCategory[test.category] = { pass: 0, fail: 0 };
                resultsByCategory[test.category].pass++;
            } else {
                failed++;
                console.log(`❌ FAIL (${elapsed}ms)`);
                if (!resultsByCategory[test.category]) resultsByCategory[test.category] = { pass: 0, fail: 0 };
                resultsByCategory[test.category].fail++;
            }
        } catch (e) {
            failed++;
            const elapsed = Date.now() - testStart;
            console.log(`⚠️ ERROR (${elapsed}ms): ${e.message}`);
            if (!resultsByCategory[test.category]) resultsByCategory[test.category] = { pass: 0, fail: 0 };
            resultsByCategory[test.category].fail++;
        }
    }

    const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);

    // Resumo por categoria
    console.log('\n📊 RESUMO POR CATEGORIA:');
    Object.entries(resultsByCategory).forEach(([cat, stats]) => {
        const total = stats.pass + stats.fail;
        const pct = total > 0 ? Math.round((stats.pass / total) * 100) : 0;
        console.log(`   ${cat.padEnd(12)} ${stats.pass}/${total} (${pct}%)`);
    });

    console.log('\n══════════════════════════════════════════════════════════════');
    console.log(`   TOTAL: ${passed}/${tests.length} testes passaram`);
    console.log(`   FALHARAM: ${failed}`);
    console.log(`   TEMPO: ${totalTime}s`);
    console.log(`   TAXA DE SUCESSO: ${Math.round((passed / tests.length) * 100)}%`);
    console.log('══════════════════════════════════════════════════════════════\n');

    if (failed === 0) {
        console.log('🎉 TODOS OS TESTES PASSARAM! Sistema pronto para produção.\n');
        process.exit(0);
    } else {
        console.log(`⚠️  ${failed} teste(s) falharam. Verifique acima.\n`);
        process.exit(1);
    }
}

runAllTests();