document.addEventListener('DOMContentLoaded', async () => {
  const authWarning = document.getElementById('authWarning');
  const appContainer = document.getElementById('appContainer');
  const contactsList = document.getElementById('contactsList');
  const loader = document.getElementById('loader');
  const contactForm = document.getElementById('contactForm');
  const cancelBtn = document.getElementById('cancelBtn');
  const submitBtn = document.getElementById('submitBtn');

  if (!auth.isAuthenticated()) {
    authWarning.style.display = 'block';
    return;
  }

  appContainer.style.display = 'block';

  const loadContacts = async () => {
    try {
      loader.style.display = 'block';
      const contacts = await api.request('/contacts', 'GET', null, true);
      renderContacts(contacts);
    } catch (error) {
      contactsList.innerHTML = `<p class="error-message">Error loading contacts: ${error.message}</p>`;
    } finally {
      loader.style.display = 'none';
    }
  };

  const renderContacts = (contacts) => {
    contactsList.innerHTML = '';
    if (contacts.length === 0) {
      contactsList.innerHTML = '<p class="text-center">No contacts saved yet.</p>';
      return;
    }

    contacts.forEach(contact => {
      const el = document.createElement('div');
      el.className = 'card contact-card';
      el.innerHTML = `
        <div class="contact-info">
          <h4>${contact.name}</h4>
          <p>📞 ${contact.phone}</p>
          <p>${contact.relationship ? `👤 ${contact.relationship}` : ''}</p>
        </div>
        <div class="contact-actions">
          <button class="btn btn-outline edit-btn" data-id="${contact._id}">Edit</button>
          <button class="btn btn-secondary delete-btn" style="background-color: #dc3545;" data-id="${contact._id}">Delete</button>
        </div>
      `;
      contactsList.appendChild(el);
    });

    // Attach edit events
    document.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const contact = contacts.find(c => c._id === id);
        
        document.getElementById('editId').value = contact._id;
        document.getElementById('name').value = contact.name;
        document.getElementById('phone').value = contact.phone;
        document.getElementById('relationship').value = contact.relationship || '';
        
        submitBtn.textContent = 'Update Contact';
        cancelBtn.classList.remove('hidden');
        window.scrollTo(0, 0);
      });
    });

    // Attach delete events
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        if(confirm('Are you sure you want to delete this contact?')) {
          const id = e.target.getAttribute('data-id');
          try {
            await api.request(`/contacts/${id}`, 'DELETE', null, true);
            loadContacts();
          } catch (error) {
            alert('Failed to delete contact: ' + error.message);
          }
        }
      });
    });
  };

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = document.getElementById('editId').value;
    const data = {
      name: document.getElementById('name').value,
      phone: document.getElementById('phone').value,
      relationship: document.getElementById('relationship').value
    };

    try {
      submitBtn.disabled = true;
      if (id) {
        // Update
        await api.request(`/contacts/${id}`, 'PUT', data, true);
      } else {
        // Create
        await api.request('/contacts', 'POST', data, true);
      }
      
      contactForm.reset();
      document.getElementById('editId').value = '';
      submitBtn.textContent = 'Save Contact';
      cancelBtn.classList.add('hidden');
      loadContacts();
    } catch (error) {
      alert('Failed to save contact: ' + error.message);
    } finally {
      submitBtn.disabled = false;
    }
  });

  cancelBtn.addEventListener('click', () => {
    contactForm.reset();
    document.getElementById('editId').value = '';
    submitBtn.textContent = 'Save Contact';
    cancelBtn.classList.add('hidden');
  });

  // initial load
  loadContacts();
});
