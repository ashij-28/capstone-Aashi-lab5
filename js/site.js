// Landing-page filter for the static transaction cards (visual helper only)
document.getElementById('ft')?.addEventListener('change',e=>{
  document.querySelectorAll('.tcards .tx').forEach(c=>{c.hidden=e.target.value!=='all'&&c.dataset.t!==e.target.value;});
});
