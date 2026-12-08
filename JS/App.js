function getStyleProperty(r, property){
    var rs= getComputedStyle(r);
    return rs.getPropertyValue(property);
}

function setStyleProperty(r, property, value){
    r.style.setProperty(property, value);
}

function addItemSpace(number){
    let container = document.getElementById("main-container");
    let itemSpace = document.createElement("div");
    let itemNameSpace = document.createElement("p");

    itemSpace.classList.add("item-space");
    itemSpace.addEventListener("click", handleClickItemSpace);

    itemSpace.appendChild(itemNameSpace);
    container.appendChild(itemSpace);

    itemSpace.id="item-space-" + number;
    console.log(itemSpace.id.substring(11));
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
    
    const uniqueId = () => {
        const dateString = Date.now().toString(36);
        const randomString = Math.random().toString(36).substring(2);
        return dateString + randomString;
    }

    item.id = uniqueId();


    let itemText = document.createElement("p");
    itemText.textContent = itemName;

    container.appendChild(item);
    item.appendChild(itemText);
    items.push(itemName);
}

function openAddItemCtxMenu(){
    let ctxMenu = document.getElementById("add-item-ctx-menu");
    ctxMenu.style.display = "flex";
}

function closeAddItemCtxMen(){
    let ctxMenu = document.getElementById("add-item-ctx-menu");
    ctxMenu.style.display = "none";
}

function handleRemoveItemBtnClick(){
    removing = !removing;
    if(removing){
        document.getElementById("remove-item-text").style.display = "block";
    }else{
        document.getElementById("remove-item-text").style.display = "none";
    }
}

function handleClickItem(){
    if(!removing){
        let itemElementText = this.firstChild.innerHTML;
        console.log(itemElementText);
        currentItem = itemElementText;
    }else{
        if (currentItem === this.firstChild.innerHTML) {
            currentItem = "";
        }
        for (let i = 0; i < items.length; i++) {
            if (items[i] === this.firstChild.innerHTML) {
                items[i] = null;
                break;
            }
        }
        this.remove();
    }

}

function handleClickItemSpace(){
    let itemNameSpace = this.firstChild;
    itemNameSpace.innerHTML = currentItem;
    machineItems[this.id.substring(11)]
    console.log(this.id);
}

let removing = false;
let currentItem = "";

let GLOBAL_rows = 0;
let GLOBAL_cols = 0;
let items = [];
let machineItems = []

document.addEventListener("DOMContentLoaded", function() {

    let r = document.querySelector(":root");

    let rowsSelector = document.getElementById("row-select");
    let colsSelector = document.getElementById("col-select");
    let generateButton = document.getElementById("generate-button");

    let openAddItemCtxMenuButton = document.getElementById("add-item-button");
    let addItemButton = document.getElementById("add-item-ctx-menu-button");
    let removeItemButton = document.getElementById("remove-item-button");

    removeItemButton.addEventListener("click", handleRemoveItemBtnClick);

    generateButton.addEventListener("click", function(event) {
        event.preventDefault(); // Prevent form submission

        clearItemSpaces();

        let rows = parseInt(rowsSelector.value);
        let cols = parseInt(colsSelector.value);
        
        GLOBAL_rows = rows;
        GLOBAL_cols = cols;
        
        let numItems = rows * cols;
        machineItems.length = numItems;
        setStyleProperty(r, "--num-rows", rows);
        setStyleProperty(r, "--num-cols", cols);
        for(let i = 0; i < numItems; i++) {
            addItemSpace(i);
        }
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
