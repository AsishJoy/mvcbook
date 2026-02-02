// ==========================
// index.js
// ==========================

async function Display() {
  try {
    const res = await fetch("http://localhost:3000/display");
    const users = await res.json();

    let str = "";
    users.forEach(user => {
      // ✅ Safe image handling: placeholder if no image
      const imageSrc = user.img ? `http://localhost:3000/my-uploads/${user.img.filename}` : 'https://via.placeholder.com/150';

      str += `
        <div class="card">
          <h3>${user.title}</h3>
          <h4>Author: ${user.author}</h4>
          <p>Price: ${user.price}</p>
          <img src="${imageSrc}" alt="Book Image">
          <button onclick="handleDelete('${user._id}')">Delete</button>
          <a href="edit.html?id=${user._id}&title=${encodeURIComponent(user.title)}&author=${encodeURIComponent(user.author)}&price=${user.price}&img=${user.img ? user.img.filename : ''}">
            <button>Edit</button>
          </a>
        </div>`;
    });

    const container = document.getElementById("newdata");
    if (container) container.innerHTML = str;

  } catch (err) {
    console.error("Error fetching books:", err);
  }
}

// Display on page load
Display();

// ==========================
// Search functionality
// ==========================
const search = document.getElementById("search");
if (search) {
  search.addEventListener("keyup", async () => {
    const value = search.value.toLowerCase();

    try {
      const res = await fetch("http://localhost:3000/display");
      const users = await res.json();

      const container = document.getElementById("newdata");
      if (!container) return;

      container.innerHTML = ""; // clear previous

      users
        .filter(u => u.title.toLowerCase().includes(value))
        .forEach(user => {
          const imageSrc = user.img ? `http://localhost:3000/my-uploads/${user.img.filename}` : 'https://via.placeholder.com/150';

          container.innerHTML += `
            <div class="card">
              <h3>${user.title}</h3>
              <h4>Author: ${user.author}</h4>
              <p>Price: ${user.price}</p>
              <img src="${imageSrc}" alt="Book Image">
              <button onclick="handleDelete('${user._id}')">Delete</button>
              <a href="edit.html?id=${user._id}&title=${encodeURIComponent(user.title)}&author=${encodeURIComponent(user.author)}&price=${user.price}&img=${user.img ? user.img.filename : ''}">
                <button>Edit</button>
              </a>
            </div>`;
        });

    } catch (err) {
      console.error("Error searching books:", err);
    }
  });
}

// ==========================
// Delete a book
// ==========================
async function handleDelete(id) {
  try {
    await fetch("http://localhost:3000/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });

    // Refresh display after delete
    Display();

  } catch (err) {
    console.error("Error deleting book:", err);
  }
}
