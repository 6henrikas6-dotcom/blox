'use client';
import {useEffect,useState} from 'react';

type Channel={id:string;name:string};
type Settings={channelId:string;title:string;upEmoji:string;downEmoji:string;upLabel:string;downLabel:string;color:string;pendingLabel:string};
const initial:Settings={channelId:'',title:'New suggestion',upEmoji:'👍',downEmoji:'👎',upLabel:'Agree',downLabel:'Disagree',color:'#8066f2',pendingLabel:'⏳ Pending'};
export function Suggestions({channels}:{channels:Channel[]}){
 const [settings,setSettings]=useState<Settings>(initial);
 const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[status,setStatus]=useState('');
 const change=(key:keyof Settings,value:string)=>setSettings(old=>({...old,[key]:value}));
 useEffect(()=>{
  let active=true;
  (async()=>{
   try{
    const response=await fetch('/api/suggestions',{cache:'no-store'});
    const json=await response.json() as {settings?:Settings;error?:string};
    if(!active)return;
    if(response.ok&&json.settings)setSettings(json.settings);
    else setStatus(json.error??'Could not load Suggestions settings.');
   }catch{if(active)setStatus('Nepavyko prisijungti prie serverio.');}
   finally{if(active)setLoading(false);}
  })();
  return()=>{active=false;};
 },[]);
 async function save(){
  setBusy(true);setStatus('');
  try{
   const response=await fetch('/api/suggestions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(settings)});
   const data=await response.json() as {error?:string};
   setStatus(response.ok?'✅ Settings saved! New /suggestion messages will have V2 buttons.':data.error??'Could not save.');
  }catch{setStatus('Nepavyko prisijungti prie serverio.');}
  finally{setBusy(false);}
 }
 return <div className="twocol embed-builder">
  <section className="panel">
   <h3>💡 Suggestions · Components V2</h3>
   <p>Customize the suggestions channel, buttons, emoji, and colors. Members submit suggestions with the Discord command <strong>/suggestion</strong>, and buttons will appear in the same V2 panel.</p>
   <label>Suggestions channel<select value={settings.channelId} onChange={e=>change('channelId',e.target.value)} disabled={loading}><option value="">Select a channel</option>{channels.map(c=><option key={c.id} value={c.id}>#{c.name}</option>)}</select></label>
   <label>Panel title<input maxLength={90} value={settings.title} onChange={e=>change('title',e.target.value)}/></label>
   <label>Panel color<input type="color" style={{height:54,padding:6}} value={settings.color} onChange={e=>change('color',e.target.value)}/></label>
   <label>Initial status<input maxLength={80} value={settings.pendingLabel} onChange={e=>change('pendingLabel',e.target.value)}/></label>
   <div className="ticket-sections"><h3>👍 Balsavimo mygtukai</h3>
    <p>You can use regular or server-specific emoji, e.g. <code>{'<:emoji:123456789012345678>'}</code>.</p>
    <label>„Agree“ emoji<input value={settings.upEmoji} onChange={e=>change('upEmoji',e.target.value)} maxLength={80}/></label>
    <label>„Agree“ tekstas<input value={settings.upLabel} onChange={e=>change('upLabel',e.target.value)} maxLength={45}/></label>
    <label>„Disagree“ emoji<input value={settings.downEmoji} onChange={e=>change('downEmoji',e.target.value)} maxLength={80}/></label>
    <label>„Disagree“ tekstas<input value={settings.downLabel} onChange={e=>change('downLabel',e.target.value)} maxLength={45}/></label>
   </div>
   <button type="button" className="primary" disabled={loading||busy||!settings.channelId} onClick={save}>{busy?'Saving...':'💾 Save Suggestions settings'}</button>
   {status&&<p role="status" style={{color:status.startsWith('✅')?'#82ddb2':'#ffc6a5'}}>{status}</p>}
   <p style={{fontSize:12}}>Changes apply to new suggestions. Existing messages and reactions remain unchanged. Votes can be changed or removed.</p>
  </section>
  <section className="panel preview">
   <h3>👁 Discord V2 preview</h3>
   <div className="discord-preview"><div className="discord-msg-head"><span className="discord-avatar">L</span><strong>Lextrum Bot <small>BOT</small></strong></div>
    <div className="embed rich-embed self-role-embed" style={{borderLeftColor:settings.color}}>
     <strong className="embed-title">💡 {settings.title}</strong>
     <p>The member's suggestion will appear here...</p>
     <p><strong>Autorius:</strong> @Narys</p>
     <p><strong>Why?</strong></p><p>Useful for the community.</p>
     <div className="embed-field"><strong>Status: {settings.pendingLabel}</strong></div>
     <div className="self-role-button-preview">
      <span className="self-role-preview-button" style={{background:'#248046'}}>{settings.upEmoji} {settings.upLabel} · 0</span>
      <span className="self-role-preview-button" style={{background:'#da373c'}}>{settings.downEmoji} {settings.downLabel} · 0</span>
     </div>
    </div>
   </div>
  </section>
 </div>;
}
