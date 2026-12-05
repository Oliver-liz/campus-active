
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

            let weatherDescription = "Unknown conditions";

            if (weatherCode === 0) {
                weatherDescription = "Clear sky";
            } else if (weatherCode === 1) {
                weatherDescription = "Mainly clear";
            } else if (weatherCode === 2) {
                weatherDescription = "Partly cloudy";
            } else if (weatherCode === 3) {
                weatherDescription = "Overcast";
            } else if (weatherCode === 45 || weatherCode === 48) {
                weatherDescription = "Foggy";
            } else if (weatherCode >= 51 && weatherCode <= 67) {
                weatherDescription = "Rain or drizzle";
            } else if (weatherCode >= 71 && weatherCode <= 77) {
                weatherDescription = "Snow";
            } else if (weatherCode >= 80 && weatherCode <= 82) {
                weatherDescription = "Rain showers";
            } else if (weatherCode >= 95) {
                weatherDescription = "Thunderstorm";
            }

            weatherInfo.textContent =
                "Current temperature: " + temperature + "°F | " + weatherDescription;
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

// Workout routine information
const workoutRoutines = {
    "Upper Body Workout": {
        description: "A beginner-friendly routine to strengthen your upper body.",
        exercises: [
            "Push-ups - 3 sets of 10 repetitions",
            "Dumbbell curls - 3 sets of 12 repetitions",
            "Shoulder presses - 3 sets of 10 repetitions",
            "Tricep extensions - 3 sets of 12 repetitions"
        ]
    },

    "Chest Training": {
        description: "An intermediate routine focused on building chest strength.",
        exercises: [
            "Bench press - 3 sets of 10 repetitions",
            "Incline dumbbell press - 3 sets of 12 repetitions",
            "Chest fly - 3 sets of 12 repetitions",
            "Push-ups - 2 sets of 15 repetitions"
        ]
    },

    "Leg Day": {
        description: "An intermediate workout focused on leg strength.",
        exercises: [
            "Squats - 3 sets of 12 repetitions",
            "Lunges - 3 sets of 10 repetitions",
            "Leg presses - 3 sets of 12 repetitions",
            "Calf raises - 3 sets of 15 repetitions"
        ]
    },

    "Outdoor Running": {
        description: "A beginner-friendly cardio routine to improve endurance.",
        exercises: [
            "Warm-up walk - 5 minutes",
            "Easy running - 10 minutes",
            "Walking recovery - 2 minutes",
            "Cool-down walk - 3 minutes"
        ]
    }
};

// Show workout details when a button is clicked
const workoutButtons = document.querySelectorAll(".details-btn");

workoutButtons.forEach(button => {
    button.addEventListener("click", function () {
        const workoutName = this.getAttribute("data-workout");
        const routine = workoutRoutines[workoutName];

        const detailsSection = document.getElementById("workout-details");
        const workoutTitle = document.getElementById("workout-title");
        const workoutDescription = document.getElementById("workout-description");
        const workoutExercises = document.getElementById("workout-exercises");

        if (routine && detailsSection) {
            workoutTitle.textContent = workoutName;
            workoutDescription.textContent = routine.description;

            // Clear previous exercises
            workoutExercises.innerHTML = "";

            // Display selected exercises
            routine.exercises.forEach(exercise => {
                const listItem = document.createElement("li");
                listItem.textContent = exercise;
                workoutExercises.appendChild(listItem);
            });

            detailsSection.hidden = false;
            detailsSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Shopping cart
let cart = [];

const cartButtons = document.querySelectorAll(".add-cart-btn");

cartButtons.forEach(button => {
    button.addEventListener("click", function () {
        const productName = this.getAttribute("data-product");
        const productPrice = Number(this.getAttribute("data-price"));

        // Add selected product to the cart
        cart.push({
            name: productName,
            price: productPrice
        });

        updateCart();
    });
});

// Update shopping cart information
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) {
        return;
    }

    let total = 0;
    let productList = "";

    cart.forEach(product => {
        productList += product.name + " - $" +
            product.price.toFixed(2) + "<br>";

        total += product.price;
    });

    cartItems.innerHTML = productList;
    cartTotal.textContent = "Total: $" + total.toFixed(2);
}

// Sports event information
const sportsEvents = {
    "College Basketball Game": {
        date: "December 2, 2026",
        time: "6:00 PM",
        location: "Campus Gym",
        description: "Watch the campus basketball teams compete in this sample game."
    },

    "Campus Soccer Match": {
        date: "December 5, 2026",
        time: "4:00 PM",
        location: "Soccer Field",
        description: "Enjoy a sample campus soccer match and support the players."
    },

    "Volleyball Tournament": {
        date: "December 8, 2026",
        time: "5:30 PM",
        location: "Sports Center",
        description: "Watch teams compete in this sample volleyball tournament."
    }
};

// Show event details when a button is clicked
const eventButtons = document.querySelectorAll(".event-btn");

eventButtons.forEach(button => {
    button.addEventListener("click", function () {
        const eventName = this.getAttribute("data-event");
        const event = sportsEvents[eventName];

        const detailsSection = document.getElementById("event-details");

        if (event && detailsSection) {
            document.getElementById("event-title").textContent = eventName;
            document.getElementById("event-date").textContent = "Date: " + event.date;
            document.getElementById("event-time").textContent = "Time: " + event.time;
            document.getElementById("event-location").textContent = "Location: " + event.location;
            document.getElementById("event-description").textContent = event.description;

            detailsSection.hidden = false;
            detailsSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});
