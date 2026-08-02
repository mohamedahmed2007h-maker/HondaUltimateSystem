import { initInventory } from "./inventory.js";
import { initMaintenance } from "./maintenance.js";
import { initFirebaseService } from "./firebase-service.js";
import { initAuth } from "./auth.js";

const hondaApp = window.hondaApp = new HondaSystem();

initInventory(HondaSystem);
initMaintenance(HondaSystem);
initFirebaseService(HondaSystem);
initAuth(HondaSystem);