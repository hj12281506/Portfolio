// Navigation active state
const initNavigation = () => {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 페이지 로드 시 active 상태 설정
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentHash = window.location.hash;
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // 페이지 경로로 active 설정
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
        // 해시로 active 설정 (index.html에서 앵커 링크)
        else if (currentHash && linkHref === currentHash) {
            link.classList.add('active');
        }
        // index.html이고 해시가 없으면 ABOUT이 active
        else if (currentPage === 'index.html' && !currentHash && linkHref === 'index.html') {
            link.classList.add('active');
        }
        else {
            link.classList.remove('active');
        }
    });
    
    // 클릭 이벤트 처리
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const linkHref = this.getAttribute('href');
            
            // 앵커 링크인 경우
            if (linkHref.startsWith('#')) {
                e.preventDefault();
                
                // 모든 링크에서 active 제거
                navLinks.forEach(l => l.classList.remove('active'));
                
                // 클릭한 링크에 active 추가
                this.classList.add('active');
                
                // 스크롤 이동
                const targetId = linkHref.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
            // index.html 링크인 경우
            else if (linkHref === 'index.html' || linkHref === 'index.html#') {
                // 모든 링크에서 active 제거
                navLinks.forEach(l => l.classList.remove('active'));
                
                // 클릭한 링크에 active 추가
                this.classList.add('active');
            }
        });
    });
    
    // 해시 변경 감지 (뒤로가기/앞으로가기)
    window.addEventListener('hashchange', () => {
        initNavigation();
    });
};

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
});

// Job Dropdown Toggle
const initJobDropdown = () => {
    const jobItems = document.querySelectorAll('.job-item');
    
    jobItems.forEach(item => {
        const header = item.querySelector('.job-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            jobItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
};

// Project Tab Filter
const initProjectTabs = () => {
    const tabs = document.querySelectorAll('.project-tab');
    const cards = document.querySelectorAll('.project-card');
    
    if (!tabs.length || !cards.length) return;
    
    // 초기 로드 시 첫 번째 탭만 표시
    const activeTab = document.querySelector('.project-tab.active');
    if (activeTab) {
        const initialCategory = activeTab.getAttribute('data-category');
        cards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (cardCategory !== initialCategory) {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });
    }
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Filter cards
            const category = tab.getAttribute('data-category');
            
            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
};

// Project Modal
const initProjectModal = () => {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    
    if (!modal) return;
    
    // Open modal on card click
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const img = card.querySelector('.project-thumbnail img');
            if (img) {
                const imageSrc = img.getAttribute('src');
                updateModalContent(projectId, imageSrc);
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
};

// Update modal content based on project
const updateModalContent = (projectId, imageSrc) => {
    const modalImage = document.getElementById('modal-image');
    
    if (modalImage && imageSrc) {
        modalImage.src = imageSrc;
        modalImage.alt = `Project ${projectId}`;
    }
};

// Smooth scroll
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
};

// ASCII Art Random Highlight Animation with Tailwind CSS
const initAsciiAnimation = () => {
    const asciiChars = document.querySelectorAll('#ascii-top .ascii-char, #ascii-bottom .ascii-char');
    
    if (!asciiChars.length) return;
    
    // 각 문자별로 랜덤 타이밍 설정
    asciiChars.forEach((char, index) => {
        // 랜덤 초기 딜레이 (0~500ms)
        const initialDelay = Math.random() * 500;
        
        // 랜덤 간격 (1500ms ~ 2500ms)
        const randomInterval = 1500 + Math.random() * 1000;
        
        let isHighlighted = false;
        
        setTimeout(() => {
            const toggleColor = () => {
                if (isHighlighted) {
                    char.classList.remove('text-teal-400');
                    char.classList.add('text-gray-500');
                } else {
                    char.classList.remove('text-gray-500');
                    char.classList.add('text-teal-400');
                }
                isHighlighted = !isHighlighted;
            };
            
            // 초기 실행
            toggleColor();
            
            // 주기적 실행
            setInterval(toggleColor, randomInterval);
        }, initialDelay);
    });
};

// Initialize all functions
document.addEventListener('DOMContentLoaded', function() {
    initJobDropdown();
    initProjectTabs();
    initProjectModal();
    initSmoothScroll();
    initAsciiAnimation();
});
