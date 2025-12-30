document.querySelectorAll(".fa-plus-circle").forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.nextElementSibling;
    quantitySpan.innerText++;
    updateTotal(); 
});
});

document.querySelectorAll(".fa-minus-circle").forEach(btn => {
  btn.addEventListener("click", function () {
    const quantitySpan = this.previousElementSibling;
    if (quantitySpan.innerText > 0) {
      quantitySpan.innerText--;
    }
   updateTotal();
});
});

document.querySelectorAll(".fa-heart").forEach(btn => {
  btn.addEventListener("click", function () {
    this.classList.toggle("text-danger");
  });
});


document.querySelectorAll(".fa-trash-alt").forEach(btn => {
  btn.addEventListener("click", function () {
    this.parentElement.parentElement.parentElement.remove(); 
  });
});


const totalPriceElement = document.querySelector(".total");

function updateTotal() {
  let total = 0;

  
  const products = document.querySelectorAll(".card");

  products.forEach(product => {
    const unitPrice = parseInt(product.querySelector(".unit-price").innerText);
    const quantity = parseInt(product.querySelector(".quantity").innerText);

    total = total + unitPrice * quantity;
  });

  totalPriceElement.innerText = total + " $";
}