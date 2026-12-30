/*
  PUBLIC TRANSPORT ROUTE FINDER
  Transport Network Database

  Each line contains:
  id       - Unique route identifier
  mode     - Bus or Metro
  name     - Transport line name
  color    - Map display color
  stops    - Connected transport stops
  times    - Travel time between consecutive stops
*/

// =====================================
// 1. TRANSPORT NETWORK DATA
// =====================================

const LINES = [

    // METRO LINE 1
    {
        id: "M1",
        mode: "metro",
        name: "Metro Line 1",
        color: "#c0392b",

        stops: [
            "Durg Station",
            "Malviya Nagar",
            "Nehru Nagar",
            "Supela",
            "Power House",
            "Khursipar",
            "Kumhari",
            "Tatibandh",
            "Raipur Station"
        ],

        times: [3, 4, 3, 4, 3, 8, 7, 9]
    },

    // METRO LINE 2
    {
        id: "M2",
        mode: "metro",
        name: "Metro Line 2",
        color: "#1f6fb2",

        stops: [
            "Raipur Station",
            "Jaistambh Chowk",
            "Telibandha",
            "Mana",
            "Naya Raipur"
        ],

        times: [4, 5, 8, 9]
    },

    // BUS ROUTE 1
    {
        id: "B1",
        mode: "bus",
        name: "Bus 1",
        color: "#27863f",

        stops: [
            "Durg Station",
            "Padmanabhpur",
            "Risali",
            "Civic Centre",
            "Sector 6",
            "Power House"
        ],

        times: [7, 8, 9, 5, 8]
    },

    // BUS ROUTE 2
    {
        id: "B2",
        mode: "bus",
        name: "Bus 2",
        color: "#b9770e",

        stops: [
            "Nehru Nagar",
            "Civic Centre",
            "Sector 10",
            "Maroda",
            "Risali"
        ],

        times: [9, 7, 8, 6]
    },

    // BUS ROUTE 3
    {
        id: "B3",
        mode: "bus",
        name: "Bus 3",
        color: "#7d3c98",

        stops: [
            "Supela",
            "Smriti Nagar",
            "Junwani",
            "Kohka",
            "Kurud",
            "Khursipar"
        ],

        times: [7, 6, 5, 6, 12]
    },

    // BUS ROUTE 4
    {
        id: "B4",
        mode: "bus",
        name: "Bus 4",
        color: "#117a7a",

        stops: [
            "Power House",
            "Sector 1",
            "Sector 6",
            "Sector 10"
        ],

        times: [6, 7, 6]
    },

    // BUS ROUTE 5
    {
        id: "B5",
        mode: "bus",
        name: "Bus 5",
        color: "#555555",

        stops: [
            "Tatibandh",
            "Amanaka",
            "Jaistambh Chowk",
            "Telibandha"
        ],

        times: [9, 13, 12]
    }

];


// =====================================
// 2. STOP COORDINATES FOR NETWORK MAP
// =====================================

// These are schematic SVG coordinates,
// not real geographical coordinates.

const POS = {

    "Durg Station": [70, 310],
    "Malviya Nagar": [190, 245],
    "Nehru Nagar": [315, 245],
    "Supela": [430, 245],
    "Power House": [545, 310],
    "Khursipar": [665, 245],
    "Kumhari": [780, 245],
    "Tatibandh": [900, 245],
    "Raipur Station": [1030, 310],

    "Jaistambh Chowk": [1130, 390],
    "Telibandha": [1220, 490],
    "Mana": [1290, 590],
    "Naya Raipur": [1360, 690],

    "Padmanabhpur": [70, 500],
    "Risali": [265, 565],
    "Civic Centre": [430, 520],
    "Sector 6": [545, 485],
    "Sector 10": [690, 560],
    "Maroda": [820, 650],

    "Smriti Nagar": [430, 100],
    "Junwani": [560, 65],
    "Kohka": [690, 65],
    "Kurud": [820, 100],

    "Sector 1": [545, 410],
    "Amanaka": [1030, 520]
};
const NETWORK_INFO = {
    totalStops: 25,
    totalMetroLines: 2,
    totalBusRoutes: 5,
    totalLines: LINES.length
};