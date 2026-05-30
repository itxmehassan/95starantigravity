import { Vehicle, Chauffeur, Booking } from "../types";
import { FLEET_VEHICLES, CHAUFFEURS_LIST } from "../data";

export function getFleet(): Vehicle[] {
  try {
    const stored = localStorage.getItem("95star_fleet");
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Set initial defaults
      localStorage.setItem("95star_fleet", JSON.stringify(FLEET_VEHICLES));
      return FLEET_VEHICLES;
    }
  } catch (e) {
    console.error(e);
  }
  return FLEET_VEHICLES;
}

export function saveFleet(fleet: Vehicle[]) {
  try {
    localStorage.setItem("95star_fleet", JSON.stringify(fleet));
  } catch (e) {
    console.error(e);
  }
}

export function getChauffeurs(): Chauffeur[] {
  try {
    const stored = localStorage.getItem("95star_chauffeurs");
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Set initial defaults
      localStorage.setItem("95star_chauffeurs", JSON.stringify(CHAUFFEURS_LIST));
      return CHAUFFEURS_LIST;
    }
  } catch (e) {
    console.error(e);
  }
  return CHAUFFEURS_LIST;
}

export function saveChauffeurs(chauffeurs: Chauffeur[]) {
  try {
    localStorage.setItem("95star_chauffeurs", JSON.stringify(chauffeurs));
  } catch (e) {
    console.error(e);
  }
}

export function getBookings(): Booking[] {
  try {
    const stored = localStorage.getItem("95star_bookings");
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error(e);
  }
  return [];
}

export function saveBookings(bookings: Booking[]) {
  try {
    localStorage.setItem("95star_bookings", JSON.stringify(bookings));
  } catch (e) {
    console.error(e);
  }
}
