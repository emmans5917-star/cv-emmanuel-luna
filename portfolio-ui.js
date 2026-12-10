/**
 * portfolio-ui.js
 * Renderizado Reactivo, Comparador ATS Interactivo, Modales y Analítica de Visitas.
 */

let ultimoPerfilATSGenerado = null;

document.addEventListener('DOMContentLoaded', async () => {
    const { manager, telemetry } = window.portfolioCore;

    // 1. Inicializar Tema y Año
    initTheme();
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 2. Cargar perfil dinámico desde Supabase si viene ?ref=empresa
    await manager.inicializarPerfilDesdeURL();

    // 3. Renderizar Portafolio Completo
    renderFullPortfolio();

    // 4. Iniciar Telemetría Silenciosa
    telemetry.iniciar();
    if (telemetry.ref !== 'Organico / Directo') {
        const badge = document.getElementById('tracking-badge');
        if (badge) {
            badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-cyan-400"></span> Edición: ${escapeHtml(telemetry.ref)}`;
        }
    }

    // 5. Configurar Eventos y Panel Admin / ATS
    setupGlobalEvents();
    setupAdminAndATSPanel();

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('admin') === 'true') {
        openAdminModal();
    }
});

function renderFullPortfolio() {
    const { data } = window.portfolioCore.manager;
    renderHero(data.perfil);
    renderExperience(data.experiencia);
    renderProjects(data.proyectos);
    renderSkills(data.habilidades);
    renderCertificates(data.certificados, 'Todas');
}

/* ============================================================================
   RENDERIZADO DE SECCIONES PÚBLICAS
   ============================================================================ */

