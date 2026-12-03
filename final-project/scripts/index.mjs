import { userVehicles } from "../data/userdata.mjs"
import { getVehicles } from "./storage.mjs";
import { hamburguerMenu, displayUserVehicles, displayFooter } from "./utils.mjs"

hamburguerMenu();
displayUserVehicles(getVehicles(userVehicles));
displayFooter();