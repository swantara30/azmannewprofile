let siteData = null;
const contentArea = document.getElementById("contentArea");
document.getElementById("year").textContent = new Date().getFullYear();

const FALLBACK_IMG = "https://placehold.co/600x400?text=Image+Coming+Soon";

// Load data from content.json
async function init() {
  try {
    const response = await fetch("data/content.json");
    siteData = await response.json();
    renderSection("meet");
  } catch (err) {
    contentArea.innerHTML = `<div class="alert alert-danger">Could not load site content. Make sure <code>data/content.json</code> exists.</div>`;
    console.error(err);
  }
}

// Render selected section
function renderSection(section) {
  if (!siteData) return;

  if (section === "meet") {
    const p = siteData.profile;
    contentArea.innerHTML = `
      <div class="card border-0 shadow-sm p-4 p-md-5">
        <div class="row align-items-center g-4">
          <div class="col-md-4 text-center">
            <img src="${p.photo || FALLBACK_IMG}" onerror="this.src='${FALLBACK_IMG}'" alt="${p.name}" class="rounded-circle profile-img shadow-sm">
          </div>
          <div class="col-md-8">
            <span class="badge bg-warning text-dark mb-2">Makers@USM</span>
            <h1 class="fw-bold mb-1">${p.name}</h1>
            <h5 class="text-muted mb-3">${p.title}</h5>
            <p class="lead">${p.bio}</p>
            ${p.email ? `<p class="mb-0"><i class="bi bi-envelope me-2"></i><a href="mailto:${p.email}">${p.email}</a></p>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  if (section === "team") {
    const cards = (siteData.team || []).map(member => `
      <div class="col-sm-6 col-lg-4">
        <div class="card h-100 border-0 shadow-sm">
          <img src="${member.photo || FALLBACK_IMG}" onerror="this.src='${FALLBACK_IMG}'" class="card-img-top" alt="${member.name}">
          <div class="card-body">
            <h5 class="card-title fw-bold mb-1">${member.name}</h5>
            <p class="text-muted small mb-2">${member.role}</p>
            <p class="card-text small">${member.bio || ""}</p>
          </div>
        </div>
      </div>
    `).join("");

    contentArea.innerHTML = `
      <h2 class="fw-bold mb-4">My Team</h2>
      <div class="row g-4">${cards || "<p class='text-muted'>No team members added yet.</p>"}</div>
    `;
  }

  if (section === "projects") {
    const cards = (siteData.projects || []).map(proj => `
      <div class="col-md-6">
        <div class="card h-100 border-0 shadow-sm">
          <img src="${proj.image || FALLBACK_IMG}" onerror="this.src='${FALLBACK_IMG}'" class="card-img-top" alt="${proj.title}">
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <h5 class="card-title fw-bold mb-0">${proj.title}</h5>
              ${proj.year ? `<span class="badge bg-secondary">${proj.year}</span>` : ""}
            </div>
            <p class="card-text flex-grow-1">${proj.description}</p>
            ${proj.link ? `<a href="${proj.link}" target="_blank" class="btn btn-sm btn-outline-primary align-self-start">Learn More</a>` : ""}
          </div>
        </div>
      </div>
    `).join("");

    contentArea.innerHTML = `
      <h2 class="fw-bold mb-4">Projects</h2>
      <div class="row g-4">${cards || "<p class='text-muted'>No projects added yet.</p>"}</div>
    `;
  }

  if (section === "awards") {
    const items = (siteData.awards || []).map(award => `
      <div class="col-md-6">
        <div class="card h-100 border-0 shadow-sm">
          <div class="card-body d-flex gap-3 align-items-start">
            <div class="fs-2 text-warning"><i class="bi bi-trophy-fill"></i></div>
            <div>
              <h5 class="fw-bold mb-1">${award.title}</h5>
              <p class="text-muted small mb-2">${award.organization || ""} ${award.year ? `• ${award.year}` : ""}</p>
              <p class="mb-0 small">${award.description || ""}</p>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    contentArea.innerHTML = `
      <h2 class="fw-bold mb-4">Awards & Recognition</h2>
      <div class="row g-4">${items || "<p class='text-muted'>No awards added yet.</p>"}</div>
    `;
  }
}

// Handle sidebar button clicks (desktop + mobile)
document.querySelectorAll(".sidebar-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const section = btn.getAttribute("data-section");
    document.querySelectorAll(".sidebar-btn").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-section") === section);
    });
    renderSection(section);
  });
});

init();
