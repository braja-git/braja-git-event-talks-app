document.addEventListener('DOMContentLoaded', () => {
    const filterContainer = document.getElementById('category-filters');
    const talkItems = document.querySelectorAll('.schedule-item[data-categories]');

    const categories = new Set();
    talkItems.forEach(item => {
        const cats = item.dataset.categories.split(',');
        cats.forEach(cat => categories.add(cat.trim()));
    });

    const allButton = document.createElement('button');
    allButton.textContent = 'All';
    allButton.classList.add('active');
    allButton.addEventListener('click', () => filterTalks('All'));
    filterContainer.appendChild(allButton);

    categories.forEach(category => {
        const button = document.createElement('button');
        button.textContent = category;
        button.addEventListener('click', () => filterTalks(category));
        filterContainer.appendChild(button);
    });

    function filterTalks(selectedCategory) {
        talkItems.forEach(item => {
            if (selectedCategory === 'All' || item.dataset.categories.includes(selectedCategory)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });

        document.querySelectorAll('#category-filters button').forEach(btn => {
            if (btn.textContent === selectedCategory) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
});