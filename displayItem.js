function filterItems() {
  // 1. Pobierz wybraną wartość z dropdowna
  let selectedType = document.getElementById('filterType').value;

  // 2. Pobierz wszystkie zapisane produkty z localStorage
  const shoppingList = localStorage.getItem('shoppingList');
  let shoppingListArray = shoppingList ? JSON.parse(shoppingList) : [];

  // 3. Przefiltruj tablicę (jeśli "all", zostaw wszystko)
  let filteredArray = selectedType === 'all'
    ? shoppingListArray
    : shoppingListArray.filter(item => item.itemType === selectedType);

  // 4. Wyświetl przefiltrowane elementy w HTML
  let container = document.getElementById('shoppingListContainer');
  container.innerHTML = ''; // wyczyść poprzedni widok

  filteredArray.forEach(item => {
    let li = document.createElement('li');
    li.textContent = `${item.nazwa} (${item.itemType}) `;

    // Opcjonalnie: przycisk usuwania od razu podpięty pod id
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Usuń';
    deleteBtn.addEventListener('click', removeItem.bind(null, item.id));

    li.appendChild(deleteBtn);
    container.appendChild(li);
  });
}