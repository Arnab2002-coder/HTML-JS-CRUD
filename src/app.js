let productList = JSON.parse(localStorage.getItem("productList")) || [];

function processForm(form){
    let isValid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("descError").innerText = "";
    document.getElementById("categoryError").innerText = "";
    document.getElementById("priceError").innerText = "";

  if (!form.name.value.trim()) {
    document.getElementById("nameEror").innerText = "Product name is required";
    isValid = false;
  }

    if (!form.desc.value.trim()) {
    document.getElementById("descError").innerText = "Product description is required";
    isValid = false;
  }

  if(!form.category.value.trim()){
    document.getElementById("categoryError").innerText = "Category is required";
    isValid = false;
  }

  if(!form.price.value.trim()) {
     document.getElementById("priceError").innerText = "Price is required";
     isValid = false;
  }

    if (isValid) {
    const formData = {
      name: form.name.value,
      desc: form.desc.value,
      category: form.category.value,
      price: form.price.value,
      isPublish: form.isPublish.checked,
    };

    productList.push(formData);

    localStorage.setItem("productList", JSON.stringify(productList));

    displayProducts();
    form.reset();
}
      
}

function handleChange(event){
    console.log("change", event);
}

function handleSubmit(event){
    event.preventDefault();

    const form = event.target;

    processForm(form);

}

window.onload() = function (){
    displayProducts();
};

function displayProducts(){
    const ul = document.getElementById("list");
    ul.innerHTML = "";

    productList.forEach((product, index) => {
        const li = document.createElement("li");

        li.style.color = "blue";

        li.innerHTML = `${product.name} | ${product.desc} | ${product.category} | ${product.price}
                       <button onclick="handleEdit(${index})">Edit</button>
                       <button onclick="handleDelete(${index})">Delete</button>`;
        ul.appendChild(li);
    });
}

function handleDelete(id) {
    console.log("deleted", id);

    const newList = productList.filter((product, index) => index !== id);

    localStorage.setItem("productList", JSON.stringify(newList));
    displayProducts();

    window.location.reload();
}