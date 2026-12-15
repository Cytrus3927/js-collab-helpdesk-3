function createItem() {
    
    if (document.getElementById('itemName').value === '' || document.getElementById('itemType').value === '') {
        alert('Please fill in all fields.');
        return;
    }
    
    let itemName = document.getElementById('itemName').value;
    let itemType = document.getElementById('itemType').value;

    const shoppingList = localStorage.getItem('shoppingList');

    let shoppingListArray = shoppingList ? JSON.parse(shoppingList) : [];

    const newItem = {
        id: Date.now(),
        nazwa: itemName.trim(),
        itemType: itemType.trim(),
    };
	
	try{
		checkNewItem(NewItem,shoppingListArray)
		shoppingListArray.push(newItem);
		localStorage.setItem('shoppingList', JSON.stringify(shoppingListArray));
	}	catch(error){
		alert.(error.message);
		}
}