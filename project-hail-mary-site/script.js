document.addEventListener('DOMContentLoaded', () => {
    // Active navigation highlighting
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll('nav a');
    const menuLength = menuItem.length;
    for (let i = 0; i < menuLength; i++) {
        if (menuItem[i].href === currentLocation) {
            menuItem[i].className = "active";
        }
    }

    // Parallax scroll effect for main content
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
            header.style.opacity = 1 - (scrolled / 500);
        }
    });

    // Interactive particle effect on mouse move
    const createParticle = (x, y) => {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '3px';
        particle.style.height = '3px';
        particle.style.backgroundColor = Math.random() > 0.5 ? '#00f3ff' : '#ffd700';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;
        particle.style.animation = 'particle-float 2s ease-out forwards';
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2000);
    };

    // Add particle animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particle-float {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * -100 - 50}px) scale(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Create particles on main content hover
    let particleInterval;
    const main = document.querySelector('main');
    if (main) {
        main.addEventListener('mouseenter', (e) => {
            particleInterval = setInterval(() => {
                if (Math.random() > 0.7) {
                    const rect = main.getBoundingClientRect();
                    const x = rect.left + Math.random() * rect.width;
                    const y = rect.top + Math.random() * rect.height;
                    createParticle(x, y);
                }
            }, 200);
        });

        main.addEventListener('mouseleave', () => {
            clearInterval(particleInterval);
        });
    }

    // Typing effect for h2 headings
    const headings = document.querySelectorAll('h2');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                const text = entry.target.textContent;
                entry.target.textContent = '';
                let i = 0;
                
                const typeInterval = setInterval(() => {
                    if (i < text.length) {
                        entry.target.textContent += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(typeInterval);
                    }
                }, 50);
            }
        });
    }, observerOptions);

    headings.forEach(heading => {
        headingObserver.observe(heading);
    });

    // Add interactive sound effect simulation (visual only)
    menuItem.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.05)';
        });
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
        });
    });

    // Holographic effect on sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mousemove', (e) => {
            const rect = section.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            
            section.style.background = `
                radial-gradient(circle at ${x}% ${y}%, 
                rgba(0, 243, 255, 0.1), 
                rgba(0, 0, 0, 0.2))
            `;
        });

        section.addEventListener('mouseleave', () => {
            section.style.background = 'rgba(0, 0, 0, 0.2)';
        });
    });

    // Glitch effect on header title
    const headerTitle = document.querySelector('header h1');
    if (headerTitle) {
        setInterval(() => {
            if (Math.random() > 0.95) {
                headerTitle.classList.add('glitch');
                setTimeout(() => {
                    headerTitle.classList.remove('glitch');
                }, 300);
            }
        }, 3000);
    }

    // Add data readout effect to list items
    const listItems = document.querySelectorAll('ul li');
    listItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            item.style.animation = 'none';
            setTimeout(() => {
                item.style.animation = 'data-pulse 0.5s ease';
            }, 10);
        });
    });

    // Add data-pulse animation
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes data-pulse {
            0%, 100% {
                background: rgba(0, 243, 255, 0.05);
                box-shadow: 0 0 0 0 rgba(0, 243, 255, 0.4);
            }
            50% {
                background: rgba(0, 243, 255, 0.15);
                box-shadow: 0 0 20px 5px rgba(0, 243, 255, 0.2);
            }
        }
    `;
    document.head.appendChild(pulseStyle);

    // Console easter egg
    console.log('%c🚀 PROJECT HAIL MARY - SYSTEM INITIALIZED', 'color: #00f3ff; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px #00f3ff;');
    console.log('%cJazz hands!', 'color: #ffd700; font-size: 14px;');
});
