import { userVehicles } from "../data/userdata.mjs"
import { hamburguerMenu, displayUserVehicles, displayFooter } from "./utils.mjs"

hamburguerMenu();
displayUserVehicles(userVehicles);
displayFooter();