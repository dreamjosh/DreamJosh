function initSearchFilter() {
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    if(!searchInput) return;
    categories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.name; opt.textContent = cat.name;
        categorySelect.appendChild(opt);
    });
    function filterDishes() {
        const term = searchInput.value.toLowerCase();
        const cat = categorySelect.value;
        const filtered = dishes.filter(d => {
            const matchSearch = d.name.toLowerCase().includes(term);
            const matchCat = !cat || d.category === cat;
            return matchSearch && matchCat;
        });
        renderDishes(filtered);
    }
    searchInput.addEventListener('input', filterDishes);
    categorySelect.addEventListener('change', filterDishes);
}
initSearchFilter();
