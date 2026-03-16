const courses = [
    //  PRIMER AÑO (Ciclo 1)
    { id: '1500001', code: 'ANH100', name: 'Anatomía Humana', reqs: [], cycle: 1 },
    { id: '1500002', code: 'BIO100', name: 'Bioquímica', reqs: [], cycle: 1 },
    { id: '1500003', code: 'EMG100', name: 'Embriología y Genética', reqs: [], cycle: 1 },
    { id: '1500004', code: 'HIS100', name: 'Histología', reqs: [], cycle: 1 },
    { id: '1500038', code: 'ESI100', name: 'Estomatología Social e Investigación I', reqs: [], cycle: 1 },
    { id: '1500050', code: 'QUE100', name: 'Quechua', reqs: [], cycle: 1 },

    // SEGUNDO AÑO (Ciclo 2)
    { id: '1500006', code: 'AND200', name: 'Anatomía Dentaria', reqs: [], cycle: 2 },
    { id: '1500009', code: 'FIG200', name: 'Fisiología General', reqs: ['1500001'], cycle: 2 },
    { id: '1500014', code: 'PAG200', name: 'Patología General', reqs: ['1500004'], cycle: 2 },
    { id: '1500018', code: 'SEG200', name: 'Semiología General', reqs: [], cycle: 2 },
    { id: '1500039', code: 'MII200', name: 'Microbiología e Inmunología', reqs: ['1500002'], cycle: 2 },
    { id: '1500040', code: 'MOT200', name: 'Materiales Odontológicos', reqs: [], cycle: 2 },
    { id: '1500041', code: 'ESI200', name: 'Estomatología Social e Investigación II', reqs: ['1500038'], cycle: 2 },
    { id: '1500048', code: 'PSA200', name: 'Psicología Aplicada a la Estomatología', reqs: [], cycle: 2 },

    // TERCER AÑO (Ciclo 3)
    { id: '1500042', code: 'CIB300', name: 'Cirugía Bucal I', reqs: [], cycle: 3 },
    { id: '1500043', code: 'FTE300', name: 'Farmacología Terapéutica', reqs: ['1500039'], cycle: 3 },
    { id: '1500044', code: 'ODE300', name: 'Operatoria Dental y Endodoncia I', reqs: ['1500040'], cycle: 3 },
    { id: '1500045', code: 'PAE300', name: 'Patología Estomatológica', reqs: ['1500014'], cycle: 3 },
    { id: '1500046', code: 'PER300', name: 'Periodoncia I', reqs: [], cycle: 3 },
    { id: '1500047', code: 'PSF300', name: 'Prostodoncia Fija I', reqs: ['1500006'], cycle: 3 },
    { id: '1500049', code: 'PSR300', name: 'Prostodoncia Removible I', reqs: [], cycle: 3 },
    { id: '1500051', code: 'RAD300', name: 'Radiología I', reqs: [], cycle: 3 },
    { id: '1500052', code: 'SEE300', name: 'Semiología Estomatológica', reqs: ['1500018'], cycle: 3 },
    { id: '1500086', code: 'OCL300', name: 'Oclusión', reqs: [], cycle: 3 },
    { id: '1500087', code: 'FIP300', name: 'Fisiopatología', reqs: ['1500009'], cycle: 3 },

    // CUARTO AÑO (Ciclo 4)
    { id: '1500053', code: 'CIB400', name: 'Cirugía Bucal II', reqs: ['1500042'], cycle: 4 },
    { id: '1500054', code: 'ODO400', name: 'Odontopediatría I', reqs: [], cycle: 4 },
    { id: '1500055', code: 'ODE400', name: 'Operatoria Dental y Endodoncia II', reqs: ['1500044'], cycle: 4 },
    { id: '1500056', code: 'ORT400', name: 'Ortodoncia I', reqs: [], cycle: 4 },
    { id: '1500057', code: 'PER400', name: 'Periodoncia II', reqs: [], cycle: 4 },
    { id: '1500058', code: 'PSF400', name: 'Prostodoncia Fija II', reqs: ['1500047'], cycle: 4 },
    { id: '1500059', code: 'PSR400', name: 'Prostodoncia Removible II', reqs: ['1500049'], cycle: 4 },
    { id: '1500073', code: 'RAD400', name: 'Radiología II', reqs: ['1500051'], cycle: 4 },

    // QUINTO AÑO (Ciclo 5)
    { id: '1500075', code: 'ODO500', name: 'Odontopediatría II', reqs: ['1500054'], cycle: 5 },
    { id: '1500076', code: 'ORT500', name: 'Ortodoncia II', reqs: ['1500056'], cycle: 5 },
    { id: '1500077', code: 'CIB500', name: 'Cirugía Bucal III', reqs: ['1500053'], cycle: 5 },
    { id: '1500079', code: 'OLD500', name: 'Odontología Legal Forense y Deontología', reqs: [], cycle: 5 },
    { id: '1500080', code: 'ODE500', name: 'Operatoria Dental y Endodoncia III', reqs: ['1500055'], cycle: 5 },
    { id: '1500081', code: 'PER500', name: 'Periodoncia III', reqs: ['1500057'], cycle: 5 },
    { id: '1500082', code: 'PSF500', name: 'Prostodoncia Fija III', reqs: ['1500058'], cycle: 5 },
    { id: '1500083', code: 'PSR500', name: 'Prostodoncia Removible III', reqs: ['1500059'], cycle: 5 },
    { id: '1500084', code: 'INR500', name: 'Internado Rotatorio', reqs: [], cycle: 5 },
    { id: '1500088', code: 'ESI500', name: 'Estomatología Social e Investigación III', reqs: [], cycle: 5 },
];

