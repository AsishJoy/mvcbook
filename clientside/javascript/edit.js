document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);

  const id = params.get("id");
  const title = params.get("title");
  const author = params.get("author");
  const price = params.get("price");
  const img = params.get("img");

  const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const priceInput = document.getElementById("price");
  const imagePreview = document.getElementById("image");
  const fileInput = document.getElementById("img");
  const form = document.getElementById("editform");

  titleInput.value = title || "";
  authorInput.value = author || "";
  priceInput.value = price || "";

  if (img) {
    imagePreview.src = `http://localhost:3000/uploads/${img}`;
  }

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      imagePreview.src = URL.createObjectURL(file);
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", titleInput.value);
    formData.append("author", authorInput.value);
    formData.append("price", priceInput.value);

    if (fileInput.files[0]) {
      formData.append("img", fileInput.files[0]);
    }

    try {
      const res = await fetch(`http://localhost:3000/edit/${id}`, {
        method: "PUT",
        body: formData
      });

      if (res.ok) {
        window.location.href = "/";
      } else {
        alert("Update failed");
      }
    } catch (err) {
      alert("Server error");
    }
  });

});
