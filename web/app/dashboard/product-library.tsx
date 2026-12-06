'use client';
import {useEffect,useState} from 'react';

type LibraryItem={id:string;name:string;fileName:string;fileSize:number;createdAt:string};
export function ProductLibrary(){
 const [items,setItems]=useState<LibraryItem[]>([]);
 const [files,setFiles]=useState<File[]>([]);
 const [name,setName]=useState('');
 const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState('');
 async function refresh(){
  try{
   const response=await fetch('/api/product-library',{cache:'no-store'});
   const result=await response.json() as {items?:LibraryItem[];error?:string};
   if(response.ok)setItems(result.items??[]);
   else setMessage(result.error??'Failed to load products.');
  }catch{setMessage('Cannot connect to the product library.');}
  finally{setLoading(false);}
 }
 useEffect(()=>{void refresh();},[]);
 async function upload(){
  if(!files.length)return;
  if(files.some(f=>f.size>8*1024*1024)||files.reduce((sum,f)=>sum+f.size,0)>24*1024*1024){
   setMessage('Upload up to 8 files, 8 MB each, and 24 MB in total.');return;
  }
  setBusy(true);setMessage('');
  try{
   const data=new FormData();
   files.forEach(file=>data.append('files',file));
   if(files.length===1&&name.trim())data.set('name',name.trim());
   const res=await fetch('/api/product-library',{method:'POST',body:data});
   const json=await res.json() as {error?:string;items?:LibraryItem[]};
   if(!res.ok){setMessage(json.error??'Could not upload products.');return;}
   setMessage('✅ '+(json.items?.length??files.length)+' product file(s) added to your private library.');
   setFiles([]);setName('');
   await refresh();
  }catch{setMessage('Upload failed. Please try smaller files.');}
  finally{setBusy(false);}
 }
 return <div className="twocol embed-builder">
  <section className="panel">
   <h3>🗃️ Product Library</h3>
   <p>Upload product files <strong>in advance</strong>. When an order arrives, select the product in Orders instead of uploading it again.</p>
   <label>Select multiple files from your computer
    <input type="file" multiple onChange={e=>{
     const next=Array.from(e.target.files??[]);
     if(next.length>8||next.some(f=>!f.size||f.size>8*1024*1024)||next.reduce((sum,f)=>sum+f.size,0)>24*1024*1024){
      setMessage('Select 1–8 files per upload, up to 8 MB each and 24 MB total.');e.target.value='';return;
     }
     setFiles(next);setMessage('');
    }}/>
   </label>
   <p style={{fontSize:12}}>Supports .rbxm, .rbxmx, .zip, .pdf, and other digital product files. Up to 8 files at a time, each under 8 MB (24 MB combined). Upload more files in later batches.</p>
   {files.length===1&&<label>Produkto pavadinimas<input maxLength={150} value={name} placeholder={files[0].name.replace(/\.[^.]+$/,'')} onChange={e=>setName(e.target.value)}/></label>}
   {files.length>0&&<div className="ticket-section-editor"><strong>Ready to upload: {files.length}</strong>
    {files.map((file,i)=><p key={i} style={{fontSize:12}}>📎 {file.name} — {(file.size/1024/1024).toFixed(2)} MB</p>)}
   </div>}
   <button type="button" className="primary" disabled={busy||files.length===0} onClick={upload}>{busy?'Uploading...':'⬆️ Upload to Product Library'}</button>
   {message&&<p role="status" style={{color:message.startsWith('✅')?'#82ddb2':'#ffc6a5'}}>{message}</p>}
   <p style={{fontSize:12}}>Files cannot be downloaded publicly. Only website administrators can select them. Buyers receive a file copy assigned to a confirmed order.</p>
  </section>
  <section className="panel">
   <h3>📦 Saved products ({items.length})</h3>
   <button type="button" className="secondary" onClick={()=>void refresh()}>↻ Refresh list</button>
   {loading&&<p>Kraunami produktai...</p>}
   {!loading&&!items.length&&<p>The library is empty. Upload your first product.</p>}
   {items.map(item=><div key={item.id} className="ticket-section-editor" style={{marginTop:12}}>
    <strong>📦 {item.name}</strong>
    <p style={{fontSize:12}}>📎 {item.fileName} — {(item.fileSize/1024/1024).toFixed(2)} MB</p>
    <p style={{fontSize:12}}>Uploaded: {new Date(item.createdAt).toLocaleString('en-GB')}</p>
    <p style={{fontSize:12}}>To assign a product to a buyer, open <strong>Orders</strong>.</p>
   </div>)}
  </section>
 </div>;
}
