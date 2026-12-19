'use strict';
const MOTORISTAS_INICIAIS=[
 {id:1,nome:'Marcos Vinícius Oliveira',cnh:'E',placa:'PKX4A82',veiculo:'Carreta Baú / Sider',rota:'Salvador (BA) ➔ São Paulo (SP)',status:'Em Rota'},
 {id:2,nome:'Roberto Almeida Costa',cnh:'D',placa:'JKL9D14',veiculo:'Caminhão Truck',rota:'Base Feira de Santana (BA)',status:'Disponível'},
 {id:3,nome:'Antônio Carlos Ferreira',cnh:'E',placa:'QWE7B55',veiculo:'Carreta Baú / Sider',rota:'Belém (PA) ➔ Manaus (AM)',status:'Em Rota'}
];
const STATUS_VALIDOS=['Disponível','Em Rota','Manutenção'];
const CNH_VALIDAS=['A','B','C','D','E'];
function textoSeguro(v,max){return String(v??'').trim().slice(0,max);}
function normalizarMotorista(m){
 if(!m||typeof m!=='object')return null;
 const nome=textoSeguro(m.nome,80),placa=textoSeguro(m.placa,8).toUpperCase(),rota=textoSeguro(m.rota,120);
 if(!nome||!placa||!rota)return null;
 return{id:Number.isFinite(+m.id)?+m.id:Date.now()+Math.random(),nome,cnh:CNH_VALIDAS.includes(m.cnh)?m.cnh:'D',placa,veiculo:textoSeguro(m.veiculo,60)||'Caminhão Truck',rota,status:STATUS_VALIDOS.includes(m.status)?m.status:'Disponível'};
}
function carregarMotoristas(){
 try{const bruto=JSON.parse(localStorage.getItem('translog_motoristas'));if(Array.isArray(bruto)){const limpos=bruto.map(normalizarMotorista).filter(Boolean);if(limpos.length)return limpos;}}catch(e){console.warn('Motoristas salvos inválidos; usando demonstração.');}
 return MOTORISTAS_INICIAIS.map(normalizarMotorista);
}
let motoristas=carregarMotoristas();
function salvarMotoristas(){try{localStorage.setItem('translog_motoristas',JSON.stringify(motoristas));}catch(e){console.warn('Não foi possível salvar neste navegador.');}}
function el(tag,classe,texto){const n=document.createElement(tag);if(classe)n.className=classe;if(texto!==undefined)n.textContent=texto;return n;}
function renderizarMotoristas(){
 const container=document.getElementById('lista-motoristas');if(!container)return;
 const filtro=document.getElementById('filtro-status')?.value||'Todos';
 const set=(id,v)=>{const n=document.getElementById(id);if(n)n.textContent=String(v);};
 set('kpi-total',motoristas.length);set('kpi-disponiveis',motoristas.filter(m=>m.status==='Disponível').length);set('kpi-em-rota',motoristas.filter(m=>m.status==='Em Rota').length);
 const filtrados=filtro==='Todos'?motoristas:motoristas.filter(m=>m.status===filtro);
 container.replaceChildren();
 if(!filtrados.length){const p=el('p','','Nenhum motorista encontrado neste filtro.');p.style.cssText='color:#64748B;text-align:center;padding:20px';container.append(p);return;}
 for(const mot of filtrados){
  const item=el('div','motorista-item'),info=el('div'),linha=el('div');
  linha.style.cssText='display:flex;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap';
  const nome=el('strong','',mot.nome);nome.style.cssText='color:#0F172A;font-size:16px';
  const classe=mot.status==='Disponível'?'status-disponivel':mot.status==='Em Rota'?'status-rota':'status-manutencao';
  linha.append(nome,el('span','status-pill '+classe,mot.status));
  const detalhe=el('p','',`CNH ${mot.cnh} • ${mot.veiculo} • Placa: ${mot.placa}`);detalhe.style.cssText='font-size:13px;color:#475569';
  const rota=el('p','',`📍 ${mot.rota}`);rota.style.cssText='font-size:13px;color:#64748B';
  info.append(linha,detalhe,rota);
  const acoes=el('div');acoes.style.cssText='display:flex;gap:6px';
  const btnStatus=el('button','btn-acao-mot','🔄 Status');btnStatus.type='button';btnStatus.title='Mudar status';
  btnStatus.addEventListener('click',()=>alternarStatusMotorista(mot.id));
  const btnExcluir=el('button','btn-acao-mot','🗑️');btnExcluir.type='button';btnExcluir.title='Excluir';btnExcluir.style.color='#DC2626';
  btnExcluir.addEventListener('click',()=>removerMotorista(mot.id));
  acoes.append(btnStatus,btnExcluir);item.append(info,acoes);container.append(item);
 }
}
function alternarStatusMotorista(id){
 motoristas=motoristas.map(m=>m.id===id?{...m,status:STATUS_VALIDOS[(STATUS_VALIDOS.indexOf(m.status)+1)%STATUS_VALIDOS.length]}:m);
 salvarMotoristas();renderizarMotoristas();
}
function removerMotorista(id){
 const mot=motoristas.find(m=>m.id===id);if(!mot)return;
 if(!window.confirm(`Excluir o motorista ${mot.nome}?`))return;
 motoristas=motoristas.filter(m=>m.id!==id);salvarMotoristas();renderizarMotoristas();
}
document.getElementById('form-motorista')?.addEventListener('submit',function(e){
 e.preventDefault();
 const novo=normalizarMotorista({id:Date.now(),nome:document.getElementById('mot-nome').value,cnh:document.getElementById('mot-cnh').value,placa:document.getElementById('mot-placa').value,veiculo:document.getElementById('mot-veiculo').value,rota:document.getElementById('mot-rota').value,status:'Disponível'});
 if(!novo){window.alert('Preencha nome, placa e rota.');return;}
 motoristas.unshift(novo);salvarMotoristas();renderizarMotoristas();this.reset();
});
document.getElementById('filtro-status')?.addEventListener('change',renderizarMotoristas);
document.addEventListener('DOMContentLoaded',renderizarMotoristas);
