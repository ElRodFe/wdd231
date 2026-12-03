const STORAGE_KEY = "autocare-vehicles";

//Get vehicles from Local Storage
export function getVehicles(userVehicles) {
    const storedVehicles = localStorage.getItem(STORAGE_KEY);

    if (storedVehicles) {
        return JSON.parse(storedVehicles);
    }

    //First visit: initialize Local Storage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userVehicles));

    return userVehicles;
}

//Save vehicles into Local Storage
export function saveVehicles(vehicles) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles));
}