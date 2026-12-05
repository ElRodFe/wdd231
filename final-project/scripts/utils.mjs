import { saveVehicles, getVehicles } from "./storage.mjs";

//URLS
const vehiclesURL = "https://raw.githubusercontent.com/ElRodFe/wdd231/refs/heads/main/final-project/data/vehicles.json"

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
            <a class="viewHistoryButton" href="services.html?id=${vehicle.id}">
                View Services
            </a>`;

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
    const vehicleForm = document.querySelector("#vehicleForm")

    vehicleForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const brand = document.querySelector("#vehicleBrand").value;
        const modelSelect = document.querySelector("#vehicleModel");
        const model = modelSelect.value;

        // Retrieve the image URL from the selected model option
        const img = modelSelect.selectedOptions[0].dataset.img;

        console.log(brand, model, img);

        const newVehicle = {
            id: Date.now(),
            brand: brand,
            model: model,
            img: img,
            services: []
        };

        const vehicles = getVehicles(vehiclesURL);

        vehicles.push(newVehicle);

        saveVehicles(vehicles);

        window.location.href = "index.html";
    });
}

//Display selected vehicle services
export function displayServices() {
    // Retrieve vehicle ID from URL
    const params = new URLSearchParams(window.location.search);
    const vehicleId = Number(params.get("id"));

    // Get vehicles from Local Storage
    const vehicles = getVehicles();

    // Find selected vehicle
    const selectedVehicle = vehicles.find(vehicle => vehicle.id === vehicleId);

    const vehicleImg = document.querySelector("#vehicleImg");
    const vehicleName = document.querySelector("#vehicleName");

    vehicleImg.src = selectedVehicle.img;
    vehicleImg.alt = `${selectedVehicle.brand} ${selectedVehicle.model}`;
    vehicleName.textContent = `${selectedVehicle.brand} ${selectedVehicle.model}`;

    const servicesList = document.querySelector("#servicesList");
    servicesList.innerHTML = "<h2>Services Made:</h2>";

    if (selectedVehicle.services.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No services registered for this vehicle yet.";

        servicesList.appendChild(message);
        return;
    }

    selectedVehicle.services.forEach(service => {
        const serviceCard = document.createElement("div");
        serviceCard.classList.add("serviceCard");

        serviceCard.innerHTML = `
            <h3>${service.details}</h3>
            <p>Date: ${service.date}</p>
            <p>Cost: $${service.cost}</p>
        `;

        servicesList.appendChild(serviceCard);
    });
}

//Add a new service to the localStorage Data
export function addService() {
    const newServiceButton = document.querySelector("#newServiceButton");
    const newServiceDialog = document.querySelector("#newService");
    const closeDialogButton = document.querySelector("#closeDialog");

    // Open dialog
    newServiceButton.addEventListener("click", () => {
        newServiceDialog.showModal();
    });

    // Close dialog
    closeDialogButton.addEventListener("click", () => {
        newServiceDialog.close();
    });

    const serviceForm = document.querySelector("#serviceForm");

    serviceForm.addEventListener("submit", (event) => {
        event.preventDefault();

        // Retrieve vehicle ID from URL
        const params = new URLSearchParams(window.location.search);
        const vehicleId = Number(params.get("id"));
        const vehicles = getVehicles();
        const selectedVehicle = vehicles.find(vehicle => vehicle.id === vehicleId);

        const date = document.querySelector("#serviceDate").value;
        const cost = Number(document.querySelector("#serviceCost").value);
        const details = document.querySelector("#serviceDetails").value;

        const newService = {
            date: date,
            cost: cost,
            details: details
        };

        selectedVehicle.services.push(newService);

        saveVehicles(vehicles);

        displayServices(selectedVehicle);

        serviceForm.reset();
        newServiceDialog.close();
    });
}