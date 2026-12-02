//Hamburguer Menu functionality
export function hamburguerMenu() {
    const hamButton = document.querySelector("#ham-button");
    const navigation = document.querySelector(".nav");

    hamButton.addEventListener("click", () => {
        // Toggle navigation visibility
        navigation.classList.toggle("open");

        // Check whether navigation is open
        const isOpen = navigation.classList.contains("open");

        // Change hamburger icon
        hamButton.textContent = isOpen ? "X" : "☰";

        // Update accessibility attributes
        hamButton.setAttribute("aria-expanded", isOpen);
        hamButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}

//Display user vehicles
export function displayUserVehicles(userVehicles) {
    const vehiclesContainer = document.querySelector(".vehicleCard");
    const vehiclesNumb = document.querySelector("#vehiclesNumb");

    // Display the total number of vehicles
    vehiclesNumb.textContent = `${userVehicles.length} Vehicles`;

    // Generate a card for each vehicle
    userVehicles.forEach(vehicle => {
        const card = document.createElement("div");
        card.classList.add("vehicle");

        card.innerHTML = `
            <img src="${vehicle.img}" alt="${vehicle.brand} ${vehicle.model}" loading="lazy">
            <h3>${vehicle.brand} ${vehicle.model}</h3>
            <button class="viewHistoryButton" type="button">
                View Services
            </button>`;

        vehiclesContainer.appendChild(card);
    });
}

//Display year into Footer
export function displayFooter() {
    const currentYear = new Date().getFullYear();
    document.getElementById("currentYear").textContent = currentYear;
}

//Get Vehicles Data
export async function loadVehicles(vehiclesURL) {
    try {
        const response = await fetch(vehiclesURL);

        if (!response.ok) {
            throw new Error("Could not load vehicle data");
        }

        const data = await response.json();

        // Get the brands object from the JSON
        vehicleData = data.brands[0];

        populateBrands();

    } catch (error) {
        console.error("Error loading vehicles:", error);
    }
}