
// CAMPUS ACTIVE - JavaScript

// Get current weather information from the Open-Meteo API
const weatherInfo = document.getElementById("weather-info");

if (weatherInfo) {
    // These coordinates are for Lynchburg, Virginia
    const weatherURL = "https://api.open-meteo.com/v1/forecast?latitude=37.4138&longitude=-79.1422&current=temperature_2m,weather_code&temperature_unit=fahrenheit";

    fetch(weatherURL)
        .then(response => response.json())
        .then(data => {
            const temperature = data.current.temperature_2m;
            const weatherCode = data.current.weather_code;

            weatherInfo.textContent =
                "Current temperature: " + temperature + "°F | Weather code: " + weatherCode;
        })
        .catch(error => {
            weatherInfo.textContent = "Weather information is currently unavailable.";
            console.log("Weather API error:", error);
        });
}

// Filter workout and shop cards
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        const selectedCategory = this.getAttribute("data-filter");
        const group = this.getAttribute("data-filter-group");

        // Only filter cards that belong to the current page
        const cards = document.querySelectorAll(".searchable-card");

        cards.forEach(card => {
            if (selectedCategory === "all" ||
                card.getAttribute("data-category") === selectedCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });

        // Update the selected filter button
        document.querySelectorAll('[data-filter-group="' + group + '"]').forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Show a message when someone clicks a workout button
const workoutButtons = document.querySelectorAll(".details-btn");

workoutButtons.forEach(button => {
    button.addEventListener("click", function () {
        const workoutName = this.getAttribute("data-workout");

        alert("You selected: " + workoutName + ". Workout details coming soon!");
    });
});

// Add a product to the example shopping cart
const cartButtons = document.querySelectorAll(".add-cart-btn");

cartButtons.forEach(button => {
    button.addEventListener("click", function () {
        const productName = this.getAttribute("data-product");
        const cartMessage = document.getElementById("cart-message");

        cartMessage.textContent = productName + " added to your cart!";
    });
});

// Show information when someone selects a sports event
const eventButtons = document.querySelectorAll(".event-btn");

eventButtons.forEach(button => {
    button.addEventListener("click", function () {
        const eventName = this.getAttribute("data-event");
        const eventMessage = document.getElementById("event-message");

        eventMessage.textContent = "You selected: " + eventName;
    });
});
