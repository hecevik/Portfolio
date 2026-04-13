console.log("=== SYSTEM BOOT INITIATED ===");

const studentName = "Harun Eren Çevik";
const studentTitle = "Full Stack Developer";

const mySkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Problem Solving",
    "Python",
    "C++"
];

const hackerProfile = {
    alias: "CyberMaster",
    level: 22,
    isActive: true
};

console.log("Incoming connection from: " + hackerProfile.alias);
console.log(mySkills[1]);
console.log("=== SYSTEM BOOT COMPLETE ===");

document.addEventListener("DOMContentLoaded", () => {
    try {
        const heroName = document.getElementById("hero-name");
        const heroTitle = document.getElementById("hero-title");
        const skillsContainer = document.getElementById("skills-container");

        if (heroName) heroName.innerText = studentName;
        if (heroTitle) heroTitle.innerText = studentTitle;

        if (skillsContainer && Array.isArray(mySkills)) {
            mySkills.forEach(skill => {
                const span = document.createElement("span");
                span.className = "skill-tag";
                span.innerText = skill;
                skillsContainer.appendChild(span);
            });
        }
    } catch (error) {
        console.warn("System Initialization Incomplete:", error);
    }
    
});









async function loadGitHubRepos() {
    const username = "hecevik"; 

    const container = document.getElementById("projects-container");

    if (!container) return;

    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        const repos = await response.json();

        container.innerHTML = "";

        repos.forEach(repo => {
            const card = document.createElement("div");
            card.className = "project-card";

            card.innerHTML = `
                <span class="project-badge">GitHub</span>
                <h3>${repo.name}</h3>
                <p>${repo.description ? repo.description : "No description available"}</p>
                <a href="${repo.html_url}" target="_blank" class="project-link">View Project</a>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        container.innerHTML = "<p>Projects yüklenemedi.</p>";
    }
}

loadGitHubRepos();
