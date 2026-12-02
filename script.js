const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const destinationCards = document.querySelectorAll(
    ".destination-card"
);

const noResult = document.getElementById("noResult");

function filterDestination() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let found = 0;

    destinationCards.forEach(function(card) {
        const name = card.dataset.name;
        const category = card.dataset.category;

        const matchName = name.includes(searchValue);

        const matchCategory =
            selectedCategory === "semua" ||
            category === selectedCategory;

        if (matchName && matchCategory) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    if (found === 0) {
        noResult.style.display = "block";
    } else {
        noResult.style.display = "none";
    }
}

searchInput.addEventListener("input", filterDestination);

categoryFilter.addEventListener("change", filterDestination);