function calculateBill() {

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const address = document.getElementById("address").value.trim();

    if (name === "" || mobile === "" || address === "") {
        alert("⚠️ Please fill all customer details!");
        return;
    }

    const items = [
        { id: "burger", qtyId: "burgerQty", price: 120, label: "Burger" },
        { id: "pizza", qtyId: "pizzaQty", price: 250, label: "Pizza" },
        { id: "sandwich", qtyId: "sandwichQty", price: 90, label: "Sandwich" },
        { id: "fries", qtyId: "friesQty", price: 80, label: "Fries" },
        { id: "juice", qtyId: "juiceQty", price: 60, label: "Juice" }
    ];

    let total = 0;
    let hasItems = false;
    let output = "";

    output += `<h2>🧾 Order Summary</h2>`;
    output += `<div class="customer-name">👋 ${name}</div>`;

    for (let item of items) {

        const checkbox = document.getElementById(item.id);

        if (checkbox.checked) {

            let qty = parseInt(document.getElementById(item.qtyId).value);

            if (isNaN(qty) || qty < 1) {
                qty = 1;
            }

            const subTotal = qty * item.price;
            total += subTotal;
            hasItems = true;

            output += `
                <div class="item-line">
                    <span>${item.label} x ${qty}</span>
                    <strong>₹${subTotal}</strong>
                </div>
            `;
        }
    }
    if (!hasItems) {
        alert("⚠️ Please select at least one food item!");
        return;
    }
    output += `<hr>`;
    output += `<h3>💰 Grand Total = ₹${total}</h3>`;

    output += `<div class="thank-you">Thank You for Ordering! 🎉</div>`;

    output += `
        <div>
            <p>📞 Mobile: ${mobile}</p>
            <p>📍 Address: ${address}</p>
        </div>
    `;

    const summary = document.getElementById("summary");
    summary.innerHTML = output;

    summary.scrollIntoView({ behavior: "smooth" });
}