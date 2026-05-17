alert("JS is connected!");
const artifacts = [
  //  ANCIENT HISTORY ROOM 
  {
    id: 1,
    room: "Ancient",
    name: "Egyptian Gold Amulet",
    year: "1300 BC",
    origin: "Thebes, Egypt",
    description: "A protective funerary charm used to ensure safe passage to the afterlife.",
    image: "assets/ancient1.jpg" 
  },
  {
    id: 2,
    room: "Ancient",
    name: "Roman Iron Gladius",
    year: "120 AD",
    origin: "Rome",
    description: "The primary sword of Ancient Roman foot soldiers, known for its efficiency in close combat.",
    image: "assets/" 
  },
  {
    id: 3,
    room: "Ancient",
    name: "Sumerian Cuneiform Tablet",
    year: "3200 BC",
    origin: "Mesopotamia",
    description: "One of the earliest known systems of writing, used for temple records.",
    image: "assets/" 
  },

  // MODERN ART ROOM 
  {
    id: 4,
    room: "Art",
    name: "Geometric Abstraction",
    year: "1925",
    origin: "France",
    description: "A painting focusing on non-representational shapes and bold colors.",
    image: "assets/" 
  },
  {
    id: 5,
    room: "Art",
    name: "Surrealist Dreamscape",
    year: "1931",
    origin: "Spain",
    description: "A 20th-century masterpiece exploring the subconscious mind.",
    image: "assets/" 
  },
  {
    id: 6,
    room: "Art",
    name: "Cyber-Neon Installation",
    year: "2024",
    origin: "Digital Universe",
    description: "A modern digital art piece utilizing light and motion sensors.",
    image: "assets/" 
  },

  //SCIENCE & INNOVATION ROOM 
  {
    id: 7,
    room: "Science",
    name: "Steam Engine Model",
    year: "1780",
    origin: "United Kingdom",
    description: "The invention that powered the Industrial Revolution.",
    image: "assets/" 
  },
  {
    id: 8,
    room: "Science",
    name: "Apollo 11 Lunar Module",
    year: "1969",
    origin: "USA",
    description: "The spacecraft that landed the first humans on the moon.",
    image: "assets/" 
  },
  {
    id: 9,
    room: "Science",
    name: "Neural Processing Unit",
    year: "2026",
    origin: "Global",
    description: "A high-speed chip designed specifically for Artificial Intelligence.",
    image: "assets/" 
  },

  //CULTURAL HERITAGE ROOM 
  {
    id: 10,
    room: "Culture",
    name: "Silk Hanfu Robe",
    year: "Ancient Era",
    origin: "China",
    description: "Traditional clothing representing centuries of textile mastery.",
    image: "assets/" 
  },
  {
    id: 11,
    room: "Culture",
    name: "Gothic Cathedral Model",
    year: "1250",
    origin: "Europe",
    description: "A miniature showing the intricate stone-carving and stained glass of the era.",
    image: "assets/" 
  },
  {
    id: 12,
    room: "Culture",
    name: "Festival Mask",
    year: "Various",
    origin: "Global Heritage",
    description: "Artifacts used in traditional cultural celebrations and dances.",
    image: "assets/" 
  }
];
// 2. Loop here
artifacts.forEach(item => {
    const card = document.createElement('div'); 
    card.classList.add('artifact-card'); // This uses Amna's styling [cite: 181, 182]

    card.innerHTML = `
        <h3>${item.name}</h3>
        <p>${item.year}</p>
        <button>View Details</button>
    `;

    const container = document.getElementById('artifact-container'); //parent container ka name 'artifact-container' dena hai aur woh add karna zaruri hai
    if(container) {
        container.appendChild(card);
    }
});