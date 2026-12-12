var CATS=['Food','Transport','Shopping','Bills','Health','Education','Entertainment','Other'];
var COLORS={Food:'#ef6c00',Transport:'#1565c0',Shopping:'#6a1b9a',Bills:'#c62828',Health:'#2e7d32',Education:'#00838f',Entertainment:'#ad1457',Other:'#616161'};
var KEY='expense_tracker_v1',items=[],editingId=null;
try{items=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){items=[]}
function save(){localStorage.setItem(KEY,JSON.stringify(items))}
function inr(n){return '₹'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:0,maximumFractionDigits:2})}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var catSel=document.getElementById('category'),filterCat=document.getElementById('filterCat');
CATS.forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c;catSel.appendChild(o);
var o2=document.createElement('option');o2.value=c;o2.textContent=c;filterCat.appendChild(o2);});
document.getElementById('date').value=new Date().toISOString().slice(0,10);
function monthKey(d){return d.slice(0,7)}
function render(){var fc=filterCat.value,fm=document.getElementById('filterMonth').value;
var shown=items.filter(function(x){return(!fc||x.category===fc)&&(!fm||monthKey(x.date)===fm)})
.slice().sort(function(a,b){return a.date<b.date?1:-1});
var rows=document.getElementById('rows');
rows.innerHTML=shown.map(function(x){return '<tr><td>'+esc(x.date)+'</td><td>'+esc(x.title)+'</td><td><span class="cat">'+esc(x.category)+'</span></td><td><b>'+inr(x.amount)+'</b></td><td><button class="small" data-edit="'+x.id+'">Edit</button> <button class="small" data-del="'+x.id+'">Delete</button></td></tr>'}).join('');
document.getElementById('empty').textContent=shown.length?'':'No expenses match. Add one on the left.';
var sum=shown.reduce(function(s,x){return s+x.amount},0);
document.getElementById('shownTotal').textContent='Showing '+shown.length+' expense(s), total '+inr(sum)+'.';
rows.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){
if(confirm('Delete this expense?')){items=items.filter(function(x){return x.id!==+b.getAttribute('data-del')});save();render();}}});
rows.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){startEdit(+b.getAttribute('data-edit'))}});
var now=new Date(),mk=now.toISOString().slice(0,7);
var monthItems=items.filter(function(x){return monthKey(x.date)===mk});
var mTotal=monthItems.reduce(function(s,x){return s+x.amount},0);
document.getElementById('monthTotal').textContent=inr(mTotal);
document.getElementById('monthNote').textContent=monthItems.length+' expense(s) in '+now.toLocaleDateString('en-IN',{month:'long',year:'numeric'})+'.';
var byCat={};monthItems.forEach(function(x){byCat[x.category]=(byCat[x.category]||0)+x.amount});
var entries=Object.keys(byCat).map(function(c){return[c,byCat[c]]}).sort(function(a,b){return b[1]-a[1]});
var chart=document.getElementById('chart'),legend=document.getElementById('legend');
if(!entries.length){chart.innerHTML='<p>No expenses this month yet.</p>';legend.innerHTML='';return;}
var max=entries[0][1],h=entries.length*34+10;
var svg='<svg width="100%" height="'+h+'" viewBox="0 0 320 '+h+'" role="img" aria-label="Category breakdown chart">';
entries.forEach(function(e,i){var w=Math.max(4,Math.round(e[1]/max*190)),y=i*34+6;
svg+='<rect x="0" y="'+y+'" width="'+w+'" height="20" rx="4" fill="'+COLORS[e[0]]+'"></rect>';
svg+='<text x="'+(w+8)+'" y="'+(y+15)+'" font-size="13" fill="#263238">'+inr(e[1])+'</text>';});
svg+='</svg>';chart.innerHTML=svg;
legend.innerHTML=entries.map(function(e){var pct=mTotal?Math.round(e[1]/mTotal*100):0;
return '<span style="color:'+COLORS[e[0]]+'">■</span> '+e[0]+': '+inr(e[1])+' ('+pct+'%)'}).join('<br>');}
function startEdit(id){var x=items.filter(function(i){return i.id===id})[0];if(!x)return;editingId=id;
document.getElementById('title').value=x.title;document.getElementById('amount').value=x.amount;
catSel.value=x.category;document.getElementById('date').value=x.date;
document.getElementById('formTitle').textContent='Edit expense';
document.getElementById('submitBtn').textContent='Save changes';
document.getElementById('cancelEdit').style.display='inline-block';
window.scrollTo({top:0,behavior:'smooth'});}
function resetForm(){editingId=null;document.getElementById('form').reset();
document.getElementById('date').value=new Date().toISOString().slice(0,10);
document.getElementById('formTitle').textContent='Add expense';
document.getElementById('submitBtn').textContent='Add expense';
document.getElementById('cancelEdit').style.display='none';document.getElementById('err').textContent='';}
document.getElementById('cancelEdit').onclick=resetForm;
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();
var title=document.getElementById('title').value.trim(),amount=parseFloat(document.getElementById('amount').value),
category=catSel.value,date=document.getElementById('date').value,err=document.getElementById('err');
if(title.length<2){err.textContent='Enter a title (at least 2 characters).';return;}
if(!(amount>0)||amount>10000000){err.textContent='Enter an amount greater than ₹0.';return;}
if(!date){err.textContent='Pick a date.';return;}
err.textContent='';
if(editingId){items=items.map(function(x){return x.id===editingId?{id:x.id,title:title,amount:amount,category:category,date:date}:x});}
else items.push({id:Date.now(),title:title,amount:amount,category:category,date:date});
save();resetForm();render();});
filterCat.addEventListener('change',render);
document.getElementById('filterMonth').addEventListener('change',render);
document.getElementById('clearFilter').onclick=function(){filterCat.value='';document.getElementById('filterMonth').value='';render();};
render();