// ─── State ───
const STORAGE_KEY = 'odontologia_umss_progress';
let approvedCourses = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let newlyUnlockedIds = new Set();
let justApprovedId = null;
let highlightTimeout = null;

// ─── Helpers ───
function getDependents(courseId) {
    return courses.filter(c => c.reqs.includes(courseId));
}

function getAllDependentsDeep(courseId) {
    const result = new Set();
    const queue = [courseId];
    while (queue.length) {
        const id = queue.shift();
        getDependents(id).forEach(d => {
            if (!result.has(d.id)) {
                result.add(d.id);
                queue.push(d.id);
            }
        });
    }
    return result;
}

function getAllPrereqsDeep(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return new Set();
    const result = new Set();
    const queue = [...course.reqs];
    while (queue.length) {
        const id = queue.shift();
        if (!result.has(id)) {
            result.add(id);
            const parent = courses.find(c => c.id === id);
            if (parent) queue.push(...parent.reqs);
        }
    }
    return result;
}

// ─── Render ───
function renderMalla() {
    const grid = document.getElementById('mallaGrid');
    grid.innerHTML = '';

    const totalCycles = 5;

    for (let i = 1; i <= totalCycles; i++) {
        const column = document.createElement('div');
        column.className = 'cycle-column';
        column.setAttribute('data-cycle', i);

        const cycleCourses = courses.filter(c => c.cycle === i);
        const cycleApproved = cycleCourses.filter(c => approvedCourses.includes(c.id)).length;

        const header = document.createElement('div');
        header.className = 'cycle-header';
        header.innerHTML = `AÑO ${i} <span class="cycle-count">${cycleApproved}/${cycleCourses.length}</span>`;
        column.appendChild(header);

        cycleCourses.forEach(course => {
            const isApproved = approvedCourses.includes(course.id);
            const missingReqs = course.reqs.filter(reqId => !approvedCourses.includes(reqId));
            const isLocked = missingReqs.length > 0;

            const card = document.createElement('div');
            card.className = `course-card ${isApproved ? 'approved' : ''} ${isLocked ? 'locked' : ''}`;
            card.setAttribute('data-id', course.id);

            // Animate just-approved
            if (course.id === justApprovedId && isApproved) {
                card.classList.add('just-approved');
                card.addEventListener('animationend', () => card.classList.remove('just-approved'), { once: true });
            }

            // Animate newly unlocked
            if (newlyUnlockedIds.has(course.id) && !isLocked && !isApproved) {
                card.classList.add('just-unlocked');
                card.addEventListener('animationend', () => card.classList.remove('just-unlocked'), { once: true });
            }

            const missingNames = missingReqs.map(id => {
                const match = courses.find(c => c.id === id);
                return match ? match.name : id;
            });

            card.innerHTML = `
                <span class="course-code">${course.code}</span>
                <span class="course-name">${course.name}</span>
                ${isLocked ? `<div class="tooltip">Prerequisito pendiente:<br>${missingNames.join(', ')}</div>` : ''}
                ${!isLocked && !isApproved ? `<button class="card-info-btn" data-info="${course.id}" title="Ver detalles">ℹ</button>` : ''}
            `;

            // Click to toggle (with ripple)
            if (!isLocked) {
                card.addEventListener('click', (e) => {
                    if (e.target.classList.contains('card-info-btn')) return;
                    createRipple(e, card);
                    toggleCourse(course.id);
                });
            }

            // Hover to highlight chain
            card.addEventListener('mouseenter', () => highlightChain(course.id));
            card.addEventListener('mouseleave', clearHighlights);

            // Info button click
            if (!isLocked && !isApproved) {
                const infoBtn = card.querySelector('.card-info-btn');
                if (infoBtn) {
                    infoBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        openDetailPanel(course.id);
                    });
                }
            }

            column.appendChild(card);
        });

        grid.appendChild(column);
    }
}

