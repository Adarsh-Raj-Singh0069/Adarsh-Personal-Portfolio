/**
 * Adarsh Raj — Personal Portfolio
 * Modern, accessible software engineering portfolio.
 */

// Portfolio Projects Dataset
const projects = [
  {
    index: "01",
    title: "Cyber Vault",
    subtitle: "Interactive Cybersecurity System",
    badge: "Web & Python",
    desc: "A browser-based interactive cybersecurity game challenging users through multi-layer security protocols, cryptography puzzles, and terminal simulation.",
    tech: ["HTML5", "CSS3", "JavaScript", "Python Logic"],
    image: "assets/cyber-vault.png",
    liveUrl: "https://adarsh-raj-singh0069.github.io/cyber-vault-prompt-a-game/",
    githubUrl: "https://github.com/Adarsh-Raj-Singh0069/cyber-vault-prompt-a-game"
  },
  {
    index: "02",
    title: "Rahat-X",
    subtitle: "Disaster Relief & Supply Chain",
    badge: "Smart India Hackathon",
    desc: "Emergency management logistics platform engineered to coordinate relief supply distributions, track essential resource inventories, and mobilize volunteers during natural disasters.",
    tech: ["AI/ML Models", "Data Modeling", "Web Routing", "SQL"],
    image: "assets/rahat-x.png",
    liveUrl: "#",
    githubUrl: "https://github.com/Adarsh-Raj-Singh0069"
  },
  {
    index: "03",
    title: "Music Space",
    subtitle: "Modern Audio Streaming UI",
    badge: "Web Application",
    desc: "A responsive audio streaming experience featuring dynamic playlist state management, intuitive track browsing, and custom audio player interfaces.",
    tech: ["JavaScript (ES6)", "Web Audio API", "Modern CSS", "UI/UX"],
    image: "assets/music-space.png",
    liveUrl: "https://karan-aujla-all-song.netlify.app/?fbclid=PAb21jcAUKE9FwZG9mAmV4dG4DYWVtAjExAHNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp5h0mT0IAgg6RHB7bsyi3UVTNjAdyy27hrnZ5KqpWMzG8zUFvIAV_HRjGGpR_aem_GYm42pyxp_HHooX6lUseBw",
    githubUrl: "https://github.com/Adarsh-Raj-Singh0069"
  },
  {
    index: "04",
    title: "Apex Roadlines",
    subtitle: "Infrastructure & Line-Marking Platform",
    badge: "Live Web Platform",
    desc: "A responsive commercial web application for an industrial road-striping and safety line-marking business, featuring service catalogs, project showcases, and a customer inquiry workflow.",
    tech: ["HTML5", "CSS3 / Custom Properties", "JavaScript", "Responsive UI", "UI/UX Architecture"],
    image: "assets/apex-roadlines.jpg",
    liveUrl: "https://adarsh-raj-singh0069.github.io/APEX-ROADLINES/",
    githubUrl: "https://github.com/Adarsh-Raj-Singh0069/APEX-ROADLINES"
  }
];

// Initialize DOM elements
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initThemeToggle();
  initCopyEmail();
  initMobileMenu();
});

// Render Projects dynamically
function renderProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  container.innerHTML = projects.map(project => {
    return `
      <article class="project-card">
        <div>
          <div class="project-meta-top">
            <span class="project-index">${project.index} // PROJECT</span>
            <span class="project-badge">${project.badge}</span>
          </div>

          <h3 class="project-title">${project.title}</h3>
          <div class="project-subtitle">${project.subtitle}</div>
          <p class="project-desc">${project.desc}</p>

          <div class="project-preview-box">
            <img src="${project.image}" alt="${project.title} Preview" loading="lazy" onerror="handleImageError(this, '${project.title}')">
          </div>

          <div class="project-tech-tags">
            ${project.tech.map(t => `<span>${t}</span>`).join("")}
          </div>
        </div>

        <div class="project-footer-links">
          ${project.liveUrl && project.liveUrl !== "#" ? `
            <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
              Live Demo
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
            </a>
          ` : `
            <span class="project-link-btn" style="opacity: 0.6; cursor: default;">
              In Development
            </span>
          `}
          
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
            Code Repository
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
          </a>
        </div>
      </article>
    `;
  }).join("");
}

// Fallback image handler for clean visual presentation
window.handleImageError = function(imgElement, title) {
  const parent = imgElement.parentElement;
  if (!parent) return;
  imgElement.style.display = "none";
  parent.innerHTML = `
    <div class="project-preview-placeholder">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
      <span>${title} Interface</span>
    </div>
  `;
};

// Theme Toggle (White to Black & vice versa)
function initThemeToggle() {
  const themeBtn = document.getElementById("theme-btn");
  const themeLabel = document.getElementById("theme-label");

  function updateThemeUI(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      // Local storage unavailable
    }

    if (themeLabel) {
      themeLabel.textContent = theme === "black" ? "White Theme" : "Black Theme";
    }

    if (themeBtn) {
      themeBtn.setAttribute("aria-label", theme === "black" ? "Switch to White Theme" : "Switch to Black Theme");
      themeBtn.setAttribute("title", theme === "black" ? "Switch to White Theme" : "Switch to Black Theme");
    }
  }

  // Read saved theme or default to white
  let activeTheme = "white";
  try {
    activeTheme = localStorage.getItem("theme") || "white";
  } catch (e) {
    activeTheme = "white";
  }
  updateThemeUI(activeTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "white";
      const next = current === "white" ? "black" : "white";
      updateThemeUI(next);
    });
  }
}

// Copy Email with visual feedback
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-btn-text");
  const email = "rajadarsh5362@gmail.com";

  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showFeedback();
        }).catch(() => {
          fallbackCopy();
        });
      } else {
        fallbackCopy();
      }
    });

    function showFeedback() {
      const original = copyText.textContent;
      copyText.textContent = "Copied to Clipboard!";
      copyBtn.classList.add("btn-primary");
      copyBtn.classList.remove("btn-secondary");

      setTimeout(() => {
        copyText.textContent = original;
        copyBtn.classList.remove("btn-primary");
        copyBtn.classList.add("btn-secondary");
      }, 2000);
    }

    function fallbackCopy() {
      const tempInput = document.createElement("input");
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand("copy");
        showFeedback();
      } catch (err) {
        window.location.href = `mailto:${email}`;
      }
      document.body.removeChild(tempInput);
    }
  }
}

// Mobile navigation menu
function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("open");
    });

    // Close when clicking any nav link
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
      });
    });
  }
}
