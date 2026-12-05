(function () {
  const catalog = document.querySelector('#product-catalog'); if (!catalog || !window.BELHA_DATA) return;
  const data = window.BELHA_DATA.products; const search = document.querySelector('#product-search'); const buttons = document.querySelectorAll('.filter-btn'); let filter = 'Todos';
  function render() { const query = (search?.value || '').toLowerCase().trim(); const items = data.filter(item => (filter === 'Todos' || item.category === filter) && `${item.name} ${item.description}`.toLowerCase().includes(query)); catalog.innerHTML = items.length ? items.map(window.Belha.productCard).join('') : '<div class="empty-state"><h3>No se encontraron productos</h3><p>Probá con otra búsqueda o categoría.</p></div>'; }
  search?.addEventListener('input', render); buttons.forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; buttons.forEach(item => item.classList.toggle('active', item === button)); render(); })); render();
})();
