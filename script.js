let counter = 0;

const nameInp = document.getElementById('product-name');
const priceInp = document.getElementById('product-price');
const categoryInp = document.getElementById('product-category');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('products-container');
const countView = document.getElementById('products-count');

function updateUI() {
    const total = list.querySelectorAll('.product-card').length;
    countView.textContent = total;
    if (total === 0) {
        list.innerHTML = '<p id="empty" class="text-zinc-500 font-mono">inventory is empty</p>';
    } else {
        const emptyMsg = document.getElementById('empty');
        if (emptyMsg) emptyMsg.remove();
    }
}

addBtn.onclick = () => {
    const name = nameInp.value.trim();
    const price = priceInp.value;
    const category = categoryInp.value;

    if (!name || !price || !category) return alert('please fill all the fields');

    const isExist = Array.from(list.querySelectorAll('.card-name'))
    .some(el => el.textContent.toLowerCase() === name.toLowerCase());
    if (isExist) return alert('this product already exists');

    const card = document.createElement('div');
    card.className = `product-card ${category.toLowerCase()}`;
    card.innerHTML = `
        <div class="card-top">
            <span class="card-name">${name}</span>
            <span class="category-chip">${category}</span>
        </div>
        <div class="card-price">${price} EGP</div>
        <button class="btn-delete" onclick="this.parentElement.remove(); updateUI();"> Delete </button>
    `;

    list.appendChild(card);
    nameInp.value = '';
    priceInp.value = '';
    categoryInp.value = '';
    nameInp.focus();
    
    updateUI();
};

document.getElementById('clear-all-btn').onclick = () => {
    if (confirm('Are you sure you want to clear all products?')) {
        list.innerHTML = '';
        updateUI();
    }
};



updateUI();