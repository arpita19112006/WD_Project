// --- DATA: 10 JOBS & 10 COMPANIES ---
const jobData = [
    { title: "Frontend Developer", company: "Google", loc: "Benglore", color: "#4285F4" },
    { title: "UI Designer", company: "Apple", loc: "Cupertino", color: "#000" },
    { title: "NodeJS Engineer", company: "Amazon", loc: "USA", color: "#FF9900" },
    { title: "Data Scientist", company: "Meta", loc: "New York", color: "#0668E1" },
    { title: "Cybersecurity", company: "Microsoft", loc: "Redmond", color: "#7FBA00" },
    { title: "Mobile Developer", company: "Spotify", loc: "Chennai", color: "#1DB954" },
    { title: "DevOps Engineer", company: "Netflix", loc: "Mumbai", color: "#E50914" },
    { title: "AI Specialist", company: "OpenAI", loc: "San Francisco", color: "#74aa9c" },
    { title: "Product Manager", company: "Adobe", loc: "Pune", color: "#FF0000" },
    { title: "Backend Dev", company: "Tesla", loc: "Texas", color: "#E31937" }
];

const companies = [
    { name: "Google", openings: 12, color: "#4285F4" },
    { name: "Apple", openings: 5, color: "#000" },
    { name: "Amazon", openings: 24, color: "#FF9900" },
    { name: "Meta", openings: 8, color: "#0668E1" },
    { name: "Microsoft", openings: 15, color: "#7FBA00" },
    { name: "Spotify", openings: 3, color: "#1DB954" },
    { name: "Netflix", openings: 6, color: "#E50914" },
    { name: "Adobe", openings: 9, color: "#FF0000" },
    { name: "Tesla", openings: 20, color: "#E31937" },
    { name: "OpenAI", openings: 4, color: "#74aa9c" }
];

// --- LOGIN FLOW ---
document.getElementById("mainLoginForm").onsubmit = (e) => {
    e.preventDefault();
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appContent").style.display = "block";
    renderJobs(jobData);
    renderCompanies();
};

// --- RENDERING ---
function renderJobs(data) {
    const grid = document.getElementById("jobGrid");
    grid.innerHTML = data.length ? data.map(job => `
        <div class="job-card">
            <div class="company-logo" style="background:${job.color}">${job.company[0]}</div>
            <h3>${job.title}</h3>
            <p>${job.company} • <b>${job.loc}</b></p>
            <button class="apply-btn" onclick="openApply('${job.title}', '${job.loc}')">Apply Now</button>
        </div>
    `).join('') : "<p>No jobs found.</p>";
}

function renderCompanies() {
    const grid = document.getElementById("companyGrid");
    grid.innerHTML = companies.map(c => `
        <div class="company-card">
            <div class="company-logo" style="background:${c.color}">${c.name[0]}</div>
            <h3>${c.name}</h3>
            <span class="openings-badge">${c.openings} Open Positions</span>
            <button class="apply-btn" onclick="viewCompanyDetails('${c.name}')">View All Positions</button>
        </div>
    `).join('');
}

// --- NEW: COMPANY DETAILS VIEW ---
function viewCompanyDetails(companyName) {
    showSection("companyDetailSection");
    const header = document.getElementById("companyDetailHeader");
    const comp = companies.find(c => c.name === companyName);
    
    header.innerHTML = `
        <div style="display:flex; align-items:center; gap:20px; margin-bottom:20px;">
            <div class="company-logo" style="background:${comp.color}; margin-bottom:0;">${comp.name[0]}</div>
            <h1>${comp.name}</h1>
        </div>
    `;

    // Filter jobs for this company
    const specificJobs = jobData.filter(j => j.company === companyName);
    const grid = document.getElementById("companySpecificGrid");
    
    grid.innerHTML = specificJobs.map(job => `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p><b>Location:</b> ${job.loc}</p>
            <button class="apply-btn" onclick="openApply('${job.title}', '${job.loc}')">Apply Now</button>
        </div>
    `).join('');
}

// --- SEARCH LOGIC ---
document.getElementById("searchTrigger").onclick = () => {
    const titleVal = document.getElementById("jobTitleInput").value.toLowerCase();
    const locVal = document.getElementById("locationInput").value.toLowerCase();
    
    const filtered = jobData.filter(j => 
        j.title.toLowerCase().includes(titleVal) && 
        j.loc.toLowerCase().includes(locVal)
    );
    
    renderJobs(filtered);
    document.getElementById("jobResultTitle").innerText = `Search Results (${filtered.length})`;
};

// --- NAVIGATION ---
const showSection = (id) => {
    ["jobsSection", "companiesSection", "uploadSection", "companyDetailSection"].forEach(s => 
        document.getElementById(s).style.display = (s === id ? "block" : "none")
    );
};

document.getElementById("findJobsLink").onclick = () => showSection("jobsSection");
document.getElementById("companiesLink").onclick = () => showSection("companiesSection");
document.getElementById("uploadLink").onclick = () => showSection("uploadSection");

// --- APPLY MODAL ---
function openApply(title, loc) {
    document.getElementById("targetJob").innerText = `Applying for: ${title}`;
    document.getElementById("formProfile").value = title;
    document.getElementById("formLocation").value = loc;
    document.getElementById("applyModal").style.display = "block";
}

function closeApply() {
    document.getElementById("applyModal").style.display = "none";
}

document.getElementById("finalApplyForm").onsubmit = (e) => {
    e.preventDefault();
    alert("Profile Submitted Successfully!");
    closeApply();
};

// --- RESUME UPLOAD ---
const fileInput = document.getElementById("fileInput");
document.getElementById("dropZone").onclick = () => fileInput.click();
fileInput.onchange = () => {
    const status = document.getElementById("uploadStatus");
    status.innerHTML = `<p style="color:green; margin-top:10px;">Uploading: ${fileInput.files[0].name}...</p>`;
    setTimeout(() => {
        status.innerHTML = `<p style="color:green; font-weight:bold;">✔ Resume Uploaded Successfully!</p>`;
    }, 2000);
};