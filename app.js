//1. DOM-da siyahı render etmək (for ilə)

// 2.Sadə "ToDo List" app (loop ilə elementləri ekrana çıxartmaq)

// 3. Array-də filter əməliyyatı ilə sadə axtarış funksiyası

//!1. DOM-da siyahı render etmək (for ilə)
const items = [
    "JavaScript öyrənmək",
    "DOM manipulyasiyası",
    "Event handling",
    "Array metodları",
    "Function yazmaq",
    "Object yaradmaq",
    "Async/await", "Array metodları",
    "Function yazmaq",
    "Object yaradmaq",
    "Async/await",
    "Promise istifadəsi"
];

const listContainer = document.getElementById("list-container");

function renderList() {
    listContainer.innerHTML = ''
    const ul = document.createElement('ul');
    ul.className = 'item-list';
    for (let i = 0; i < items.length; i++) {
        const li = document.createElement('li');
        li.className = 'list-item';
        li.textContent = `${i + 1}. ${items[i]}`;
        ul.appendChild(li);
    }
    listContainer.appendChild(ul);

}
document.addEventListener('DOMContentLoaded', function() {
    renderList();
});