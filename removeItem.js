function removeItem(id) {
    
    const shoppingList = localStorage.getItem('shoppingList');
    let shoppingListArray = shoppingList ? JSON.parse(shoppingList) : [];

    const selectedItem = shoppingListArray.find(item => item.id === id);

    shoppingListArray.splice(shoppingListArray.indexOf(selectedItem), 1);

    localStorage.setItem('shoppingList', JSON.stringify(shoppingListArray));

    filterItems(); // <--- odświeża widok od razu po usunięciu
}