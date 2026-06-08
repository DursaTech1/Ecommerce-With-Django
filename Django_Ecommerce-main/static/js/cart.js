const updateButtons = document.querySelectorAll(".update-cart")
const cartTotalNav = document.getElementById("cart-totalnav")
const cartTotalItem = document.getElementById("cart-totalItem")
const cartTotalPrice = document.getElementById("cart-totalPrice")
const url = '/update_item/'

updateButtons.forEach(button => {
    button.addEventListener('click', async (e) => {
        const productId = button.getAttribute('data-product')
        const action = button.getAttribute('data-action')
        console.log('productId', productId, 'Action', action)

        if (typeof user === 'undefined' || user === 'AnonymousUser') {
            addCookieItem(productId, action)
            return
        }

        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrftoken },
                body: JSON.stringify({ productId, action })
            })
            if (!res.ok) throw new Error('Network error')
            const data = await res.json()
            // update badge and totals
            if (cartTotalNav) cartTotalNav.textContent = data.cart_total
            if (cartTotalItem) cartTotalItem.textContent = data.cart_total
            if (cartTotalPrice) cartTotalPrice.textContent = '$ ' + (data.cart_totalPrice || 0).toFixed(2)

            // update quantity and item total if present in DOM
            const qtyElem = document.getElementById('item-quantity-' + productId)
            if (qtyElem) qtyElem.textContent = data.quantity
            const itemTotalElem = document.getElementById('item-totalprice-' + productId)
            if (itemTotalElem) itemTotalElem.textContent = '$' + (data.quantity * data.unitprice).toFixed(2)

            if (data.quantity === 0) {
                // remove row if quantity zero
                const row = document.querySelector('[data-product-row="' + productId + '"]')
                if (row) row.remove()
            }

        } catch (err) {
            console.error('Update failed', err)
        }
    })
})

function addCookieItem(productId, action) {
    console.log('Not logged in — updating cookie cart')
    if (!window.cart) cart = {}
    if (action === 'add') {
        if (!cart[productId]) cart[productId] = { quantity: 1 }
        else cart[productId].quantity += 1
    } else if (action === 'remove') {
        if (cart[productId]) cart[productId].quantity -= 1
        if (cart[productId] && cart[productId].quantity <= 0) delete cart[productId]
    }
    document.cookie = 'cart=' + JSON.stringify(cart) + ';domain=;path=/'
    location.reload()
}

