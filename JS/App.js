function getStyleProperty(r, property){
    var rs= getComputedStyle(r);
    return rs.getPropertyValue(property);
}

function setStyleProperty(r, property, value){
    r.style.setProperty(property, value);
}

function addItemSpace(){
    let container = document.getElementById("main-container");
    let itemSpace = document.createElement("div");
    let itemHover = document.createElement("div");
    itemHover.classList.add("item-space-hover");
    itemSpace.classList.add("item-space");

    container.appendChild(itemSpace);
    itemSpace.appendChild(itemHover);
}

function clearItemSpaces(){
    let container = document.getElementById("main-container");
    while(container.firstChild){
        container.removeChild(container.firstChild);
    }
}

function addItem(itemName){
    let container = document.getElementById("item-list-container");
    let item = document.createElement("div");
    item.addEventListener("click", handleClickItem);
    item.classList.add("item");

    let itemText = document.createElement("p");
    itemText.textContent = itemName;

    container.appendChild(item);
    item.appendChild(itemText);
}

function openAddItemCtxMenu(){
    let ctxMenu = document.getElementById("add-item-ctx-menu");
    ctxMenu.style.display = "flex";
}

function closeAddItemCtxMen(){
    let ctxMenu = document.getElementById("add-item-ctx-menu");
    ctxMenu.style.display = "none";
}

function handleClickItem(){
    let itemElementText = this.firstChild.innerHTML;
    console.log(itemElementText);
}

document.addEventListener("DOMContentLoaded", function() {

    let r = document.querySelector(":root");

    let rowsSelector = document.getElementById("row-select");
    let colsSelector = document.getElementById("col-select");
    let generateButton = document.getElementById("generate-button");

    let openAddItemCtxMenuButton = document.getElementById("add-item-button");
    let addItemButton = document.getElementById("add-item-ctx-menu-button");
    let removeItemButton = document.getElementById("remove-item-button");

    generateButton.addEventListener("click", function(event) {
        event.preventDefault(); // Prevent form submission

        clearItemSpaces();

        let rows = parseInt(rowsSelector.value);
        let cols = parseInt(colsSelector.value);

        let numItems = rows * cols;
        
        setStyleProperty(r, "--num-rows", rows);
        setStyleProperty(r, "--num-cols", cols);
        for(let i = 0; i < numItems; i++) {
            addItemSpace();
        }

        console.log("Rows: " + rows + ", Columns: " + cols);
    })

    openAddItemCtxMenuButton.addEventListener("click", function() {
        openAddItemCtxMenu();
    })

    addItemButton.addEventListener("click", function(event) {
        event.preventDefault();
        let itemNameInput = document.getElementById("item-name");
        let itemName = itemNameInput.value.trim();
        addItem(itemName);
        closeAddItemCtxMen();
    })

})
