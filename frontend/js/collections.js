const params = new URLSearchParams(window.location.search);

const categoryId = params.get("categoryId");
const groceryId = params.get("groceryId");

const foodContainer = document.getElementById("foodContainer");
const foodCategoryName = document.getElementById("food-name-head");

// Rating filter elements
const ratingFilterBtn = document.getElementById("ratingFilterBtn");
const ratingOverlay = document.getElementById("ratingOverlay");

const closeRatingFilter = document.getElementById("closeRatingFilter");
const applyRatingFilter = document.getElementById("applyRatingFilter");
const clearRatingFilter = document.getElementById("clearRatingFilter");

const ratingCheckboxes = document.querySelectorAll(
    'input[name="ratingFilter"]'
);

// Rating filter state
let selectedRating = null;
let appliedRating = null;

const foodSearch = document.getElementById("food-search");
const searchBtn = document.getElementById("searchBtn");

let searchText = "";

// Search while typing
foodSearch.addEventListener("input", () => {

    searchText = foodSearch.value.trim().toLowerCase();

    filterFoodItems();

});

// Search when clicking search icon
searchBtn.addEventListener("click", () => {

    searchText = foodSearch.value.trim().toLowerCase();

    filterFoodItems();

});

// Search when pressing Enter
foodSearch.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchText = foodSearch.value.trim().toLowerCase();

        filterFoodItems();

    }

});

// Loading function
function showLoading(container) {

    container.innerHTML = `
        <div class="loading-container">
            <div class="loader"></div>
            <p>Loading...</p>
        </div>
    `;
}


// Error function
function showError(container) {

    container.innerHTML = `
        <div class="loading-container">
            <p>Unable to load data.</p>
            <p>Please try again.</p>
        </div>
    `;
}


// Empty data function
function showEmptyData() {

    foodContainer.innerHTML = `
        <div class="loading-container">
            <p>No items available in this category.</p>
        </div>
    `;
}


// Open ratings popup
ratingFilterBtn.addEventListener("click", () => {

    selectedRating = appliedRating;

    ratingCheckboxes.forEach(checkbox => {
        checkbox.checked = checkbox.value === selectedRating;
    });

    ratingOverlay.classList.add("active");

});


// Close popup
function closeRatingPopup() {

    ratingOverlay.classList.remove("active");

    // Restore the previously applied selection
    selectedRating = appliedRating;

}


closeRatingFilter.addEventListener("click", closeRatingPopup);


// Close when clicking outside popup
ratingOverlay.addEventListener("click", event => {

    if (event.target === ratingOverlay) {
        closeRatingPopup();
    }

});


// Close using Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeRatingPopup();
    }

});


// Select only one rating option
ratingCheckboxes.forEach(checkbox => {

    checkbox.addEventListener("change", () => {

        ratingCheckboxes.forEach(otherCheckbox => {

            if (otherCheckbox !== checkbox) {
                otherCheckbox.checked = false;
            }

        });

        selectedRating = checkbox.checked
            ? checkbox.value
            : null;

        clearRatingFilter.classList.toggle(
            "active",
            selectedRating !== null
        );    

    });

});


// Apply rating filter
applyRatingFilter.addEventListener("click", () => {

    appliedRating = selectedRating;

    ratingFilterBtn.classList.toggle(
        "active",
        appliedRating !== null
    );

    filterFoodItems();

    closeRatingPopup();

});


// Clear rating filter
clearRatingFilter.addEventListener("click", () => {

    selectedRating = null;
    appliedRating = null;

    ratingCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    clearRatingFilter.classList.remove("active");

    ratingFilterBtn.classList.remove("active");

    filterFoodItems();

    closeRatingPopup();

});


