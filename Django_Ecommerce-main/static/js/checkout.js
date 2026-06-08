const form = document.getElementById('form')
const button = document.getElementById('make-payment')
const csrftoken = form ? form.querySelector('input[name="csrfmiddlewaretoken"]')?.value : ''

console.log('New token', csrftoken)

function submitFormData() {
    console.log("Payment Button Clicked")

    var userFormData = {
        'name': null,
        'email': null,
        'total': totalPrice,
    }

    var shippingInfo = {
        'address': null,
        'city': null,
        'state': null,
        'zipcode': null,
    }

    if (shipping != 'False') {
        shippingInfo.address = form.address.value
        shippingInfo.city = form.city.value
        shippingInfo.state = form.state.value
        shippingInfo.zipcode = form.zipcode.value
    }

    if (user == "AnonymousUser") {
        userFormData.name = form.name.value
        userFormData.email = form.email.value
    }// problem here 

    var url = '/process_order/'


    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrftoken },
        body: JSON.stringify({ userFormData, shippingInfo })
    }).then(res => {
        if (!res.ok) throw new Error('Network response was not ok')
        return res.json()
    }).then(data => {
        console.log('Process order successfully..', data)
        alert('Processing your order..')
        cart = {}
        document.cookie = 'cart=' + JSON.stringify(cart) + ';domain=;path=/'
        window.location.href = storeURL
    }).catch(err => console.error('Order failed', err))


}

if (user != "AnonymousUser")
    document.getElementById("user-info").innerHTML = ""
// console.log(shipping)
if (shipping == 'False') {
    document.getElementById("form-wrapper").style.display = "none"
    document.getElementById('payment-info').classList.remove("hidden")
    if (quantity == 0) {
        document.getElementById("form-wrapper").style.display = "none"
        document.getElementById('payment-info').classList.add("hidden")
    }
}

form?.addEventListener('submit', function (event) {
    event.preventDefault()
    console.log('Form Submitted...')
    document.getElementById('form-button')?.classList.add('hidden')
    document.getElementById('payment-info')?.classList.remove('hidden')
})