// ─── Ripple Effect ───
function createRipple(event, element) {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
    element.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
}

// ─── Highlight Prerequisite Chain ───
function highlightChain(courseId) {
    clearTimeout(highlightTimeout);
    const prereqs = getAllPrereqsDeep(courseId);
    const dependents = getAllDependentsDeep(courseId);
    const allCards = document.querySelectorAll('.course-card');

    allCards.forEach(card => {
        const id = card.getAttribute('data-id');
        if (id === courseId) return;

        if (prereqs.has(id)) {
            card.classList.add('highlight-prereq');
        } else if (dependents.has(id)) {
            card.classList.add('highlight-dependent');
        } else {
            card.classList.add('dimmed');
        }
    });
}

function clearHighlights() {
    highlightTimeout = setTimeout(() => {
        document.querySelectorAll('.course-card').forEach(card => {
            card.classList.remove('highlight-prereq', 'highlight-dependent', 'dimmed');
        });
    }, 100);
}

// ─── Toggle Course ───
function toggleCourse(id) {
    const wasLockedBefore = new Set(
        courses.filter(c => c.reqs.some(r => !approvedCourses.includes(r))).map(c => c.id)
    );

    const isRemoving = approvedCourses.includes(id);
    if (isRemoving) {
        justApprovedId = null;
        approvedCourses = approvedCourses.filter(c => c !== id);
    } else {
        justApprovedId = id;
        approvedCourses.push(id);
    }

    saveAndRefresh(wasLockedBefore);

    // Toast feedback
    const course = courses.find(c => c.id === id);
    if (!isRemoving) {
        showToast(`✅ ${course.name} aprobada`);
        checkMilestones();
    } else {
        showToast(`↩ ${course.name} desmarcada`);
    }
}

