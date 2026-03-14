document.addEventListener("DOMContentLoaded", function () {
  var searchForm = document.querySelector(".header-search-form");
  var searchInput = document.getElementById("headerSearchInput");
  var searchBtn = document.getElementById("headerSearchBtn");

  if (searchForm && searchInput && searchBtn) {
    searchInput.addEventListener("focus", function () {
      searchForm.classList.add("search-active");
    });

    searchInput.addEventListener("blur", function () {
      searchForm.classList.remove("search-active");
    });

    searchInput.addEventListener("input", function () {
      if (searchInput.value.trim().length > 0) {
        searchForm.classList.add("search-typed");
      } else {
        searchForm.classList.remove("search-typed");
      }
    });

    
    searchBtn.addEventListener("click", function () {
      searchForm.classList.add("search-active");
      setTimeout(function () {
        searchForm.classList.remove("search-active");
      }, 220);
    });
  }

  var sizeSelect = document.getElementById("productSize");
  var selectedSizeText = document.getElementById("selectedSizeText");

  if (sizeSelect && selectedSizeText) {
    sizeSelect.addEventListener("change", function () {
      selectedSizeText.textContent =
        "Selected: " + sizeSelect.options[sizeSelect.selectedIndex].text;
    });
  }
});
