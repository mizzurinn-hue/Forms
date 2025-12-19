function calculateTotal() {
    const name = document.getElementById('username').value;
    const servicePrice = parseFloat(document.getElementById('service').value);
    const quantity = parseInt(document.getElementById('quantity').value);
    const isSupport = document.getElementById('support').checked;

    const priorityElement = document.querySelector('input[name="priority"]:checked');
    const priorityMultiplier = parseFloat(priorityElement.value);

    if (name === "" || servicePrice === 0) {
        document.getElementById('result').innerHTML = "Будь ласка, введіть ім'я та оберіть послугу!";
        document.getElementById('result').style.color = "red";
        return;
    }

    let total = servicePrice * quantity;
    total = total * priorityMultiplier;
    
    if (isSupport) {
        total += 500;
    }

    const resultDiv = document.getElementById('result');
    resultDiv.style.color = "#2d3436";
    resultDiv.innerHTML = `Шановний ${name}, вартість вашого замовлення: ${total.toFixed(2)} грн.`;
}