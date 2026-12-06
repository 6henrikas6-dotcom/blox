'use client';
import {useEffect,useState} from 'react';
type PreparationStatus='preparing'|'reviewing'|'ready';
type LibraryItem={id:string;name:string;fileName:string;fileSize:number};
type Item={id:string;productNumber:string;productName:string;fileName:string|null;preparationStatus:PreparationStatus;deliveredAt:string|null;deliveredTo:string|null};
const statusLabels:Record<PreparationStatus,string>={preparing:'⏳ Preparing',reviewing:'🔎 Under Review',ready:'✅ Ready'};
type Order={id:string;orderNumber:string;buyerId:string|null;productName:string;createdAt:string;items:Item[]};
export function Orders(){
 const [orders,setOrders]=useState<Order[]>([]);
 const [library,setLibrary]=useState<LibraryItem[]>([]);
 const [libraryItemId,setLibraryItemId]=useState('');
 const [number,setNumber]=useState(''),[productNumber,setProductNumber]=useState('1'),[productName,setProductName]=useState('');
 const [buyerId,setBuyerId]=useState(''),[file,setFile]=useState<File|null>(null);
 const [preparationStatus,setPreparationStatus]=useState<PreparationStatus>('preparing');
 const [busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[status,setStatus]=useState('');
 const [deleteOrderId,setDeleteOrderId]=useState<string|null>(null);
 const [deleteConfirm,setDeleteConfirm]=useState('');
 const [deleting,setDeleting]=useState(false);
 async function refresh(){
  try{const response=await fetch('/api/product-library',{cache:'no-store'});if(response.ok){const result=await response.json() as {items?:LibraryItem[]};setLibrary(result.items??[]);}}catch{}
  try{
   const response=await fetch('/api/orders',{cache:'no-store'});
   const data=await response.json() as {orders?:Order[];error?:string};
   if(response.ok)setOrders(data.orders??[]);
   else setStatus(data.error??'Could not load orders.');
  }catch{setStatus('Nepavyko susisiekti su svetaine.');}
  finally{setLoading(false);}
 }
 useEffect(()=>{void refresh();},[]);
 async function save(){
  setBusy(true);setStatus('');
  try{
   const data=new FormData();
   for(const [key,value] of Object.entries({orderNumber:number,productNumber,productName,buyerId,preparationStatus}))data.set(key,value);
   if(file)data.set('file',file);
   else if(libraryItemId)data.set('libraryItemId',libraryItemId);
   const response=await fetch('/api/orders',{method:'POST',body:data});
   const json=await response.json() as {error?:string};
   if(response.ok){setStatus('✅ Order/item saved!');setFile(null);setLibraryItemId('');await refresh();}
   else setStatus(json.error??'Could not save.');
  }catch{setStatus('Could not upload the file. Try a file smaller than 8 MB.');}
  finally{setBusy(false);}
 }
 async function deleteOrder(order:Order){
  if(deleting||deleteConfirm!==order.orderNumber)return;
  setDeleting(true);setStatus('');
  try{
   const response=await fetch('/api/orders',{method:'DELETE',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({orderId:order.id,confirmNumber:deleteConfirm})});
   const result=await response.json() as {error?:string};
   if(!response.ok){setStatus(result.error??'Could not delete the order.');return;}
   if(number===order.orderNumber){setNumber('');setProductName('');setProductNumber('1');setBuyerId('');setFile(null);setLibraryItemId('');setPreparationStatus('preparing');}
   setDeleteOrderId(null);setDeleteConfirm('');
   setStatus('✅ Order #'+order.orderNumber+' deleted.');
   await refresh();
  }catch{setStatus('Could not delete the order. Check your connection.');}
  finally{setDeleting(false);}
 }
 return <div className="twocol embed-builder">
  <section className="panel">
   <h3>📦 Orders · Lextrum Delivery</h3>
   <p>Create an order, assign a <strong>buyer's Discord ID</strong>, and upload the product from your computer. The bot delivers the file via a private DM only after the member accepts the distribution rules.</p>
   <label>Order Number<input maxLength={40} value={number} placeholder="LEX-1001" onChange={e=>{const next=e.target.value;setNumber(next);const matched=orders.find(o=>o.orderNumber===next);if(!matched){setProductNumber('1');setPreparationStatus('preparing');}}}/></label>
   <p style={{fontSize:12}}>Item numbers are assigned automatically. Discord buyers enter only Order Number and Product Name.</p>
   <label>Product Name<input maxLength={150} value={productName} placeholder="Roblox Police Vehicle" onChange={e=>setProductName(e.target.value)}/></label>
   <label>Buyer's Discord User ID<input value={buyerId} maxLength={20} placeholder="123456789012345678" onChange={e=>setBuyerId(e.target.value.replace(/\s/g,''))}/></label>
   <p style={{fontSize:12}}>An order cannot be delivered without a buyer ID. This prevents unauthorized collection. You can create the order and assign an ID later.</p>
   <label>Item status<select value={preparationStatus} onChange={e=>setPreparationStatus(e.target.value as PreparationStatus)}>
    <option value="preparing">⏳ Preparing</option>
    <option value="reviewing">🔎 Under Review</option>
    <option value="ready">✅ Ready</option>
   </select></label>
   <p style={{fontSize:12}}>While the status is Preparing or Under Review, the bot will not allow collection, even if a file is uploaded. Ready requires an uploaded file.</p>
   <label>📦 Select a product from the Product Library<select value={libraryItemId} disabled={!!file} onChange={e=>{const id=e.target.value;setLibraryItemId(id);const item=library.find(x=>x.id===id);if(item){setProductName(item.name);setPreparationStatus('ready');}}}>
    <option value="">None — upload a file manually or later</option>
    {library.map(item=><option key={item.id} value={item.id}>{item.name} — {item.fileName}</option>)}
   </select></label>
   {libraryItemId&&<p style={{fontSize:12}}>✅ The selected file will be securely assigned to this order, while the original stays in the library. You can still switch its status to Preparing or Under Review.</p>}
   <p style={{fontSize:12}}>Or upload a new file manually if it is not in the library.</p>
   <label>Product file (.rbxm, .rbxmx, .zip, .pdf etc.; up to 8 MB)<input type="file" onChange={e=>{
    const f=e.target.files?.[0]??null;
    if(f&&f.size>8*1024*1024){setStatus('Failas per didelis. Maksimaliai 8 MB.');e.target.value='';return;}
    setFile(f);if(f){setLibraryItemId('');setPreparationStatus('ready');}
   }}/></label>
   {file&&<p>📎 Pasirinkta: <strong>{file.name}</strong> ({(file.size/1024/1024).toFixed(2)} MB)</p>}
   <button className="primary" type="button" disabled={busy||!number.trim()||!productNumber.trim()||!productName.trim()} onClick={save}>{busy?'Saving...':'💾 Save order and file'}</button>
   {status&&<p role="status" style={{color:status.startsWith('✅')?'#82ddb2':'#ffc6a5'}}>{status}</p>}
   <p style={{fontSize:12}}>Upload products to the <strong>Product Library</strong> first, then select them here. Manual file uploads remain available.</p>
   <p style={{fontSize:12}}>To add another item to an existing order, click “+ New product” on the right. Files are stored in a private PostgreSQL database, not in a public GitHub repository or website directory.</p>
  </section>
  <section className="panel">
   <h3>📋 Orders</h3>
   <button type="button" className="secondary" onClick={()=>void refresh()}>↻ Refresh list</button>
   {loading&&<p>Loading orders...</p>}
   {!loading&&!orders.length&&<p>No orders yet.</p>}
   {orders.map(order=><div key={order.id} className="ticket-section-editor" style={{marginTop:14}}>
    <h3>📦 #{order.orderNumber}</h3>
    <p><strong>{order.productName}</strong></p>
    <p>Buyer: {order.buyerId?'Discord ID '+order.buyerId:'⚠️ Unassigned'}</p>
    {order.items.map(item=><div key={item.id} style={{padding:'8px 0',borderTop:'1px solid #34364b'}}>
     <strong>Produktas #{item.productNumber} — {item.productName}</strong>
     <p style={{fontSize:12}}>📎 {item.fileName??'File not uploaded yet'}</p>
     <p style={{fontSize:12}}><strong>Status: {statusLabels[item.preparationStatus]??statusLabels.preparing}</strong></p>
     <p style={{fontSize:12}}>{item.deliveredAt?'✅ Sent via DM ('+new Date(item.deliveredAt).toLocaleString('en-GB')+')':'⏳ Not collected'}</p>
     <button type="button" className="secondary" onClick={()=>{setNumber(order.orderNumber);setBuyerId(order.buyerId??'');setProductNumber(item.productNumber);setProductName(item.productName);setPreparationStatus(item.preparationStatus??'preparing');setLibraryItemId('');setFile(null);}}>Edit / upload file</button>
    </div>)}
    <button type="button" className="secondary" onClick={()=>{setNumber(order.orderNumber);setBuyerId(order.buyerId??'');setProductNumber(String(order.items.length+1));setProductName('');setPreparationStatus('preparing');setLibraryItemId('');setFile(null);}}>+ Naujas produktas</button>
    <div style={{marginTop:12,borderTop:'1px solid #34364b',paddingTop:12}}>
     {deleteOrderId!==order.id
      ?<button type="button" className="secondary" style={{color:'#ff8888'}} onClick={()=>{setDeleteOrderId(order.id);setDeleteConfirm('');}}>🗑️ Delete order</button>
      :<div style={{display:'grid',gap:9}}>
       <p style={{fontSize:12,color:'#ffc6a5'}}>⚠️ You will permanently delete order #{order.orderNumber}, all its items, and attached files. Previously sent DMs will not be deleted. Product Library files will remain.</p>
       <label>Enter the order number to confirm: <strong>{order.orderNumber}</strong>
        <input value={deleteConfirm} onChange={e=>setDeleteConfirm(e.target.value)} placeholder={order.orderNumber} autoComplete="off"/>
       </label>
       <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        <button type="button" className="secondary" disabled={deleting||deleteConfirm.trim()!==order.orderNumber}
         style={{color:'#ff8888'}} onClick={()=>void deleteOrder(order)}>{deleting?'Deleting...':'🗑️ Confirm deletion'}</button>
        <button type="button" className="secondary" disabled={deleting} onClick={()=>{setDeleteOrderId(null);setDeleteConfirm('');}}>Cancel</button>
       </div>
      </div>}
    </div>
   </div>)}
  </section>
 </div>;
}