function saveAndRefresh(wasLockedBefore = null) {
    let changed = true;
    while (changed) {
        const before = approvedCourses.length;
        approvedCourses = approvedCourses.filter(cid => {
            const c = courses.find(item => item.id === cid);
            return c.reqs.every(r => approvedCourses.includes(r));
        });
        changed = approvedCourses.length !== before;
    }

    newlyUnlockedIds.clear();
    if (wasLockedBefore) {
        courses.forEach(c => {
            const isNowLocked = c.reqs.some(r => !approvedCourses.includes(r));
            if (wasLockedBefore.has(c.id) && !isNowLocked && !approvedCourses.includes(c.id)) {
                newlyUnlockedIds.add(c.id);
            }
        });
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(approvedCourses));
    renderMalla();
    updateStats();
    applyCurrentSearch();
}

// ─── Stats ───
function updateStats() {
    const total = courses.length;
    const approved = approvedCourses.length;
    const pct = Math.round((approved / total) * 100);

    document.getElementById('progressText').innerText = `${approved}/${total}`;
    document.getElementById('progressPercent').innerText = `${pct}%`;

    // SVG ring
    const ring = document.getElementById('progressRing');
    const circumference = 2 * Math.PI * 20; // r=20
    ring.style.strokeDashoffset = circumference - (pct / 100) * circumference;

    // Per-year stats
    const yearsContainer = document.getElementById('statsYears');
    yearsContainer.innerHTML = '';
    for (let y = 1; y <= 5; y++) {
        const yearCourses = courses.filter(c => c.cycle === y);
        const yearApproved = yearCourses.filter(c => approvedCourses.includes(c.id)).length;
        const yearPct = Math.round((yearApproved / yearCourses.length) * 100);

        const dot = document.createElement('div');
        dot.className = 'year-dot';
        dot.innerHTML = `
            <span class="year-dot-label">A${y}</span>
            <div class="year-dot-bar"><div class="year-dot-fill" style="width: ${yearPct}%"></div></div>
        `;
        yearsContainer.appendChild(dot);
    }
}

// ─── Toast Notifications ───
function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

// ─── Milestones & Confetti ───
const milestones = [25, 50, 75, 100];
let reachedMilestones = new Set();

function checkMilestones() {
    const pct = Math.round((approvedCourses.length / courses.length) * 100);
    milestones.forEach(m => {
        if (pct >= m && !reachedMilestones.has(m)) {
            reachedMilestones.add(m);
            if (m === 100) {
                showToast('🎓 ¡Felicidades! ¡Completaste toda la malla!');
            } else {
                showToast(`🎉 ¡${m}% completado!`);
            }
            launchConfetti();
        }
    });
}

function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#81c995', '#4caf6a', '#b9e4c9', '#e8dff5', '#fce4d6', '#dbeef9', '#2e7d52', '#f5e0e7'];

    for (let i = 0; i < 120; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 3,
            d: Math.random() * 120,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 5,
            tiltSpeed: Math.random() * 0.1 + 0.04,
            speed: Math.random() * 3 + 2,
            wobble: Math.random() * 10,
        });
    }

    let frame = 0;
    const maxFrames = 180;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.tilt * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
            ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
            ctx.restore();

            p.y += p.speed;
            p.x += Math.sin(p.wobble + frame * 0.02) * 0.8;
            p.tilt += p.tiltSpeed;
        });

        frame++;
        if (frame < maxFrames) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();
}

// ─── Search ───
function setupSearch() {
    const input = document.getElementById('searchInput');
    const clearBtn = document.getElementById('searchClear');

    input.addEventListener('input', () => {
        clearBtn.style.display = input.value ? 'block' : 'none';
        applyCurrentSearch();
    });

    clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.style.display = 'none';
        applyCurrentSearch();
    });

    // Keyboard shortcut: Ctrl+K to focus search
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            input.focus();
        }
        if (e.key === 'Escape') {
            input.value = '';
            clearBtn.style.display = 'none';
            input.blur();
            applyCurrentSearch();
        }
    });
}

