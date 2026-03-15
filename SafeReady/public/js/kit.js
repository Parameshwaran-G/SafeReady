document.addEventListener('DOMContentLoaded', () => {
  const checklistEl = document.getElementById('checklist');
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  const resetBtn = document.getElementById('resetBtn');

  const defaultItems = [
    { id: 'water', text: 'Water (1 gallon per person per day)' },
    { id: 'food', text: 'Non-perishable food (3-day supply)' },
    { id: 'radio', text: 'Battery-powered or hand-crank radio' },
    { id: 'flashlight', text: 'Flashlight and extra batteries' },
    { id: 'firstaid', text: 'First Aid Kit' },
    { id: 'whistle', text: 'Whistle to signal for help' },
    { id: 'tools', text: 'Wrench or pliers to turn off utilities' },
    { id: 'canopener', text: 'Manual can opener' },
    { id: 'maps', text: 'Local maps' },
    { id: 'meds', text: 'Prescription medications' }
  ];

  let items = JSON.parse(localStorage.getItem('kitItems')) || defaultItems.map(i => ({ ...i, checked: false }));

  const saveItems = () => {
    localStorage.setItem('kitItems', JSON.stringify(items));
    updateProgress();
  };

  const updateProgress = () => {
    const checkedCount = items.filter(i => i.checked).length;
    const total = items.length;
    const percentage = Math.round((checkedCount / total) * 100);
    
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}%`;
  };

  const renderItems = () => {
    checklistEl.innerHTML = '';
    
    items.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = `check-item ${item.checked ? 'completed' : ''}`;
      
      div.innerHTML = `
        <input type="checkbox" id="${item.id}" ${item.checked ? 'checked' : ''}>
        <label for="${item.id}">${item.text}</label>
      `;
      
      const checkbox = div.querySelector('input');
      checkbox.addEventListener('change', (e) => {
        items[index].checked = e.target.checked;
        if(e.target.checked) {
          div.classList.add('completed');
        } else {
          div.classList.remove('completed');
        }
        saveItems();
      });

      checklistEl.appendChild(div);
    });
    
    updateProgress();
  };

  resetBtn.addEventListener('click', () => {
    if(confirm('Are you sure you want to reset your checklist?')) {
      items = items.map(i => ({...i, checked: false}));
      saveItems();
      renderItems();
    }
  });

  renderItems();
});
