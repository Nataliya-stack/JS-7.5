const planets = [
  "Mercurio",
  "Venus",
  "Tierra",
  "Marte",
  "Júpiter",
  "Saturno",
  "Urano",
  "Neptuno",
  "Pluton"
];

for (const [index, planet] of planets.entries()) {
  console.log(`${index + 1}. ${planet}`);
}

//for (const planet of planets) {
  //console.log(planet);
//}

