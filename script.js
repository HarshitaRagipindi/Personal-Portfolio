// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    themeToggle.textContent = body.classList.contains('light-theme') ? '☀️' : '🌙';
});

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            navMenu.classList.remove('active');
        }
    });
});

// Active Nav Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Skills Data
const skills = [
    { name: 'HTML', icon: '🎨', level: 90 },
    { name: 'CSS', icon: '💅', level: 85 },
    { name: 'JavaScript', icon: '⚡', level: 85 },
    { name: 'Python', icon: '🐍', level: 80 },
    { name: 'SQL', icon: '🗄️', level: 75 }
];

const skillsGrid = document.getElementById('skillsGrid');
skills.forEach(skill => {
    const skillCard = document.createElement('div');
    skillCard.className = 'skill-card';
    skillCard.innerHTML = `
        <div class="skill-icon">${skill.icon}</div>
        <div class="skill-name">${skill.name}</div>
        <div class="skill-level">
            <div class="skill-progress" style="width: 0%" data-level="${skill.level}"></div>
        </div>
    `;
    skillsGrid.appendChild(skillCard);
});

// Animate skill bars on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                bar.style.width = bar.dataset.level + '%';
            });
        }
    });
}, observerOptions);

observer.observe(skillsGrid);

// Projects Data
const projects = [
    {
        title: 'E-Commerce Platform',
        description: 'Full-stack online shopping platform with payment integration',
        image: 'https://via.placeholder.com/400x200/667eea/ffffff?text=E-Commerce',
        tags: ['React', 'Node.js', 'MongoDB'],
        github: '#',
        demo: '#'
    },
    {
        title: 'Task Management App',
        description: 'Collaborative task manager with real-time updates',
        image: 'https://via.placeholder.com/400x200/764ba2/ffffff?text=Task+Manager',
        tags: ['Vue.js', 'Firebase', 'Tailwind'],
        github: '#',
        demo: '#'
    },
    {
        title: 'Weather Dashboard',
        description: 'Real-time weather app with location-based forecasts',
        image: 'https://via.placeholder.com/400x200/f093fb/ffffff?text=Weather+App',
        tags: ['JavaScript', 'API', 'CSS'],
        github: '#',
        demo: '#'
    },
    {
        title: 'Social Media Clone',
        description: 'Instagram-like social platform with posts and stories',
        image: 'https://via.placeholder.com/400x200/4facfe/ffffff?text=Social+Media',
        tags: ['React', 'Express', 'PostgreSQL'],
        github: '#',
        demo: '#'
    }
];

const projectsGrid = document.getElementById('projectsGrid');
projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.innerHTML = `
        <img src="${project.image}" alt="${project.title}">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tags">
            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="project-links">
            <a href="${project.github}" class="project-link">GitHub →</a>
            <a href="${project.demo}" class="project-link">Live Demo →</a>
        </div>
    `;
    projectsGrid.appendChild(projectCard);
});

// Contact Form
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    alert(`Thank you ${name}! Harshita will get back to you soon.`);
    contactForm.reset();
});
