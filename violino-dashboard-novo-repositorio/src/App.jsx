
import React,{useState,useEffect} from 'react'
export default function App(){
const [records,setRecords]=useState([]);
const [search,setSearch]=useState('');
const [form,setForm]=useState({name:'',date:'',hymns:'',status:'Está bom',notes:''});
useEffect(()=>{const s=localStorage.getItem('violin_records'); if(s) setRecords(JSON.parse(s));},[]);
useEffect(()=>{localStorage.setItem('violin_records',JSON.stringify(records));},[records]);
const save=()=>{if(!form.name)return; setRecords([{...form,id:Date.now()},...records]); setForm({name:'',date:'',hymns:'',status:'Está bom',notes:''});}
const remove=(id)=>setRecords(records.filter(r=>r.id!==id));
const filtered=records.filter(r=>r.name.toLowerCase().includes(search.toLowerCase()));
return <div style={{minHeight:'100vh',background:'#020617',color:'white',fontFamily:'Arial',padding:'24px'}}>
<div style={{maxWidth:1100,margin:'auto'}}>
<h1 style={{fontSize:42,marginBottom:0}}>Controle de Aulas de Violino 🎻</h1>
<p style={{color:'#94a3b8'}}>Dashboard moderno para seu novo repositório.</p>

<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,marginTop:20}}>
<div style={{background:'#0f172a',padding:20,borderRadius:20}}>
<h2>Nova Aula</h2>
<input placeholder='Nome do aluno' value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inp}/><br/>
<input type='date' value={form.date} onChange={e=>setForm({...form,date:e.target.value})} style={inp}/><br/>
<textarea placeholder='Hinos passados' value={form.hymns} onChange={e=>setForm({...form,hymns:e.target.value})} style={inp}></textarea><br/>
<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} style={inp}>
<option>Está bom</option><option>Precisa estudar mais</option><option>Não está bom</option>
</select><br/>
<textarea placeholder='Observações' value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} style={inp}></textarea><br/>
<button onClick={save} style={btn}>Salvar Aula</button>
</div>

<div style={{background:'#0f172a',padding:20,borderRadius:20}}>
<h2>Histórico</h2>
<input placeholder='Buscar aluno' value={search} onChange={e=>setSearch(e.target.value)} style={inp}/>
<div>
{filtered.map(r=><div key={r.id} style={{background:'#1e293b',padding:14,borderRadius:16,marginTop:12}}>
<b>{r.name}</b> <span style={{color:'#94a3b8'}}>{r.date}</span><br/>
Hinos: {r.hymns}<br/>
Status: {r.status}<br/>
Obs: {r.notes || 'Sem observações'}<br/>
<button onClick={()=>remove(r.id)} style={{marginTop:8}}>Excluir</button>
</div>)}
{filtered.length===0 && <p style={{color:'#94a3b8'}}>Nenhum registro.</p>}
</div>
</div>
</div>
</div>
</div>
}
const inp={width:'100%',padding:'12px',margin:'8px 0',borderRadius:'12px',border:'1px solid #334155',background:'#1e293b',color:'white'}
const btn={width:'100%',padding:'12px',borderRadius:'14px',border:'none',background:'#2563eb',color:'white',fontWeight:'bold'}
