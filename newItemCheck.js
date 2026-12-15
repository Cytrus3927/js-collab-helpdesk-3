

function checkNewItem(newItem, shoppingListArray){
	
	const Dozwolone_Typy=['warzywo','owoc','nabial','pieczywo','mieso','chemia','napoje','przekaski','przyprawy','dla_zwierzat','alkohol','inne'];

	
	if(newItem.nazwa.length<3 || newItem.nazwa.length>80)
		{ throw new Error('Nazwa produktu musi miec 3 znaki i nie miec wiecej niz 80 znakow.');}
	
	if(!Dozwolone_Typy.includes(newItem.itemType))
		{ throw new Error(`Nieprawidlowy typ: ${newItem.itemType}`);}
	
	if(shoppingListArray.some(item => item.nazwa.toLowerCase() === newItem.nazwa.toLowerCase()))
		{ throw new Error('Nowy produkt jest duplikatem');}
			
	if(shoppingListArray.length>999)
		{ throw new Error('Rozmiar listy przekracza limit')};
	
}
	
	
	
	
	
	
	