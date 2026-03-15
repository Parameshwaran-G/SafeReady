document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('resourcesGrid');
  const loader = document.getElementById('loader');

  const renderResources = (resources) => {
    container.innerHTML = '';
    
    if (resources.length === 0) {
      container.innerHTML = '<p class="text-center">No resources available at the moment.</p>';
      return;
    }

    resources.forEach(res => {
      const el = document.createElement('div');
      el.className = 'card resource-card';
      el.innerHTML = `
        <div class="resource-icon">📄</div>
        <div class="resource-content">
          <span class="resource-category">${res.category || 'General Guide'}</span>
          <h3 class="mb-1">${res.title}</h3>
          <p>${res.description}</p>
        </div>
        <a href="${res.fileUrl}" class="btn btn-primary mt-1" target="_blank">Download / View</a>
      `;
      container.appendChild(el);
    });
  };

  try {
    const data = await api.request('/resources', 'GET');
    
    let resources = data;

    // Auto seed for demo
    if (resources.length === 0) {
      await seedResources();
      resources = await api.request('/resources', 'GET');
    }

    loader.style.display = 'none';
    renderResources(resources);

  } catch (error) {
    loader.textContent = 'Failed to load resources: ' + error.message;
  }
});

async function seedResources() {
  const tempFiles = [
    { title: 'Family Communication Plan', description: 'A template to plan how your family will communicate during an emergency.', category: 'Template', fileUrl: '#' },
    { title: 'Pet Safety Guide', description: 'How to prepare and care for your pets before and during a disaster.', category: 'Guide', fileUrl: '#' },
    { title: 'First Aid Manual', description: 'Basic first aid procedures for common injuries.', category: 'Manual', fileUrl: '#' },
    { title: 'Home Hazard Hunt', description: 'Checklist to identify and secure potential hazards in your home.', category: 'Checklist', fileUrl: '#' }
  ];

  if(auth.isAuthenticated()) {
    try {
      for (const t of tempFiles) {
        await api.request('/resources', 'POST', t, true);
      }
    } catch(e) {}
  }
}
