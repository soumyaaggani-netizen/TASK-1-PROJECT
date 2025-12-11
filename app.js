// Example book club data
const clubs = [
    {
        name: "Fantasy Explorers",
        genre: "fantasy",
        members: 150,
        desc: "Dive into magical kingdoms, epic quests & mythical creatures."
    },
    {
        name: "Science Mindset",
        genre: "science",
        members: 90,
        desc: "For curious minds who love physics, biology & innovation."
    },
    {
        name: "Romantic Readers",
        genre: "romance",
        members: 200,
        desc: "All about love stories, heartbreak & emotional journeys."
    },
    {
        name: "Modern Fiction Circle",
        genre: "fiction",
        members: 180,
        desc: "Discuss contemporary novels & bestsellers."
    }
];

// Render book clubs
function loadClubs(filter = "all", search = "") {
    const list = document.getElementById("clubList");
    list.innerHTML = "";

    clubs
        .filter(club => (filter === "all" ? true : club.genre === filter))
        .filter(club => club.name.toLowerCase().includes(search.toLowerCase()))
        .forEach(club => {
            const card = document.createElement("div");
            card.className = "club-card";

            card.innerHTML = `
                <h3>${club.name}</h3>
                <p><strong>Genre:</strong> ${club.genre}</p>
                <p><strong>Members:</strong> ${club.members}</p>
                <p>${club.desc}</p>
            `;
            list.appendChild(card);
        });
}

// Initial load
loadClubs();

// Search functionality
document.getElementById("searchInput").addEventListener("input", (e) => {
    loadClubs(document.getElementById("genreFilter").value, e.target.value);
});

// Filter functionality
document.getElementById("genreFilter").addEventListener("change", (e) => {
    loadClubs(e.target.value, document.getElementById("searchInput").value);
});

// Dark Mode Toggle
document.getElementById("modeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
