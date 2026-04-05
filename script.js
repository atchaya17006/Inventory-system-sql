let items = JSON.parse(localStorage.getItem("items")) || [];

function addItem() {
    let name = document.getElementById("name").value;
    let qty = document.getElementById("qty").value;
    if(name && qty) {
        items.push({ name, qty });
        localStorage.setItem("items", JSON.stringify(items));
        display();
        document.getElementById("name").value = "";
        document.getElementById("qty").value = "";
    }
}

function display() {
    let list = document.getElementById("list");
    list.innerHTML = "";
    items.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${item.name} - ${item.qty} <button class="delete-btn" onclick="deleteItem(${index})">❌</button>`;
        list.appendChild(li);
    });
}

function deleteItem(index) {
    items.splice(index, 1);
    localStorage.setItem("items", JSON.stringify(items));
    display();
}

display();