// contacts.js (final)

const contactsListEl = document.getElementById("contactsList");
const contactForm = document.getElementById("contactForm");
const authStatusEl = document.getElementById("authStatus");
const refreshBtn = document.getElementById("refreshBtn");

// helper for headers
const getAuthHeaders = () => {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("token");
  if (token) headers["Auth"] = token;
  return headers;
};

// show auth status on contacts page
function showAuthStatus() {
  const token = localStorage.getItem("token");
  if (!authStatusEl) return;
  if (token) {
    authStatusEl.innerHTML = `<div class="alert alert-success">You are logged in</div>`;
  } else {
    authStatusEl.innerHTML = `<div class="alert alert-warning">Not logged in — please <a href="/login">login</a></div>`;
  }
}
showAuthStatus();

async function fetchContacts() {
  if (!contactsListEl) return;
  try {
    const res = await fetch("/api/contact/me", {
      method: "GET",
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (data.userContact) renderContacts(data.userContact);
    else
      contactsListEl.innerHTML = `<div class="col-12"><div class="alert alert-info">${
        data.message || "No contacts"
      }</div></div>`;
  } catch (err) {
    console.error(err);
    contactsListEl.innerHTML = `<div class="col-12"><div class="alert alert-danger">Error fetching contacts</div></div>`;
  }
}

function renderContacts(list) {
  if (!contactsListEl) return;
  if (!list || list.length === 0) {
    contactsListEl.innerHTML = `<div class="col-12"><div class="alert alert-info">No contacts found</div></div>`;
    return;
  }

  contactsListEl.innerHTML = list
    .map(
      (c) => `
    <div class="col-md-6">
      <div class="contact-card d-flex justify-content-between align-items-start">
        <div>
          <h5 class="mb-1">${c.name} <span class="badge bg-secondary ms-2">${c.type}</span></h5>
          <div class="text-muted small">${c.email} • ${c.phone}</div>
        </div>
        <div class="text-end">
          <button class="btn btn-sm btn-outline-primary editBtn" data-id="${c._id}"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-outline-danger deleteBtn ms-1" data-id="${c._id}"><i class="bi bi-trash"></i></button>
        </div>
      </div>
    </div>
  `
    )
    .join("");

  document
    .querySelectorAll(".editBtn")
    .forEach((btn) => btn.addEventListener("click", onEdit));
  document
    .querySelectorAll(".deleteBtn")
    .forEach((btn) => btn.addEventListener("click", onDelete));
}

// edit
async function onEdit(e) {
  const id = e.currentTarget.dataset.id;
  try {
    const res = await fetch(`/api/contact/${id}`);
    const data = await res.json();
    if (data.userContact) {
      const c = data.userContact;
      document.getElementById("contactId").value = c._id;
      document.getElementById("c_name").value = c.name;
      document.getElementById("c_email").value = c.email;
      document.getElementById("c_phone").value = c.phone;
      document.getElementById("c_type").value = c.type;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else alert(data.message || "Cannot fetch contact");
  } catch (err) {
    console.error(err);
    alert("Error fetching contact");
  }
}

// delete
async function onDelete(e) {
  const id = e.currentTarget.dataset.id;
  if (!confirm("Delete this contact?")) return;
  try {
    const res = await fetch(`/api/contact/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    const data = await res.json();
    alert(data.message || "Deleted");
    fetchContacts();
  } catch (err) {
    console.error(err);
    alert("Error deleting");
  }
}

// add/update form submit
if (contactForm) {
  contactForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const id = document.getElementById("contactId").value;
    const name = document.getElementById("c_name").value.trim();
    const email = document.getElementById("c_email").value.trim();
    const phone = document.getElementById("c_phone").value.trim();
    const type = document.getElementById("c_type").value;

    if (!name || !email || !phone) {
      alert("Fill all fields");
      return;
    }

    try {
      let res;
      if (id) {
        res = await fetch(`/api/contact/${id}`, {
          method: "PUT",
          headers: getAuthHeaders(),
          body: JSON.stringify({ name, email, phone, type }),
        });
      } else {
        res = await fetch(`/api/contact/new`, {
          method: "POST",
          headers: getAuthHeaders(),
          body: JSON.stringify({ name, email, phone, type }),
        });
      }
      const data = await res.json();
      alert(data.message || "Saved");
      contactForm.reset();
      document.getElementById("contactId").value = "";
      fetchContacts();
    } catch (err) {
      console.error(err);
      alert("Error saving contact");
    }
  });
}

// refresh button
if (refreshBtn) refreshBtn.addEventListener("click", fetchContacts);

// initial load
document.addEventListener("DOMContentLoaded", () => {
  showAuthStatus();
  fetchContacts();
});