function applyCurrentSearch() {
    const input = document.getElementById('searchInput');
    const query = input.value.trim().toLowerCase();
    const allCards = document.querySelectorAll('.course-card');

    if (!query) {
        allCards.forEach(card => {
            card.classList.remove('search-match', 'search-no-match');
        });
        return;
    }

    allCards.forEach(card => {
        const id = card.getAttribute('data-id');
        const course = courses.find(c => c.id === id);
        const matches = course.name.toLowerCase().includes(query) || course.code.toLowerCase().includes(query);
        card.classList.toggle('search-match', matches);
        card.classList.toggle('search-no-match', !matches);
    });
}

// ─── Detail Panel ───
function openDetailPanel(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const panel = document.getElementById('detailPanel');
    const backdrop = document.getElementById('detailBackdrop');
    const content = document.getElementById('detailContent');

    const isApproved = approvedCourses.includes(course.id);
    const isLocked = course.reqs.some(r => !approvedCourses.includes(r));

    let statusClass = 'status-available';
    let statusText = '📘 Disponible';
    if (isApproved) { statusClass = 'status-approved'; statusText = '✅ Aprobada'; }
    if (isLocked) { statusClass = 'status-locked'; statusText = '🔒 Bloqueada'; }

    // Prerequisites
    const prereqHtml = course.reqs.length > 0 ? course.reqs.map(rid => {
        const r = courses.find(c => c.id === rid);
        const isApp = approvedCourses.includes(rid);
        return `<span class="detail-badge ${isApp ? 'badge-approved' : 'badge-pending'}">${r ? r.name : rid} ${isApp ? '✓' : '⏳'}</span>`;
    }).join('') : '<span style="color:var(--text-muted); font-size:0.8rem;">Ninguno</span>';

    // Dependents
    const deps = getDependents(courseId);
    const depHtml = deps.length > 0 ? deps.map(d => {
        const isApp = approvedCourses.includes(d.id);
        const isLk = d.reqs.some(r => !approvedCourses.includes(r));
        let cls = 'badge-locked';
        if (isApp) cls = 'badge-approved';
        else if (!isLk) cls = 'badge-pending';
        return `<span class="detail-badge ${cls}">${d.name}</span>`;
    }).join('') : '<span style="color:var(--text-muted); font-size:0.8rem;">Ninguno</span>';

    content.innerHTML = `
        <h2>${course.name}</h2>
        <span class="detail-code">${course.code} · Año ${course.cycle}</span>
        <div class="detail-status ${statusClass}">${statusText}</div>

        <div class="detail-section">
            <div class="detail-section-title">Prerequisitos</div>
            ${prereqHtml}
        </div>

        <div class="detail-section">
            <div class="detail-section-title">Habilita a</div>
            ${depHtml}
        </div>

        <div class="detail-section">
            <div class="detail-section-title">Año Académico</div>
            <span class="detail-badge badge-year">Año ${course.cycle}</span>
        </div>
    `;

    panel.classList.add('open');
    backdrop.classList.add('open');
}

function closeDetailPanel() {
    document.getElementById('detailPanel').classList.remove('open');
    document.getElementById('detailBackdrop').classList.remove('open');
}

// ─── Reset ───
function resetProgress() {
    if (confirm('¿Estás seguro? Se borrará todo el progreso guardado.')) {
        approvedCourses = [];
        reachedMilestones.clear();
        saveAndRefresh();
        showToast('🗑 Progreso reiniciado');
    }
}

// ─── Init ───
window.onload = () => {
    renderMalla();
    updateStats();
    setupSearch();

    // Restore milestones
    const pct = Math.round((approvedCourses.length / courses.length) * 100);
    milestones.forEach(m => { if (pct >= m) reachedMilestones.add(m); });

    // Detail panel close handlers
    document.getElementById('detailClose').addEventListener('click', closeDetailPanel);
    document.getElementById('detailBackdrop').addEventListener('click', closeDetailPanel);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDetailPanel();
    });
};
