import { loadVehicles, displayFooter, hamburguerMenu } from "./utils.mjs"

//URLS
const vehiclesURL = "https://raw.githubusercontent.com/ElRodFe/wdd231/refs/heads/main/final-project/data/vehicles.json"

hamburguerMenu();
loadVehicles(vehiclesURL);
displayFooter();