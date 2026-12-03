let productName = document.getElementById('productName');
let productType = document.getElementById('productType');
let productDesc = document.getElementById('productDesc');
let productPrice = document.getElementById('productPrice');
let tableBody = document.getElementById('tableBody');

let productsList = JSON.parse(localStorage.getItem('myProducts')) || [];
displayProducts();

function submitProduct() {
    let product = {
        name: productName.value,
        type: productType.value,
        desc: productDesc.value,
        price: productPrice.value
    };

    if(product.name && product.price) {
        productsList.push(product);
        localStorage.setItem('myProducts', JSON.stringify(productsList));
        clearForm();
        displayProducts();
    } else {
        alert("Please fill at least the Name and Price!");
    }
}

function clearForm() {
    productName.value = "";
    productType.value = "";
    productDesc.value = "";
    productPrice.value = "";
}

function displayProducts() {
    let cartona = "";
    for (let i = 0; i < productsList.length; i++) {
        cartona += `
            <tr>
                <td>${i + 1}</td>
                <td>${productsList[i].name}</td>
                <td>${productsList[i].type}</td>
                <td>${productsList[i].desc}</td>
                <td>$${productsList[i].price}</td>
                <td>
                    <button onclick="updateItem(${i})" class="btn-update"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteProduct(${i})" class="btn-delete"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    }
    tableBody.innerHTML = cartona;
}

function deleteProduct(index) {
    productsList.splice(index, 1);
    localStorage.setItem('myProducts', JSON.stringify(productsList));
    displayProducts();
}

// وظيفة بسيطة للتحديث (ملء الفورم بالبيانات القديمة)
function updateItem(index) {
    productName.value = productsList[index].name;
    productType.value = productsList[index].type;
    productDesc.value = productsList[index].desc;
    productPrice.value = productsList[index].price;
    deleteProduct(index); // حذف القديم عشان نضيف الجديد مكانه
}