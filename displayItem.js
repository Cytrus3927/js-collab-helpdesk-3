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

    // Nazwa produktu
    let nameSpan = document.createElement('span');
    nameSpan.textContent = `${item.nazwa} `;

    // Dropdown <select> do zmiany typu produktu
    let typeSelect = document.createElement('select');
    typeSelect.innerHTML = `
      <option value="nabial">Nabiał</option>
      <option value="pieczywo">Pieczywo</option>
      <option value="warzywa">Warzywa i owoce</option>
      <option value="chemia">Chemia</option>
    `;
    typeSelect.value = item.itemType; // ustawia aktualnie przypisaną kategorię

    typeSelect.addEventListener('change', (event) => {
      changeItemType(item.id, event.target.value);
    });

    // Przycisk usuwania odwołujący się bezpośrednio do removeItem
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Usuń';
    deleteBtn.addEventListener('click', removeItem.bind(null, item.id));

    li.appendChild(nameSpan);
    li.appendChild(typeSelect);
    li.appendChild(deleteBtn);
    container.appendChild(li);
  });
}