// Search and rating filtering function
function filterFoodItems() {

    const foodCards = foodContainer.querySelectorAll(".food-card");

    let visibleCount = 0;

    foodCards.forEach(card => {

        const itemName = card.querySelector("h3").textContent.toLowerCase();

        const rating = Number(card.dataset.rating);

        const matchesSearch = itemName.includes(searchText);

        let matchesRating;

        if (appliedRating === null) {

            // Show all food items
            matchesRating = true;

        } else if (appliedRating === "any") {

            // Show items having a valid rating
            matchesRating = rating > 0 ;

        } else {

            // Show items matching selected minimum rating
            matchesRating =
                rating >= Number(appliedRating);

        }

        // Show or hide cards
        if (matchesSearch && matchesRating) {

            card.style.display = "";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Show message when no matching items are found
    let noResultsMessage = foodContainer.querySelector(".no-results-message");

    if (!noResultsMessage) {

        noResultsMessage = document.createElement("div");

        noResultsMessage.classList.add("no-results-message");

        noResultsMessage.innerHTML = `
            <p>No related items found.</p>
            <p>Please try another search.</p>
        `;

        foodContainer.appendChild(noResultsMessage);

    }

    noResultsMessage.style.display =
        visibleCount === 0 ? "block" : "none";

}

// Sort elements
const sortByBtn = document.getElementById("sortByBtn");
const sortOverlay = document.getElementById("sortOverlay");

const closeSort = document.getElementById("closeSort");
const applySort = document.getElementById("applySort");
const clearSort = document.getElementById("clearSort");

const sortRadios = document.querySelectorAll(
    'input[name="sortOption"]'
);

let selectedSort = null;
let appliedSort = null;


// Open sort popup
sortByBtn.addEventListener("click", () => {

    selectedSort = appliedSort;

    sortRadios.forEach(radio => {
        radio.checked = radio.value === selectedSort;
    });

    sortOverlay.classList.add("active");

});


// Close sort popup
function closeSortPopup() {

    sortOverlay.classList.remove("active");

    selectedSort = appliedSort;

}


// Close button
closeSort.addEventListener("click", closeSortPopup);


// Close when clicking outside
sortOverlay.addEventListener("click", event => {

    if (event.target === sortOverlay) {
        closeSortPopup();
    }

});


// Select sort option
sortRadios.forEach(radio => {

    radio.addEventListener("change", () => {

        selectedSort = radio.value;

        clearSort.classList.toggle(
            "active",
            selectedSort !== null
        );

    });
});


// Apply sorting
applySort.addEventListener("click", () => {

    appliedSort = selectedSort;

    sortByBtn.classList.toggle(
        "active",
        appliedSort !== null
    );

    clearSort.classList.toggle("active", appliedSort !== null);

    sortFoodItems();

    closeSortPopup();

});


// Clear sorting
clearSort.addEventListener("click", () => {

    selectedSort = null;
    appliedSort = null;

    sortRadios.forEach(radio => {
        radio.checked = false;
    });

    clearSort.classList.remove("active");

    sortByBtn.classList.remove("active");

    sortFoodItems();

    closeSortPopup();

});

// Sorting function
function sortFoodItems() {

    const cards = Array.from(
        foodContainer.querySelectorAll(".food-card")
    );

    // Default order: ID/insertion order as received from API
    if (appliedSort === null) {

        cards.sort((a, b) => {
            return Number(a.dataset.originalIndex) -
                   Number(b.dataset.originalIndex);
        });

    }

    // Highest rating first
    else if (appliedSort === "rating") {

        cards.sort((a, b) => {
            return Number(b.dataset.rating) -
                   Number(a.dataset.rating);
        });

    }

    // Lowest price first
    else if (appliedSort === "lowToHigh") {

        cards.sort((a, b) => {
            return Number(a.dataset.price) -
                   Number(b.dataset.price);
        });

    }

    // Highest price first
    else if (appliedSort === "highToLow") {

        cards.sort((a, b) => {
            return Number(b.dataset.price) -
                   Number(a.dataset.price);
        });

    }

    // Append cards in sorted order
    cards.forEach(card => {
        foodContainer.appendChild(card);
    });

}


// Create food cards
function displayFoodItems(foods) {

    foodContainer.innerHTML = "";

    if (!foods || foods.length === 0) {
        showEmptyData();
        return;
    }

    foods.forEach((food, index) => {

        const card = document.createElement("div");

        card.classList.add("food-card");

        // Store values for sorting
        card.dataset.rating = Number(food.rating) || 0;

        card.dataset.price = Number(food.price) || 0;

        card.dataset.originalIndex = index;

        // Store rating for filtering
        card.dataset.rating = Number(food.rating) || 0;

        card.innerHTML = `
            <img class="food-img"
                src="${food.imageUrl}"
                alt="${food.name}">

            <div class="food-details-container">

                <h3>${food.name}</h3>

                <p class="food-description">
                    ${food.description}
                </p>

                <div class="food-info">

                    <span class="food-rating">
                        ⭐ ${food.rating} Ratings
                    </span>

                    <span class="food-price">
                        ₹ ${food.price}
                    </span>

                </div>

                <div class="food-buttons-container">

                    <button class="food-order-btn">
                        Order now
                    </button>

                    <button class="food-cart-btn">
                        <i class="fa-solid fa-cart-plus fa-lg"></i>
                    </button>

                </div>

            </div>
        `;

        foodContainer.appendChild(card);

    });

    sortFoodItems();

    // Apply the selected filter after loading items
    filterFoodItems();

}


// FOOD CATEGORY API
if (categoryId) {

    console.log("Category Id:", categoryId);

    showLoading(foodContainer);

    fetch(`https://swiggy-clone-fg8k.onrender.com/food/category/${categoryId}`)

        .then(response => {

            if (!response.ok) {
                throw new Error("Server error: " + response.status);
            }

            return response.json();

        })

        .then(responseData => {

            console.log(responseData);

            const foods = responseData.data;

            if (!foods || foods.length === 0) {
                showEmptyData();
                return;
            }

            foodCategoryName.innerHTML = `
                <h1 id="category-name">
                    ${foods[0].category.name}
                </h1>

                <p id="category-description">
                    ${foods[0].category.description}
                </p>
            `;

            displayFoodItems(foods);

        })

        .catch(error => {

            console.error("Error loading foods:", error);

            showError(foodContainer);

        });

}


// GROCERY CATEGORY API
if (groceryId) {

    console.log("Grocery Id:", groceryId);

    // Hide Rating option in grocery sorting
    document.getElementById("ratingSortOption").style.display = "none";

    // Hide rating filter for grocery items
    ratingFilterBtn.style.display = "none";

    showLoading(foodContainer);

    fetch(`https://swiggy-clone-fg8k.onrender.com/grocery/category/${groceryId}`)

        .then(response => {

            if (!response.ok) {
                throw new Error("Server error: " + response.status);
            }

            return response.json();

        })

        .then(responseData => {

            console.log(responseData);

            const groceries = responseData.data;

            if (!groceries || groceries.length === 0) {
                showEmptyData();
                return;
            }

            foodCategoryName.innerHTML = `
                <h1 id="category-name">
                    ${groceries[0].grocery.name}
                </h1>

                <p id="category-description">
                    ${groceries[0].grocery.description}
                </p>
            `;

            foodContainer.innerHTML = "";

            groceries.forEach((grocery,index) => {

                const card = document.createElement("div");

                card.classList.add("food-card");

                card.dataset.price = Number(grocery.price) || 0;

                card.dataset.originalIndex = index;

                card.innerHTML = `
                    <img class="food-img"
                        src="${grocery.imageUrl}"
                        alt="${grocery.name}">

                    <div class="food-details-container">

                        <h3>${grocery.name}</h3>

                        <p class="food-description">
                            ${grocery.description}
                        </p>

                        <div class="food-info">

                            <span class="food-rating">
                                ${grocery.weight}
                            </span>

                            <span class="food-price">
                                ₹ ${grocery.price}
                            </span>

                        </div>

                        <div class="food-buttons-container">

                            <button class="food-order-btn">
                                Order now
                            </button>

                            <button class="food-cart-btn">
                                <i class="fa-solid fa-cart-plus fa-lg"></i>
                            </button>

                        </div>

                    </div>
                `;

                foodContainer.appendChild(card);

            });

        })

        .catch(error => {

            console.error("Error loading groceries:", error);

            showError(foodContainer);

        });

}