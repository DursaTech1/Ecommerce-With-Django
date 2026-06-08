// Small UI helpers: toasts, quantity controls, thumbnail gallery
document.addEventListener('DOMContentLoaded', function(){
  // Quantity on product detail
  const qtyInput = document.getElementById('product-quantity')
  if(qtyInput){
    const dec = document.getElementById('qty-decrease')
    const inc = document.getElementById('qty-increase')
    dec?.addEventListener('click', ()=>{ qtyInput.value = Math.max(1, parseInt(qtyInput.value||1)-1) })
    inc?.addEventListener('click', ()=>{ qtyInput.value = Math.max(1, parseInt(qtyInput.value||1)+1) })

    // Bind update-cart button to include quantity
    document.querySelectorAll('.update-cart').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const q = Number(qtyInput.value || 1)
        // Attach quantity to payload via dataset (cart.js expects productId and action)
        btn.setAttribute('data-quantity', q)
      })
    })
  }

  // Gallery thumbs
  document.querySelectorAll('.gallery .thumb').forEach(thumb=>{
    thumb.addEventListener('click', (e)=>{
      document.querySelectorAll('.gallery .thumb').forEach(t=>t.classList.remove('active'))
      thumb.classList.add('active')
      const main = document.querySelector('.main-image')
      if(main) main.src = thumb.src
    })
  })

  // Simple toast
  window.toast = function(msg, type=''){
    const t = document.createElement('div')
    t.className = 'toast-custom p-3 rounded shadow-sm'
    t.style.background = type==='error' ? 'rgba(239,68,68,0.95)' : 'rgba(16,185,129,0.95)'
    t.style.color = '#fff'
    t.textContent = msg
    document.body.appendChild(t)
    setTimeout(()=>{ t.style.opacity=0; setTimeout(()=>t.remove(),300) },3000)
  }
})
