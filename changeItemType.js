function changeItemType(id, newType) {
    
    const shoppingList = localStorage.getItem('shoppingList');
    let shoppingListArray = shoppingList ? JSON.parse(shoppingList) : [];

    const selectedItem = shoppingListArray.find(item => item.id === id);

    if (selectedItem) {
        selectedItem.itemType = newType;
    }

    localStorage.setItem('shoppingList', JSON.stringify(shoppingListArray));

    filterItems(); // <--- odświeża widok od razu po usunięciu
}