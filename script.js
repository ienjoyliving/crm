const leads = [
    { id: 1, name: "Иван", course: "JavaScript", budget: 30000, status: "new" },
    { id: 2, name: "Анна", course: "Python", budget: 45000, status: "inWork" },
    { id: 3, name: "Максим", course: "AI", budget: 70000, status: "hot" },
    { id: 4, name: "Елена", course: "JavaScript", budget: 25000, status: "closed" },
    { id: 5, name: "Олег", course: "AI", budget: 90000, status: "hot" },
    { id: 6, name: "Иван", course: "Python", budget: 55000, status: "new" },
    { id: 7, name: "Сергей", course: "JavaScript", budget: 35000, status: "hot" },
    { id: 8, name: "Мария", course: "AI", budget: 80000, status: "inWork" }
];

const searchInput = document.getElementById('searchInput');
const courseFilter = document.getElementById('courseFilter');
const sortSelect = document.getElementById('sortSelect');
const leadsContainer = document.getElementById('leadsContainer');
const leadsCountEl = document.getElementById('leadsCount');
const totalBudgetEl = document.getElementById('totalBudget');

const statusNames = { new: 'NEW', inWork: 'IN WORK', hot: 'HOT', closed: 'CLOSED' };

function show() {
    const search = searchInput.value.toLowerCase();
    const course = courseFilter.value;
    const sort = sortSelect.value;


    let data = leads.filter(item => 
        item.name.toLowerCase().includes(search) && 
        (!course || item.course === course)
    );


    if (sort === 'name-asc') data.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    if (sort === 'budget-desc') data.sort((a, b) => b.budget - a.budget);
    if (sort === 'budget-asc') data.sort((a, b) => a.budget - b.budget);


    if (data.length === 0) {
        leadsContainer.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#999">Нет результатов</p>';
    } else {
        leadsContainer.innerHTML = data.map(item => `
        <div class="card status-${item.status}">
            <div class="card-name">${item.name}</div>
            <div class="card-course">${item.course}</div>
            <div class="card-budget">${item.budget.toLocaleString('ru-RU')} ₽</div>
            <div class="card-status">${statusNames[item.status]}</div>
        </div>
        `).join('');
    }


    const count = data.length;
    const total = data.reduce((sum, item) => sum + item.budget, 0);

    leadsCountEl.textContent = count;
    totalBudgetEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
}

searchInput.addEventListener('input', show);
courseFilter.addEventListener('change', show);
sortSelect.addEventListener('change', show);

show();
