document.addEventListener('DOMContentLoaded', async () => {
  const disasterGrid = document.getElementById('disasterGrid');
  const loader = document.getElementById('loader');
  const errorMsg = document.getElementById('errorMsg');
  const searchInput = document.getElementById('searchInput');

  let allDisasters = [];

  // Helper to get an icon based on disaster name
  const getIcon = (name) => {
    const icons = {
      'Earthquake': '🏚️',
      'Flood': '🌊',
      'Cyclone': '🌪️',
      'Hurricane': '🌀',
      'Wildfire': '🔥',
      'Tsunami': '🌊⚠️',
      'Drought': '☀️🏜️'
    };
    return icons[name] || '⚠️';
  };

  const renderDisasters = (disasters) => {
    disasterGrid.innerHTML = '';
    
    if (disasters.length === 0) {
      disasterGrid.innerHTML = '<p class="text-center" style="grid-column: 1 / -1;">No disasters found matching your criteria.</p>';
      return;
    }

    disasters.forEach(disaster => {
      const el = document.createElement('div');
      el.className = 'card disaster-card';
      
      const renderList = (title, items) => {
        if (!items || items.length === 0) return '';
        const lis = items.map(i => `<li>${i}</li>`).join('');
        return `<div class="section-title">${title}</div><ul class="info-list">${lis}</ul>`;
      };

      el.innerHTML = `
        <span class="disaster-icon">${getIcon(disaster.name)}</span>
        <h3>${disaster.name}</h3>
        <p>${disaster.description}</p>
        
        <div class="disaster-content">
          ${renderList('Warning Signs', disaster.warningSigns)}
          ${renderList('Preparation Steps', disaster.preparationSteps)}
          ${renderList('During Disaster', disaster.safetyTipsDuring)}
          ${renderList('After Disaster', disaster.safetyTipsAfter)}
        </div>
      `;
      disasterGrid.appendChild(el);
    });
  };

  try {
    const data = await api.request('/disasters', 'GET');
    allDisasters = data;
    
    // Seed database if empty for demo purposes
    if (allDisasters.length === 0) {
       await seedDisasters();
       allDisasters = await api.request('/disasters', 'GET');
    }

    loader.style.display = 'none';
    renderDisasters(allDisasters);

  } catch (error) {
    loader.style.display = 'none';
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'Failed to load disasters: ' + error.message;
  }

  // Search feature
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allDisasters.filter(d => d.name.toLowerCase().includes(term));
    renderDisasters(filtered);
  });
});

// Demo seed function
async function seedDisasters() {
  const tempArray = [
    {
      name: 'Earthquake',
      description: 'A sudden and violent shaking of the ground, sometimes causing great destruction.',
      warningSigns: ['Sudden shaking', 'Rumbling sound', 'Animal behaving strangely'],
      preparationSteps: ['Secure heavy furniture', 'Prepare emergency kit', 'Identify safe spots'],
      safetyTipsDuring: ['Drop, Cover, and Hold On', 'Stay away from windows', 'If outside, stay away from buildings and trees'],
      safetyTipsAfter: ['Check for injuries', 'Watch out for aftershocks', 'Stay tuned to radio for updates']
    },
    {
      name: 'Flood',
      description: 'An overflow of a large amount of water beyond its normal limits.',
      warningSigns: ['Heavy relentless rain', 'Rising water levels in rivers', 'Evacuation warnings'],
      preparationSteps: ['Move valuables to higher ground', 'Prepare sandbags', 'Charge your phone'],
      safetyTipsDuring: ['Move to higher ground immediately', 'Do not walk or drive through floodwaters', 'Stay out of rooms where water covers electrical outlets'],
      safetyTipsAfter: ['Wait for official "all clear"', 'Avoid wading in floodwater', 'Throw away food that touched floodwater']
    },
    {
      name: 'Wildfire',
      description: 'An uncontrolled fire that burns in wildland vegetation.',
      warningSigns: ['Smoke in the air', 'Hot and dry weather conditions', 'Red flag warnings'],
      preparationSteps: ['Clear flammable debris around home', 'Prepare evacuation bags', 'Plan escape routes'],
      safetyTipsDuring: ['Evacuate immediately if advised', 'Close windows and doors to prevent sparks', 'Wear protective clothing (long sleeves/pants)'],
      safetyTipsAfter: ['Do not return until told it is safe', 'Check roof and exterior for sparks/embers', 'Be cautious of ash and hazardous materials']
    }
  ];

  // Since we require admin token for standard POST /disasters, lets assume the backend allows it temporarily or we just skip error handling if it fails (admin logic commented in backend actually allows creation)
  try {
    // In our backend implementation, POST /api/disasters requires 'protect' but doesn't strictly check for the 'admin' role, so any logged-in user could possibly post. But it IS protected.
    // If not logged in, seeding might fail with 401. So this is a best-effort seed.
    if(auth.isAuthenticated()) {
      for (const d of tempArray) {
        await api.request('/disasters', 'POST', d, true);
      }
    }
  } catch (e) {
    console.log("Could not auto-seed, probably not logged in", e);
  }
}
