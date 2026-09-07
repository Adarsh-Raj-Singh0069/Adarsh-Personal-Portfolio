const config = {
  name: "ADARSH RAJ",
  email: "rajadarsh5362@gmail.com",
  github: "https://github.com/Adarsh-Raj-Singh0069",
  linkedin: "https://www.linkedin.com/in/adarsh-raj-77376b421?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

const projects = [
  {
    no: "01",
    title: "CYBER VAULT",
    subtitle: "THE LAST FIREWALL",
    desc: "A futuristic cybersecurity puzzle game where players solve challenges, unlock systems and escape a digital vault.",
    tags: ["HTML", "CSS", "JavaScript", "Python"],
    image: "assets/cyber-vault.png",
    live: "#",
    github: "https://github.com/Adarsh-Raj-Singh0069"
  },

  {
    no: "02",
    title: "RAHAT-X",
    subtitle: "EMERGENCY RELIEF PLATFORM",
    desc: "An emergency relief and supply-chain platform designed to improve coordination between affected communities, volunteers, NGOs and supply networks during disasters.",
    tags: ["AI/ML", "Web", "Maps", "Data"],
    image: "assets/rahat-x.png",
    live: "#",
    github: "https://github.com/Adarsh-Raj-Singh0069"
  },

  {
    no: "03",
    title: "MUSIC SPACE",
    subtitle: "MODERN MUSIC EXPERIENCE",
    desc: "A responsive music experience featuring playlist browsing and a custom glass-style music player interface.",
    tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
    image: "assets/music-space.png",
    live: "https://karan-aujla-all-song.netlify.app/?fbclid=PAb21jcAUKE9FwZG9mAmV4dG4DYWVtAjExAHNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp5h0mT0IAgg6RHB7bsyi3UVTNjAdyy27hrnZ5KqpWMzG8zUFvIAV_HRjGGpR_aem_GYm42pyxp_HHooX6lUseBw",
    github: "https://github.com/Adarsh-Raj-Singh0069"
  },

  {
    no: "04",
    title: "NEXT BUILD",
    subtitle: "COMING SOON",
    desc: "Exploring new ideas in AI, web development and interactive digital experiences.",
    tags: ["AI", "Web", "Development"],
    image: "assets/next-project.png",
    live: "#",
    github: "https://github.com/Adarsh-Raj-Singh0069"
  }
];

document.title = `${config.name} | AI Developer Portfolio`;
document.querySelector(".logo").innerHTML = config.name.replace(" ","<span>_</span>");
document.querySelector("footer span").textContent = `© 2026 ${config.name}`;
document.getElementById("email-link").href =
  "https://mail.google.com/mail/?view=cm&fs=1&to=rajadarsh5362@gmail.com";
document.getElementById("github-link").href = config.github;
document.getElementById("linkedin-link").href = config.linkedin;

document.getElementById("project-grid").innerHTML = projects.map(p => `
  <article class="project">

    <div class="project-top">
      <span class="project-number">${p.no} / PROJECT</span>
    </div>

    <div class="project-preview">
      <img src="${p.image}" alt="${p.title}" 
           onerror="this.style.display='none'">
      <div class="preview-glow"></div>
    </div>

    <div class="project-bottom">

      <div>
        <h3>${p.title}</h3>
        <span class="project-subtitle">${p.subtitle}</span>
      </div>

      <p>${p.desc}</p>

      <div class="tags">
        ${p.tags.map(t => `<span>${t}</span>`).join("")}
      </div>

      <div class="project-links">
        <a href="${p.live}" target="_blank">
          LIVE DEMO <span>↗</span>
        </a>

        <a href="${p.github}" target="_blank">
          GITHUB <span>↗</span>
        </a>
      </div>

    </div>

  </article>
`).join("");

const cursor=document.querySelector(".cursor");
document.addEventListener("mousemove",e=>{
  cursor.style.left=e.clientX+"px"; cursor.style.top=e.clientY+"px";
});
document.querySelectorAll("a,button,.project,.skill-cloud span").forEach(el=>{
  el.addEventListener("mouseenter",()=>cursor.classList.add("big"));
  el.addEventListener("mouseleave",()=>cursor.classList.remove("big"));
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity=1;e.target.style.transform="translateY(0)";}});
},{threshold:.08});
document.querySelectorAll(".project,.stat,.timeline article,.skill-cloud span").forEach((el,i)=>{
  el.style.opacity=0; el.style.transform="translateY(25px)";
  el.style.transition=`opacity .7s ease ${i*35}ms, transform .7s ease ${i*35}ms`;
  observer.observe(el);
});

// MOBILE MENU
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});