function renderHero(perfil) {
    const container = document.getElementById('hero-container');
    container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-8 space-y-6">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 dark:bg-cyan-500/10 border border-blue-600/20 dark:border-cyan-500/20 text-blue-700 dark:text-cyan-300 text-xs font-semibold">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span>${escapeHtml(perfil.disponibilidad)}</span>
                </div>

                <div>
                    <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                        ${escapeHtml(perfil.nombre)}
                    </h1>
                    <p class="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 mt-2">
                        ${escapeHtml(perfil.titulo)}
                    </p>
                    <p class="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mt-1.5">
                        ${escapeHtml(perfil.subtitulo)}
                    </p>
                    <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-2">
                        <i class="fa-solid fa-location-dot text-blue-600 dark:text-cyan-400"></i>
                        ${escapeHtml(perfil.ubicacion)}
                    </p>
                </div>

                <p class="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                    ${escapeHtml(perfil.resumen)}
                </p>

                <div class="flex flex-wrap items-center gap-3 pt-2 no-print">
                    <a href="mailto:${escapeHtml(perfil.contacto.email)}" data-track="clic_contacto" data-detail="Email Directo"
                       class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition">
                        <i class="fa-solid fa-envelope"></i> Contactar por Correo
                    </a>
                    <a href="${escapeHtml(perfil.contacto.linkedin)}" target="_blank" rel="noopener noreferrer" data-track="clic_contacto" data-detail="LinkedIn"
                       class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-700 dark:text-slate-200 font-semibold text-sm transition">
                        <i class="fa-brands fa-linkedin text-blue-600 text-base"></i> LinkedIn
                    </a>
                    <a href="${escapeHtml(perfil.contacto.github)}" target="_blank" rel="noopener noreferrer" data-track="clic_contacto" data-detail="GitHub"
                       class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-700 dark:text-slate-200 font-semibold text-sm transition">
                        <i class="fa-brands fa-github text-base"></i> GitHub
                    </a>
                    <button id="hero-print-btn"
                       class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm transition">
                        <i class="fa-solid fa-print"></i> CV Imprimible
                    </button>
                </div>

                <div class="hidden print:block text-xs text-slate-600 pt-2 border-t border-slate-300">
                    <strong>Contacto Directo:</strong> ${escapeHtml(perfil.contacto.email)} | Tel: ${escapeHtml(perfil.contacto.telefono)} | ${escapeHtml(perfil.contacto.linkedin)}
                </div>
            </div>

            <div class="lg:col-span-4">
                <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none print-shadow-none space-y-5">
                    <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                        <span class="text-xs font-mono uppercase tracking-wider text-slate-400">Indicadores de Impacto</span>
                        <i class="fa-solid fa-server text-blue-600 dark:text-cyan-400"></i>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        ${perfil.metricas.map(m => `
                            <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                                <div class="text-lg sm:text-xl font-extrabold text-blue-600 dark:text-cyan-400">${escapeHtml(m.valor)}</div>
                                <div class="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">${escapeHtml(m.etiqueta)}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="pt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <i class="fa-solid fa-circle-check text-emerald-500"></i>
                        <span>Arquitectura verificada para entornos empresariales y cloud.</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.getElementById('hero-print-btn')?.addEventListener('click', triggerPrintCV);
}

function renderExperience(experiencias) {
    const container = document.getElementById('experience-container');
    container.innerHTML = experiencias.map((exp, index) => `
        <div class="relative pl-10">
            <div class="absolute left-0 top-1.5 w-10 h-10 rounded-xl ${index === 0 ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-white dark:bg-slate-900 border-2 border-blue-600/40 text-blue-600 dark:text-cyan-400'} flex items-center justify-center z-10">
                <i class="fa-solid ${index === 0 ? 'fa-shield-halved' : 'fa-network-wired'} text-sm"></i>
            </div>

            <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500/40 transition print-shadow-none">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div>
                        <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">${escapeHtml(exp.puesto)}</h3>
                        <div class="flex flex-wrap items-center gap-2 text-sm font-semibold text-blue-600 dark:text-cyan-400 mt-0.5">
                            <span>${escapeHtml(exp.empresa)}</span>
                            <span class="text-slate-300 dark:text-slate-700">•</span>
                            <span class="text-slate-500 dark:text-slate-400 font-normal">${escapeHtml(exp.ubicacion)}</span>
                        </div>
                    </div>
                    <span class="px-3 py-1 rounded-full text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 self-start md:self-center">
                        ${escapeHtml(exp.periodo)}
                    </span>
                </div>

                <p class="text-sm text-slate-600 dark:text-slate-300 mb-4 italic">${escapeHtml(exp.resumen)}</p>

                <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-5">
                    ${exp.responsabilidades.map(item => `
                        <li class="flex items-start gap-2.5">
                            <i class="fa-solid fa-angle-right text-blue-600 dark:text-cyan-400 mt-1 text-xs"></i>
                            <span>${escapeHtml(item)}</span>
                        </li>
                    `).join('')}
                </ul>

                <div class="p-4 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20">
                    <div class="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                        <i class="fa-solid fa-trophy"></i> Impacto & Logros Clave
                    </div>
                    <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        ${exp.logros.map(logro => `
                            <li class="flex items-start gap-2">
                                <i class="fa-solid fa-check text-emerald-500 mt-1 text-xs"></i>
                                <span>${escapeHtml(logro)}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `).join('');
}

function renderProjects(proyectos) {
    const container = document.getElementById('projects-container');
    container.innerHTML = proyectos.map(proj => `
        <article class="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border ${proj.destacado ? 'border-blue-500/50 ring-1 ring-blue-500/20' : 'border-slate-200 dark:border-slate-800'} shadow-sm hover:shadow-lg transition print-shadow-none">
            <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="text-xs font-mono font-semibold px-2.5 py-1 rounded-md ${proj.destacado ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}">
                        ${proj.destacado ? '★ Proyecto Estrella' : escapeHtml(proj.categoria)}
                    </span>
                    ${proj.destacado ? `<span class="text-xs font-mono text-blue-600 dark:text-cyan-400">${escapeHtml(proj.categoria)}</span>` : ''}
                </div>

                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">${escapeHtml(proj.titulo)}</h3>
                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">${escapeHtml(proj.resumen)}</p>

                <div class="flex flex-wrap gap-1.5 mb-5">
                    ${proj.stack.map(tech => `
                        <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                            ${escapeHtml(tech)}
                        </span>
                    `).join('')}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 no-print">
                <button onclick="openProjectDetail('${proj.id}')" class="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
                    <i class="fa-solid fa-diagram-project"></i> Ver Arquitectura y Detalles
                </button>
                <div class="flex items-center gap-2">
                    ${proj.repoUrl ? `
                        <a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" data-track="clic_proyecto_repo" data-detail="${escapeHtml(proj.titulo)}"
                           class="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-blue-500 transition" title="Repositorio">
                            <i class="fa-brands fa-github"></i>
                        </a>
                    ` : ''}
                    ${proj.demoUrl && proj.demoUrl !== '#perfil' ? `
                        <a href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" data-track="clic_proyecto_demo" data-detail="${escapeHtml(proj.titulo)}"
                           class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 hover:bg-blue-600 text-white text-xs font-semibold transition">
                            Demo <i class="fa-solid fa-arrow-up-right-from-square ml-1"></i>
                        </a>
                    ` : ''}
                </div>
            </div>
        </article>
    `).join('');
}

function renderSkills(categorias) {
    const container = document.getElementById('skills-container');
    container.innerHTML = categorias.map(cat => `
        <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border ${cat.categoria.includes('Nivel Base') || cat.categoria.includes('Conocimientos Base') ? 'border-amber-500/40 bg-amber-500/5' : 'border-slate-200 dark:border-slate-800'} shadow-sm print-shadow-none">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-xl bg-blue-600/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                    <i class="${cat.icono}"></i>
                </div>
                <h3 class="font-bold text-base text-slate-900 dark:text-white leading-snug">${escapeHtml(cat.categoria)}</h3>
            </div>
            <ul class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                ${cat.items.map(skill => `
                    <li class="flex items-start gap-2.5">
                        <span class="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-cyan-400 mt-2 shrink-0"></span>
                        <span>${escapeHtml(skill)}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
    `).join('');
}

function renderCertificates(certificados, filtroActivo) {
    const filtersContainer = document.getElementById('cert-filters');
    const cardsContainer = document.getElementById('certificates-container');
    const categorias = ['Todas', ...new Set(certificados.map(c => c.categoria))];

    filtersContainer.innerHTML = categorias.map(cat => `
        <button onclick="filterCertificates('${cat}')"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${filtroActivo === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500'}">
            ${escapeHtml(cat)}
        </button>
    `).join('');

    const filtrados = filtroActivo === 'Todas'
        ? certificados
        : certificados.filter(c => c.categoria === filtroActivo);

    cardsContainer.innerHTML = filtrados.map(cert => `
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-blue-500/40 transition print-shadow-none">
            <div>
                <div class="flex items-center justify-between text-xs mb-2">
                    <span class="font-mono text-blue-600 dark:text-cyan-400 font-semibold">${escapeHtml(cert.categoria)}</span>
                    <span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">${escapeHtml(cert.anio)}</span>
                </div>
                <h3 class="font-bold text-base text-slate-900 dark:text-white mb-1">${escapeHtml(cert.titulo)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mb-3">${escapeHtml(cert.institucion)}</p>
            </div>
            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between no-print">
                <span class="text-[11px] font-mono text-slate-400">${escapeHtml(cert.credencialId)}</span>
                <button onclick="openCertificateDetail('${cert.id}')" class="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
                    Inspeccionar <i class="fa-solid fa-eye ml-1"></i>
                </button>
            </div>
        </div>
    `).join('');
}

/* ============================================================================
   MODALES Y EVENTOS PÚBLICOS
   ============================================================================ */

window.filterCertificates = function(categoria) {
    renderCertificates(window.portfolioCore.manager.data.certificados, categoria);
    window.portfolioCore.telemetry.registrarEvento('filtrar_certificados', `Filtro: ${categoria}`);
};

window.openProjectDetail = function(projectId) {
    const proj = window.portfolioCore.manager.data.proyectos.find(p => p.id === projectId);
    if (!proj) return;
    window.portfolioCore.telemetry.registrarEvento('ver_proyecto', proj.titulo);

    document.getElementById('modal-title').textContent = proj.titulo;
    document.getElementById('modal-body').innerHTML = `
        <div class="space-y-4">
            <div class="flex flex-wrap gap-2">
                ${proj.stack.map(s => `<span class="px-2.5 py-1 rounded-md text-xs font-mono bg-blue-600/10 text-blue-700 dark:text-cyan-300">${escapeHtml(s)}</span>`).join('')}
            </div>
            <div>
                <h4 class="font-bold text-slate-900 dark:text-white mb-1">Resumen Ejecutivo</h4>
                <p class="text-slate-600 dark:text-slate-300">${escapeHtml(proj.resumen)}</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <h4 class="font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                    <i class="fa-solid fa-layer-group text-blue-600 dark:text-cyan-400"></i> Arquitectura Técnica
                </h4>
                <p class="text-slate-600 dark:text-slate-300">${escapeHtml(proj.arquitectura)}</p>
            </div>
            <div>
                <h4 class="font-bold text-slate-900 dark:text-white mb-2">Capacidades Implementadas</h4>
                <ul class="space-y-1.5 text-slate-600 dark:text-slate-300">
                    ${proj.caracteristicas.map(c => `<li class="flex items-start gap-2"><i class="fa-solid fa-check text-emerald-500 mt-1"></i><span>${escapeHtml(c)}</span></li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    const modal = document.getElementById('detail-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

window.openCertificateDetail = function(certId) {
    const cert = window.portfolioCore.manager.data.certificados.find(c => c.id === certId);
    if (!cert) return;
    window.portfolioCore.telemetry.registrarEvento('ver_certificado', cert.titulo);

    document.getElementById('modal-title').textContent = 'Validación de Credencial';
    document.getElementById('modal-body').innerHTML = `
        <div class="p-5 rounded-xl border-2 border-dashed border-blue-500/30 bg-blue-500/5 text-center space-y-3">
            <div class="w-12 h-12 rounded-full bg-blue-600/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center mx-auto">
                <i class="fa-solid fa-award text-2xl"></i>
            </div>
            <h4 class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(cert.titulo)}</h4>
            <p class="text-sm font-medium text-blue-600 dark:text-cyan-400">${escapeHtml(cert.institucion)} • ${escapeHtml(cert.anio)}</p>
            <p class="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">${escapeHtml(cert.descripcion)}</p>
            <div class="pt-2">
                <span class="inline-block px-3 py-1 rounded-full text-xs font-mono bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    ID / Alcance: ${escapeHtml(cert.credencialId)}
                </span>
            </div>
            ${cert.url ? `<div class="pt-2"><a href="${escapeHtml(cert.url)}" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold">Verificar URL Oficial</a></div>` : ''}
        </div>
    `;
    const modal = document.getElementById('detail-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

function setupGlobalEvents() {
    document.getElementById('btn-close-detail').addEventListener('click', () => {
        const modal = document.getElementById('detail-modal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    });

    document.getElementById('btn-print-cv').addEventListener('click', triggerPrintCV);

    document.body.addEventListener('click', (e) => {
        const target = e.target.closest('[data-track]');
        if (target) {
            window.portfolioCore.telemetry.registrarEvento(
                target.getAttribute('data-track'),
                target.getAttribute('data-detail') || 'Interacción'
            );
        }
    });
}

function triggerPrintCV() {
    window.portfolioCore.telemetry.registrarEvento('descargar_cv', 'Exportación / Impresión PDF del CV');
    window.print();
}

/* ============================================================================
   PANEL PRIVADO: COMPARADOR ATS + TELEMETRÍA
   ============================================================================ */

function setupAdminAndATSPanel() {
    const { admin, manager } = window.portfolioCore;

    document.getElementById('btn-open-admin').addEventListener('click', openAdminModal);
    document.getElementById('btn-close-admin').addEventListener('click', () => {
        const modal = document.getElementById('admin-modal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    });

    // Pestañas del Panel Admin
    const tabBtnAts = document.getElementById('tab-btn-ats');
    const tabBtnTel = document.getElementById('tab-btn-telemetry');
    const tabContentAts = document.getElementById('tab-content-ats');
    const tabContentTel = document.getElementById('tab-content-telemetry');

    tabBtnAts.addEventListener('click', () => {
        tabBtnAts.className = "pb-2.5 text-sm font-bold border-b-2 border-blue-600 text-blue-600 dark:text-cyan-400 dark:border-cyan-400 transition";
        tabBtnTel.className = "pb-2.5 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition";
        tabContentAts.classList.remove('hidden');
        tabContentTel.classList.add('hidden');
    });

    tabBtnTel.addEventListener('click', () => {
        tabBtnTel.className = "pb-2.5 text-sm font-bold border-b-2 border-blue-600 text-blue-600 dark:text-cyan-400 dark:border-cyan-400 transition";
        tabBtnAts.className = "pb-2.5 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition";
        tabContentTel.classList.remove('hidden');
        tabContentAts.classList.add('hidden');
    });

    // Autocompletar slug desde el nombre de empresa
    const companyInput = document.getElementById('ats-company-name');
    const slugInput = document.getElementById('ats-ref-slug');
    companyInput.addEventListener('input', () => {
        slugInput.value = companyInput.value.toLowerCase().trim().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
    });

    // Ejecutar análisis ATS
    document.getElementById('btn-run-ats').addEventListener('click', () => {
        const empresa = companyInput.value.trim() || "Empresa Objetivo";
        const slug = slugInput.value.trim() || empresa.toLowerCase().replace(/[^a-z0-9]/g, '_');
        const texto = document.getElementById('ats-job-description').value.trim();

        if (!texto) {
            showToast('Pega primero la descripción de la vacante', 'error');
            return;
        }

        const resultado = manager.atsEngine.analizarYGenerarPerfil(empresa, slug, texto);
        ultimoPerfilATSGenerado = resultado;

        // Aplicar vista previa inmediata en el CV de fondo
        manager.aplicarConfiguracionPerfil(resultado);
        renderFullPortfolio();

        // Renderizar reporte ATS en el modal
        document.getElementById('ats-result-panel').innerHTML = `
            <div class="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                <div>
                    <div class="text-xs text-slate-500">Compatibilidad Estimada ATS</div>
                    <div class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">${resultado.score_ats}% Match</div>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-mono bg-blue-600/10 text-blue-600 dark:text-cyan-400 font-bold">
                    ?ref=${escapeHtml(resultado.slug)}
                </span>
            </div>

            <div>
                <h5 class="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 mb-1.5">
                    <i class="fa-solid fa-circle-check mr-1"></i> Habilidades Detectadas que ya Dominas (${resultado.presentes.length})
                </h5>
                <div class="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    ${resultado.presentes.map(p => `<span class="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium">${escapeHtml(p)}</span>`).join('') || '<span class="text-xs text-slate-400">Coincidencia general</span>'}
                </div>
            </div>

            <div>
                <h5 class="text-xs font-bold uppercase text-amber-600 dark:text-amber-400 mb-1.5">
                    <i class="fa-solid fa-plus-circle mr-1"></i> Agregadas Automáticamente en Nivel Base (${resultado.faltantes.length})
                </h5>
                <div class="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                    ${resultado.faltantes.map(f => `<span class="px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[11px] font-medium">${escapeHtml(f)} (Nivel Base)</span>`).join('') || '<span class="text-xs text-slate-400">¡Cubres todos los requisitos técnicos detectados!</span>'}
                </div>
            </div>

            <div class="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20 text-xs text-slate-600 dark:text-slate-300">
                <strong>Nuevo Titular Aplicado:</strong> ${escapeHtml(resultado.titulo)}
            </div>
        `;

        document.getElementById('ats-actions-bar').classList.remove('hidden');
        showToast('Vista previa del CV adaptada en pantalla', 'success');
    });

    // Guardar en Supabase y Copiar Enlace
    document.getElementById('btn-save-publish-ats').addEventListener('click', async () => {
        if (!ultimoPerfilATSGenerado) return;
        try {
            await admin.guardarPerfilATS(ultimoPerfilATSGenerado);
            const baseUrl = window.location.origin + window.location.pathname;
            const shareUrl = `${baseUrl}?ref=${encodeURIComponent(ultimoPerfilATSGenerado.slug)}`;
            await navigator.clipboard.writeText(shareUrl);
            showToast(`Perfil guardado en Supabase y enlace copiado: ?ref=${ultimoPerfilATSGenerado.slug}`, 'success');
            await refreshSavedProfilesList();
        } catch (err) {
            showToast('Error al guardar en Supabase. Verifica la tabla portfolio_perfiles.', 'error');
        }
    });

    // Login Form
    document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('admin-email').value.trim();
        const password = document.getElementById('admin-password').value;
        const errorEl = document.getElementById('admin-login-error');
        errorEl.classList.add('hidden');

        try {
            await admin.iniciarSesion(email, password);
            showToast('Sesión de administrador iniciada', 'success');
            await renderAdminDashboard();
        } catch (err) {
            errorEl.textContent = 'Credenciales inválidas o usuario no autorizado.';
            errorEl.classList.remove('hidden');
        }
    });

    // Logout
    document.getElementById('btn-admin-logout').addEventListener('click', async () => {
        await admin.cerrarSesion();
        document.getElementById('admin-dashboard-view').classList.add('hidden');
        document.getElementById('admin-login-view').classList.remove('hidden');
        document.getElementById('btn-admin-logout').classList.add('hidden');
        showToast('Sesión cerrada correctamente', 'info');
    });

    document.getElementById('btn-refresh-analytics').addEventListener('click', renderAdminDashboard);

    // Generador rápido de enlaces
    const refInput = document.getElementById('ref-generator-input');
    const previewEl = document.getElementById('generated-link-preview');
    const baseUrl = window.location.origin + window.location.pathname;

    const updateLinkPreview = () => {
        const slug = refInput.value.trim().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_\-.]/g, '');
        const fullUrl = slug ? `${baseUrl}?ref=${encodeURIComponent(slug)}` : baseUrl;
        previewEl.textContent = fullUrl;
        return fullUrl;
    };
    refInput.addEventListener('input', updateLinkPreview);
    updateLinkPreview();

    document.getElementById('btn-copy-ref-link').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(updateLinkPreview());
            showToast('Enlace copiado al portapapeles', 'success');
        } catch {
            showToast('No se pudo copiar automáticamente', 'error');
        }
    });
}

async function openAdminModal() {
    const modal = document.getElementById('admin-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    const session = await window.portfolioCore.admin.obtenerSesion();
    if (session) {
        await renderAdminDashboard();
    } else {
        document.getElementById('admin-login-view').classList.remove('hidden');
        document.getElementById('admin-dashboard-view').classList.add('hidden');
        document.getElementById('btn-admin-logout').classList.add('hidden');
    }
}

async function refreshSavedProfilesList() {
    const container = document.getElementById('saved-profiles-list');
    const perfiles = await window.portfolioCore.admin.listarPerfilesATS();
    const baseUrl = window.location.origin + window.location.pathname;

    if (!perfiles.length) {
        container.innerHTML = '<p class="text-slate-400 col-span-full">Aún no has guardado ediciones personalizadas desde el comparador ATS.</p>';
        return;
    }

    container.innerHTML = perfiles.map(p => `
        <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
            <div class="truncate">
                <div class="font-bold text-slate-800 dark:text-white truncate">${escapeHtml(p.empresa)} <span class="text-emerald-500 font-mono">(${p.score_ats}%)</span></div>
                <div class="text-[11px] font-mono text-blue-600 dark:text-cyan-400">?ref=${escapeHtml(p.slug)}</div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
                <button onclick="copyProfileUrl('${baseUrl}?ref=${escapeHtml(p.slug)}')" title="Copiar URL" class="p-1.5 rounded-lg bg-blue-600/10 text-blue-600 dark:text-cyan-400 hover:bg-blue-600 hover:text-white transition">
                    <i class="fa-regular fa-copy"></i>
                </button>
                <button onclick="deleteProfileATS('${escapeHtml(p.slug)}')" title="Eliminar" class="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        </div>
    `).join('');
}

window.copyProfileUrl = async function(url) {
    await navigator.clipboard.writeText(url);
    showToast('Enlace personalizado copiado', 'success');
};

window.deleteProfileATS = async function(slug) {
    await window.portfolioCore.admin.eliminarPerfilATS(slug);
    showToast(`Perfil ${slug} eliminado`, 'info');
    await refreshSavedProfilesList();
};

async function renderAdminDashboard() {
    document.getElementById('admin-login-view').classList.add('hidden');
    document.getElementById('admin-dashboard-view').classList.remove('hidden');
    document.getElementById('btn-admin-logout').classList.remove('hidden');

    await refreshSavedProfilesList();

    try {
        const { visitas, eventos } = await window.portfolioCore.admin.cargarAnaliticas();

        const totalVisitas = visitas.length;
        const visitasCampana = visitas.filter(v => v.ref !== 'Organico / Directo').length;
        const avgTiempo = totalVisitas > 0
            ? Math.round(visitas.reduce((acc, v) => acc + (v.duracion_segundos || 0), 0) / totalVisitas)
            : 0;
        const descargasCV = eventos.filter(e => e.tipo_evento === 'descargar_cv').length;

        document.getElementById('admin-kpis').innerHTML = `
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div class="text-xs text-slate-500">Visitas Totales</div>
                <div class="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">${totalVisitas}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div class="text-xs text-slate-500">Enlaces Personalizados</div>
                <div class="text-2xl font-extrabold text-blue-600 dark:text-cyan-400 mt-1">${visitasCampana}</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div class="text-xs text-slate-500">Lectura Promedio</div>
                <div class="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">${avgTiempo}s</div>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div class="text-xs text-slate-500">Descargas PDF</div>
                <div class="text-2xl font-extrabold text-purple-600 dark:text-purple-400 mt-1">${descargasCV}</div>
            </div>
        `;

        const refMap = {};
        visitas.forEach(v => {
            if (!refMap[v.ref]) {
                refMap[v.ref] = { count: 0, totalSeg: 0, ultimaVisita: v.creado_en, dispositivo: v.dispositivo };
            }
            refMap[v.ref].count++;
            refMap[v.ref].totalSeg += (v.duracion_segundos || 0);
        });

        document.getElementById('admin-refs-table').innerHTML = Object.entries(refMap)
            .sort((a, b) => b[1].count - a[1].count)
            .map(([refName, stats]) => `
                <div class="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                        <span class="font-bold text-slate-800 dark:text-slate-100">${escapeHtml(refName)}</span>
                        <div class="text-[11px] text-slate-400">${stats.dispositivo} • Última: ${formatDate(stats.ultimaVisita)}</div>
                    </div>
                    <div class="text-right">
                        <span class="px-2 py-0.5 rounded bg-blue-600/10 text-blue-600 dark:text-cyan-400 font-mono font-bold">${stats.count} vis.</span>
                        <div class="text-[11px] text-slate-500 mt-0.5">${Math.round(stats.totalSeg / stats.count)}s prom.</div>
                    </div>
                </div>
            `).join('') || '<p class="text-slate-400">Sin registros aún.</p>';

        const sectionCounts = { Perfil: 0, Experiencia: 0, Proyectos: 0, Habilidades: 0, Certificados: 0 };
        visitas.forEach(v => {
            (v.secciones_vistas || []).forEach(sec => {
                if (sectionCounts[sec] !== undefined) sectionCounts[sec]++;
            });
        });

        const maxSec = Math.max(1, ...Object.values(sectionCounts));
        document.getElementById('admin-sections-chart').innerHTML = Object.entries(sectionCounts).map(([sec, count]) => {
            const pct = Math.round((count / maxSec) * 100);
            return `
                <div>
                    <div class="flex justify-between mb-1">
                        <span class="font-medium">${escapeHtml(sec)}</span>
                        <span class="font-mono text-slate-500">${count} lecturas</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        document.getElementById('admin-events-tbody').innerHTML = eventos.slice(0, 50).map(ev => `
            <tr class="hover:bg-slate-100/50 dark:hover:bg-slate-800/40">
                <td class="py-2 px-3 font-mono text-slate-500 whitespace-nowrap">${formatDate(ev.creado_en)}</td>
                <td class="py-2 px-3 font-semibold text-blue-600 dark:text-cyan-400">${escapeHtml(ev.ref)}</td>
                <td class="py-2 px-3"><span class="px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 font-mono">${escapeHtml(ev.tipo_evento)}</span></td>
                <td class="py-2 px-3 text-slate-700 dark:text-slate-300">${escapeHtml(ev.detalle)}</td>
            </tr>
        `).join('') || '<tr><td colspan="4" class="py-4 text-center text-slate-400">No hay eventos registrados todavía.</td></tr>';

    } catch (err) {
        showToast('Error al cargar analíticas de Supabase', 'error');
    }
}

/* ============================================================================
   UTILIDADES UI
   ============================================================================ */

function initTheme() {
    const html = document.documentElement;
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    }

    document.getElementById('theme-toggle').addEventListener('click', () => {
        html.classList.toggle('dark');
        localStorage.setItem('portfolio-theme', html.classList.contains('dark') ? 'dark' : 'light');
    });
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-600 text-white',
        error: 'bg-rose-600 text-white',
        info: 'bg-slate-900 dark:bg-slate-800 text-white border border-slate-700'
    };

    const toast = document.createElement('div');
    toast.className = `px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${colors[type] || colors.info}`;
    toast.innerHTML = `<i class="fa-solid fa-circle-info"></i> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function formatDate(isoString) {
    if (!isoString) return '';
    const d = new Date(isoString);
    return d.toLocaleString('es-MX', {
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}
