// Select all food cards
const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("searchInput");

// Search Function
searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    cards.forEach(card => {

        let title = card.querySelector("h2").textContent.toLowerCase();

        if (title.includes(value)) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }

    });

});

// Category Filter
function filterFood(category) {

    cards.forEach(card => {

        if (category === "all") {
            card.classList.remove("hidden");
        }

        else if (card.classList.contains(category)) {
            card.classList.remove("hidden");
        }

        else {
            card.classList.add("hidden");
        }

    });

}