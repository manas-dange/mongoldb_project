// Load initial database.json into localStorage (only once)
async function loadDatabase() {
  if (!localStorage.getItem("database")) {
    const res = await fetch("database.json");
    const data = await res.json();
    localStorage.setItem("database", JSON.stringify(data));
  }
  renderUI();
}

// Helpers
function getDB() {
  return JSON.parse(localStorage.getItem("database"));
}
function saveDB(db) {
  localStorage.setItem("database", JSON.stringify(db));
}

// Render UI
function renderUI() {
  const db = getDB();

  // === EVENTS ===
  const eventsList = document.getElementById("events-list");
  eventsList.innerHTML = "";
  db.events.forEach(e => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${e.title}</td>
      <td>${e.location}</td>
      <td>${e.status}</td>
      <td class="actions">
        <button class="edit" onclick="editEvent('${e._id}')">Edit</button>
        <button class="delete" onclick="deleteEvent('${e._id}')">Delete</button>
      </td>
    `;
    eventsList.appendChild(tr);
  });

  // === USERS ===
  const usersList = document.getElementById("users-list");
  usersList.innerHTML = "";
  db.users.forEach(u => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td class="actions">
        <button class="edit" onclick="editUser('${u._id}')">Edit</button>
        <button class="delete" onclick="deleteUser('${u._id}')">Delete</button>
      </td>
    `;
    usersList.appendChild(tr);
  });

  // === FEEDBACK ===
  const feedbackList = document.getElementById("feedback-list");
  feedbackList.innerHTML = "";
  db.feedback.forEach(f => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${f.event_id}</td>
      <td>${f.user_id}</td>
      <td>${f.comment}</td>
      <td>⭐${f.rating}</td>
      <td class="actions">
        <button class="edit" onclick="editFeedback('${f._id}')">Edit</button>
        <button class="delete" onclick="deleteFeedback('${f._id}')">Delete</button>
      </td>
    `;
    feedbackList.appendChild(tr);
  });
}

// ---- EVENTS CRUD ----
document.getElementById("event-form").addEventListener("submit", e => {
  e.preventDefault();
  let db = getDB();
  const newEvent = {
    _id: `event${Date.now()}`,
    title: document.getElementById("event-title").value,
    location: document.getElementById("event-location").value,
    status: "scheduled"
  };
  db.events.push(newEvent);
  saveDB(db);
  e.target.reset();
  renderUI();
});

function editEvent(id) {
  let db = getDB();
  let ev = db.events.find(e => e._id === id);
  if (ev) {
    const newTitle = prompt("Edit Title:", ev.title);
    const newLocation = prompt("Edit Location:", ev.location);
    if (newTitle) ev.title = newTitle;
    if (newLocation) ev.location = newLocation;
    saveDB(db);
    renderUI();
  }
}

function deleteEvent(id) {
  let db = getDB();
  db.events = db.events.filter(e => e._id !== id);
  saveDB(db);
  renderUI();
}

// ---- USERS CRUD ----
document.getElementById("user-form").addEventListener("submit", e => {
  e.preventDefault();
  let db = getDB();
  const newUser = {
    _id: `user${Date.now()}`,
    name: document.getElementById("user-name").value,
    email: document.getElementById("user-email").value,
    registered_events: []
  };
  db.users.push(newUser);
  saveDB(db);
  e.target.reset();
  renderUI();
});

function editUser(id) {
  let db = getDB();
  let u = db.users.find(user => user._id === id);
  if (u) {
    const newName = prompt("Edit Name:", u.name);
    const newEmail = prompt("Edit Email:", u.email);
    if (newName) u.name = newName;
    if (newEmail) u.email = newEmail;
    saveDB(db);
    renderUI();
  }
}

function deleteUser(id) {
  let db = getDB();
  db.users = db.users.filter(u => u._id !== id);
  saveDB(db);
  renderUI();
}

// ---- FEEDBACK CRUD ----
document.getElementById("feedback-form").addEventListener("submit", e => {
  e.preventDefault();
  let db = getDB();
  const newFeedback = {
    _id: `feedback${Date.now()}`,
    event_id: document.getElementById("feedback-event").value,
    user_id: document.getElementById("feedback-user").value,
    rating: parseInt(document.getElementById("feedback-rating").value),
    comment: document.getElementById("feedback-comment").value,
    timestamp: new Date().toISOString()
  };
  db.feedback.push(newFeedback);
  saveDB(db);
  e.target.reset();
  renderUI();
});

function editFeedback(id) {
  let db = getDB();
  let fb = db.feedback.find(f => f._id === id);
  if (fb) {
    const newComment = prompt("Edit Comment:", fb.comment);
    const newRating = prompt("Edit Rating (1-5):", fb.rating);
    if (newComment) fb.comment = newComment;
    if (newRating) fb.rating = parseInt(newRating);
    saveDB(db);
    renderUI();
  }
}

function deleteFeedback(id) {
  let db = getDB();
  db.feedback = db.feedback.filter(f => f._id !== id);
  saveDB(db);
  renderUI();
}

// Initialize
loadDatabase();
