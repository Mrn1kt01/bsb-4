
const cards = document.querySelectorAll(".product-card");


cards.forEach(function(card) {

    const price = Number(card.querySelector(".price").textContent);
    const count = card.querySelector(".count");
    const itemTotal = card.querySelector(".item-total");

    const plus = card.querySelector(".plus");
    const minus = card.querySelector(".minus");

    plus.addEventListener("click", function() {
        count.textContent = Number(count.textContent) + 1;

        itemTotal.textContent = price * Number(count.textContent);

        updateTotal();
    });

    
    minus.addEventListener("click", function() {
        if (Number(count.textContent) > 0) {
            count.textContent = Number(count.textContent) - 1;
        }

        itemTotal.textContent = price * Number(count.textContent);

        updateTotal();
    });

});
function calculateTotal() {
    let sum = 0;

    cards.forEach(function(card) {
        const price = Number(card.querySelector(".price").textContent);
        const count = Number(card.querySelector(".count").textContent);

        sum = sum + price * count;
    });

    return sum;
}

function calculateDiscount(sum) {
    if (sum > 50000) {
        return sum * 10 / 100;
    } else {
        return 0;
    }
}

function updateTotal() {
    const sum = calculateTotal();
    const discount = calculateDiscount(sum);
    const finalSum = sum - discount;

    document.querySelector("#subtotal").textContent = sum;
    document.querySelector("#discount").textContent = discount;
    document.querySelector("#total").textContent = finalSum;
}
function updateClock() {
    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    document.querySelector("#clock").textContent =
        hours + ":" + minutes + ":" + seconds;
}

setInterval(updateClock, 1000);

updateClock();

const form = document.querySelector("#order-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#customer-name").value;
    const phone = document.querySelector("#customer-phone").value;
    const message = document.querySelector("#message");

    const sum = calculateTotal();

    if (name == "" || phone == "") {
        message.textContent = "Ism va telefon raqamini kiriting!";
    }
    else if (sum == 0) {
        message.textContent = "Iltimos, kamida bitta mahsulot tanlang!";
    }
    else {
        message.textContent = "Buyurtmangiz qabul qilindi!";
    }

});


