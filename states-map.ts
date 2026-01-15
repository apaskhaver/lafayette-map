// Initialize the map centered on the US
const map = L.map("map").setView([37.8, -96], 3);

// Add OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

type Marker = {
  name: string;
  coordinates: [number, number];
  details?: string;
  asset?: string;
};

const markers: Marker[] = [
  {
    name: "New York, NY",
    coordinates: [40.7128, -74.006],
    details: "Lafayette lands in New York City to begin his Farewell Tour",
    asset: "./assets/new-york.jpg",
  },
  {
    name: "Bridgeport, CT",
    coordinates: [41.1864, -73.1956],
    details:
      "Lafayette travels north to meet with dignitaries from New England",
    asset: "./assets/bridgeport.jpg",
  },
  {
    name: "Cambridge, MA",
    coordinates: [42.373611, -71.110558],
    details: "Lafayette meets with Harvard students",
    asset: "./assets/cambridge.jpg",
  },
  { name: "Portsmouth, NH", coordinates: [43.0716, -70.7622] },
  {
    name: "Boston, MA",
    coordinates: [42.361145, -71.057083],
    details: "Lafayette meets John Quincy Adams",
    asset: "./assets/boston.jpg",
  },
  {
    name: "West Point, NY",
    coordinates: [41.395, -73.955],
    details: "Lafayette meets students at the West Point Military Academy",
    asset: "./assets/west-point.jpg",
  },
  {
    name: "Bergen, NJ",
    coordinates: [40.96, -74.07],
    details:
      "Lafayette receives a cane from the wood of an apple tree he and George Washington met under",
  },
  {
    name: "Philadelphia, PA",
    coordinates: [39.9526, -75.1652],
    details: "Lafayette participates in a parade",
  },
  { name: "Wilmington, DE", coordinates: [39.7458, -75.5467] },
  {
    name: "Washington, D.C.",
    coordinates: [38.8951, -77.0364],
    details:
      "Lafayette meets with President James Monroe, whom he served with during the Revolutionary War",
  },
  { name: "Richmond, VA", coordinates: [37.5407, -77.436] },
  { name: "Raleigh, NC", coordinates: [35.7796, -78.6382] },
  {
    name: "Charleston, SC",
    coordinates: [32.7766, -79.9309],
    details: "Lafayette visits a key site of the American Revolution",
  },
  { name: "Savannah, GA", coordinates: [32.0809, -81.0912] },
  { name: "Montgomery, AL", coordinates: [32.3668, -86.3] },
  {
    name: "New Orleans, LA",
    coordinates: [29.9511, -90.0715],
    details: "Lafayette visits the site of the Battle of New Orleans",
  },
  { name: "Natchez, MS", coordinates: [31.5602, -91.4032] },
  { name: "St. Louis, MO", coordinates: [38.627, -90.1994] },
  { name: "Lexington, KY", coordinates: [38.0406, -84.5037] },
  { name: "Cincinnati, OH", coordinates: [39.1031, -84.512] },
  {
    name: "Niagara Falls, NY",
    coordinates: [43.0799, -79.0747],
    details: "Lafayette views the beauty of the falls",
  },
  {
    name: "Portland, ME",
    coordinates: [44.3106, -69.7795],
    details: "Lafayette prepares to go south, then home to France",
  },
];

const nextButton = document.querySelector("button:nth-of-type(1)");
const prevButton = document.querySelector("button:nth-of-type(2)");

let lafayetteStopIndex = 0;
if (nextButton) {
  nextButton.addEventListener("click", () => {
    const currentStop = markers[lafayetteStopIndex];
    const previousStop = markers[lafayetteStopIndex - 1];
    if (currentStop) {
      L.marker(currentStop.coordinates, {
        title: `Lafayette Stop #${lafayetteStopIndex + 1}`,
      })
        .addTo(map)
        .bindPopup(
          "<h1>" +
            currentStop.name +
            "</h1><p>" +
            (currentStop.details ?? "") +
            "</p>" +
            (currentStop.asset
              ? "<img src='" +
                currentStop.asset +
                "' style='width:100px; height: 100px; object-fit:contain;'/>"
              : "")
        )
        .openPopup();

      if (previousStop) {
        L.polyline([previousStop.coordinates, currentStop.coordinates], {
          color: "red",
        }).addTo(map);
      }
      lafayetteStopIndex++;
    }
  });
}

if (prevButton) {
  prevButton.addEventListener("click", () => {
    lafayetteStopIndex--;

    const currentStop = markers[lafayetteStopIndex];
    const previousStop = markers[lafayetteStopIndex - 1];

    if (currentStop) {
      L.marker(currentStop.coordinates)
        .addTo(map)
        .bindPopup("<h1>" + currentStop.name + "</h1>")
        .openPopup();

      if (previousStop) {
        L.polyline([currentStop.coordinates, previousStop.coordinates], {
          color: "blue",
        }).addTo(map);
      }
    }
  });
}
