import { saveVehicles } from "./storage.mjs";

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
        const vehicleData = data.brands[0];

        populateBrands(vehicleData);

    } catch (error) {
        console.error("Error loading vehicles:", error);
    }
}

//Populate Brands options in select element
function populateBrands(vehicleData) {
    const brandSelect = document.querySelector("#vehicleBrand");

    // Add the default option
    brandSelect.innerHTML = '<option value="">Select a Brand</option>';

    // Get all brand names
    const brands = Object.keys(vehicleData);

    brands.forEach(brand => {
        const option = document.createElement("option");

        option.value = brand;
        option.textContent = brand;

        brandSelect.appendChild(option);
    });

    brandSelect.addEventListener("change", () => {
        populateModels(brandSelect.value, vehicleData);
    });
}

//Populate Models options in select element when a Brand is chosen
function populateModels(selectedBrand, vehicleData) {
    const modelSelect = document.querySelector("#vehicleModel");

    // Clear previous models
    modelSelect.innerHTML = '<option value="">Select a Model</option>';

    // Reset the model dropdown if no brand is selected
    if (!selectedBrand) return;

    // Get models belonging to the selected brand
    const models = vehicleData[selectedBrand];

    models.forEach(vehicle => {
        const option = document.createElement("option");

        option.value = vehicle.model;
        option.textContent = vehicle.model;

        // Keep the image URL available for later
        option.dataset.img = vehicle.img;

        modelSelect.appendChild(option);
    });
}

//Submit form and add new vehicle to LocalStorage JSON
export function submitForm() {
    const submitButton = document.querySelector("#addVehicleButton");
}