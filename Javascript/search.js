document.getElementById("searchForm").addEventListener("submit", function (event) {
  event.preventDefault(); 

  const searchQuery = document.getElementById("search").value.toLowerCase();
  const selectedCategory = document.getElementById("categorySelect").value.toLowerCase();

  const params = new URLSearchParams();
  params.append("search", searchQuery);
  params.append("category", selectedCategory);

  window.location.href = "Result.html?" + params.toString();
});