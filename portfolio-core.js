/**
 * portfolio-core.js
 * Capa de Datos Multi-Perfil, Configuración de Supabase, Motor de Telemetría Silenciosa y Lógica de Negocio.
 */

const SUPABASE_CONFIG = {
    url: 'https://idfihnsusdaicekzgqwa.supabase.co',
    anonKey: 'sb_publishable_dTEb5RjRayaUMy7ZWtxTkg_7RW86Ht_'
};

// Inicialización del cliente Supabase
const supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

/**
 * DICCIONARIO DE PERFILES DINÁMICOS POR VACANTE (?ref=clave)
 * Permite adaptar el título, subtítulo, resumen y enfoque de habilidades según la empresa.
 */
const PERFILES_VACANTES = {
    default: {
        titulo: "Arquitecto de Infraestructura TI, Ciberseguridad & Soluciones Serverless",
        subtitulo: "Especialista en Alta Disponibilidad (24/7), Seguridad Zero-Trust, Lógica de Negocio e Ingeniería Asistida por IA",
        disponibilidad: "Disponible para roles de Liderazgo Técnico, Arquitectura TI & Desarrollo de Soluciones",
        resumen: "Ingeniero en Tecnologías de la Información con más de 7 años de trayectoria liderando ecosistemas críticos de misión empresarial y manufactura continua. Combino una sólida base en arquitectura de infraestructura híbrida, virtualización de alto rendimiento, redes segmentadas y ciberdefensa perimetral (Zero-Trust / EDR), con el diseño de aplicaciones web serverless modernas, modelado relacional en PostgreSQL y automatización inteligente asistida por IA. Enfocado en traducir reglas complejas de negocio en sistemas resilientes, seguros y de cero tiempos muertos.",
        ordenHabilidades: [0, 1, 2, 3, 4]
    },
    hyundai: {
        titulo: "IT Security Sr. Specialist & Network Security Architect",
        subtitulo: "Ciberdefensa Perimetral (FortiGate/EDR), Gestión de Incidentes (RCA / SLAs), Windows/Linux Hardening & Continuidad Industrial 24/7",
        disponibilidad: "Edición Ejecutiva: IT Security & Network Operations • Hyundai Autoever",
        resumen: "Ingeniero en Tecnologías de la Información con +7 años de experiencia asegurando infraestructuras críticas, redes corporativas y entornos de manufactura continua 24/7. Especializado en administración y actualización de soluciones de seguridad (FortiGate NGFW, SD-WAN, VPN IPsec/SSL, ZTNA, CrowdStrike Falcon, SentinelOne), gobierno de accesos (Active Directory / Entra ID), análisis de causa raíz (RCA), documentación para Security Assessments, control de contratos/garantías de seguridad y cumplimiento estricto de SLAs bajo entornos híbridos Windows Server y Linux.",
        ordenHabilidades: [1, 4, 0, 2, 3] // Prioriza Ciberseguridad/Redes y Herramientas/Auditoría
    }
};

/**
 * DATOS ESTRUCTURADOS DEL PORTAFOLIO (Emmanuel Luna Yáñez)
 */
const PORTFOLIO_DATA = {
    perfil: {
        nombre: "Emmanuel Luna Yáñez",
        ...PERFILES_VACANTES.default,
        ubicacion: "Morelos, México (Disponibilidad Híbrida / Remota)",
        contacto: {
            email: "emmans0621@gmail.com",
            telefono: "+52 777 615 7529",
            linkedin: "https://www.linkedin.com/in/emmanuel-luna-yanez",
            github: "https://github.com/emmans5917-star"
        },
        metricas: [
            { valor: "+7 Años", etiqueta: "Seguridad & Continuidad 24/7" },
            { valor: "0 Paros", etiqueta: "En Migraciones Críticas" },
            { valor: "Zero-Trust", etiqueta: "FortiGate + EDR + Hardening" },
            { valor: "RCA & SLAs", etiqueta: "Gobierno TI & Auditoría" }
        ]
    },

    experiencia: [
        {
            id: "exp-lavin",
            puesto: "Coordinador de Seguridad TI, Infraestructura y Continuidad Operativa",
            empresa: "Industrias Lavin de México",
            periodo: "Agosto 2022 – Actualidad",
            ubicacion: "Jiutepec, Morelos",
            modalidad: "Liderazgo de Área",
            resumen: "Liderazgo integral de seguridad perimetral, control de accesos, gobierno de infraestructura híbrida, análisis de causa raíz (RCA) y gestión de contratos/SLAs con proveedores.",
            responsabilidades: [
                "Ciberseguridad Perimetral, SD-WAN y Endpoint Detection (EDR): Administración, monitoreo y actualización de políticas de seguridad en FortiGate (NGFW, SD-WAN, VPN IPsec/SSL, ZTNA) y protección autónoma de endpoints con CrowdStrike Falcon y SentinelOne.",
                "Gobierno de Accesos, Hardening y Servidores (Windows / Linux): Supervisión de accesos de usuarios a la red mediante Active Directory, Microsoft Entra ID y GPO; endurecimiento de sistemas operativos (Windows Hardening) sobre clústeres VMware ESXi y entornos Linux.",
                "Gestión de Incidentes, Root Cause Analysis (RCA) y SLAs: Atención y resolución de incidentes de seguridad y red bajo SLAs estrictos, elaborando reportes ejecutivos con análisis de causa raíz, línea de tiempo y contramedidas.",
                "Continuidad de Negocio (DRP) y Resiliencia: Ejecución de checklists diarios, políticas inmutables de respaldo con Veeam Backup & Replication (cumplimiento RPO/RTO) y mantenimiento de bases de datos SQL para SAP Business One.",
                "Control de Inventarios, Contratos y Proveedores TI: Gestión de renovaciones, garantías y tickets con carriers/fabricantes, trazabilidad de activos con Snipe-IT y documentación técnica de políticas y procedimientos."
            ],
            logros: [
                "Coordinación de proyecto de renovación tecnológica de infraestructura crítica (+5 años de antigüedad) logrando 0 minutos de inactividad operativa.",
                "Optimización de políticas de firewall FortiGate e incremento sustancial en el cumplimiento de SLAs mediante estandarización de checklists y atención de incidentes.",
                "Consolidación estratégica de servicios de hosting y soporte, reduciendo costos operativos y asegurando vigencia de garantías."
            ]
        },
        {
            id: "exp-aguila-analista",
            puesto: "Especialista de Seguridad de Red e Infraestructura Crítica (Manufactura 24/7)",
            empresa: "Aguila Ammunition",
            periodo: "Mayo 2020 – Junio 2022",
            ubicacion: "Ahuatepec, Morelos",
            modalidad: "Entorno Industrial 24/7",
            resumen: "Aseguramiento de conectividad industrial, segmentación de redes, seguridad perimetral y soporte continuo en planta de producción.",
            responsabilidades: [
                "Seguridad Perimetral y Micro-Segmentación de Red: Administración de firewalls FortiGate y SonicWall, configuración de switches y aislamiento de tráfico crítico de manufactura mediante VLANs y diagnóstico TCP/IP.",
                "Soporte a Sistemas Misión Crítica en Planta 24/7: Resolución de fallas de red y seguridad en terminales de líneas de producción, garantizando disponibilidad operativa ininterrumpida.",
                "Respaldo Cloud y Documentación Técnica: Ejecución de respaldos en la nube con Carbonite, soporte ERP/BI (Oracle BI Discoverer) y generación de evidencias técnicas y reportes operativos."
            ],
            logros: [
                "Modernización y actualización masiva de sistemas operativos en estaciones críticas de manufactura sin interrumpir las líneas de producción.",
                "Reestructuración del cableado estructurado y segmentación en múltiples naves industriales, eliminando riesgos físicos y cuellos de botella."
            ]
        },
        {
            id: "exp-aguila-becario",
            puesto: "Ingeniero Junior de Telecomunicaciones e Infraestructura",
            empresa: "Aguila Ammunition",
            periodo: "Octubre 2018 – Mayo 2020",
            ubicacion: "Ahuatepec, Morelos",
            modalidad: "Presencial",
            resumen: "Despliegue de comunicaciones unificadas VoIP y certificación física de infraestructura de red.",
            responsabilidades: [
                "Implementación de telefonía empresarial Cisco VoIP sustituyendo 150 terminales analógicas.",
                "Certificación de nodos de red, tendido de cableado estructurado y habilitación de enlaces seguros para inventarios y auditorías."
            ],
            logros: [
                "Transición limpia de 150 extensiones a telefonía IP Cisco, modernizando la comunicación interna de toda la planta."
            ]
        }
    ],

    proyectos: [
        {
            id: "proj-renovacion-site",
            destacado: true,
            titulo: "Modernización de Datacenter Híbrido & Ciberdefensa Zero-Trust",
            categoria: "Arquitectura de Seguridad & Continuidad Operativa",
            resumen: "Renovación completa de servidores físicos/virtuales, segmentación de red y despliegue de políticas Zero-Trust y EDR en entorno empresarial sin interrupción operativa.",
            stack: ["FortiGate NGFW / SD-WAN", "CrowdStrike Falcon", "SentinelOne", "VMware ESXi", "Windows Hardening", "Veeam DRP"],
            arquitectura: "Topología redundante con hipervisores ESXi, controladores de dominio replicados, políticas de respaldo inmutables 3-2-1 y firewall perimetral con inspección profunda de paquetes, túneles IPsec/ZTNA y control granular de accesos.",
            caracteristicas: [
                "Migración en caliente logrando 0% de afectación a la operación diaria.",
                "Reducción drástica de superficie de ataque mediante Windows Hardening, segmentación VLAN y EDR.",
                "Planes de recuperación ante desastres (DRP) y documentación auditable para Security Assessments."
            ],
            demoUrl: null,
            repoUrl: null
        },
        {
            id: "proj-finanzasmx",
            destacado: false,
            titulo: "FinanzasMX — Plataforma Serverless con Seguridad Row-Level (RLS)",
            categoria: "Arquitectura Cloud Segura & FinTech",
            resumen: "Aplicación web progresiva diseñada para control financiero y amortización de créditos, implementando aislamiento estricto de datos mediante políticas RLS en PostgreSQL y JWT.",
            stack: ["PostgreSQL", "Row Level Security (RLS)", "Supabase Auth (JWT)", "JavaScript ES6+", "Tailwind CSS"],
            arquitectura: "Arquitectura 100% Serverless orientada a seguridad desde la base de datos. Implementa políticas de acceso a nivel de fila (RLS) en PostgreSQL que impiden cualquier lectura o escritura cruzada entre usuarios.",
            caracteristicas: [
                "Seguridad de grado bancario a nivel de fila (RLS) y autenticación basada en tokens JWT.",
                "Motor de cálculo financiero dinámico para ciclos de facturación y capacidad de liquidez.",
                "Interfaz analítica responsiva con proyección de flujo mensual."
            ],
            demoUrl: "https://github.com/emmans5917-star",
            repoUrl: "https://github.com/emmans5917-star"
        },
        {
            id: "proj-telemetria-cv",
            destacado: false,
            titulo: "Portafolio Multi-Perfil con Motor de Telemetría & Analítica",
            categoria: "Ingeniería Frontend & Cloud Telemetry",
            resumen: "Sistema de marca personal adaptable dinámicamente por vacante (?ref=empresa), rastreo silencioso de engagement y panel ejecutivo protegido con RLS.",
            stack: ["HTML5 Semántico", "Vanilla JS Modular", "Supabase RPC", "PostgreSQL", "Tailwind CSS"],
            arquitectura: "Separación estricta entre capa de datos/telemetría (core) y renderizado reactivo (UI). Utiliza funciones PostgreSQL SECURITY DEFINER para permitir telemetría anónima controlada.",
            caracteristicas: [
                "Adaptación automática de perfil y stack según el reclutador (?ref=hyundai).",
                "Medición real de lectura por sección y bitácora cronológica de eventos.",
                "Generación limpia de versión imprimible en PDF mediante @media print."
            ],
            demoUrl: "#perfil",
            repoUrl: "https://github.com/emmans5917-star"
        },
        {
            id: "proj-voip-industrial",
            destacado: false,
            titulo: "Despliegue de Comunicaciones Unificadas Cisco VoIP & Segmentación VLAN",
            categoria: "Telecomunicaciones & Redes Industriales",
            resumen: "Sustitución de infraestructura telefónica analógica legada por ecosistema VoIP empresarial y reingeniería de red en naves de manufactura 24/7.",
            stack: ["Cisco VoIP", "Switching L2/L3", "VLANs", "QoS", "Cableado Estructurado"],
            arquitectura: "Segmentación lógica de tráfico de voz y datos mediante VLANs dedicadas y políticas de Calidad de Servicio (QoS) para garantizar continuidad en entornos industriales.",
            caracteristicas: [
                "Despliegue exitoso de 150 terminales IP Cisco.",
                "Aislamiento de tráfico crítico de manufactura respecto a redes administrativas.",
                "Documentación y certificación física completa de nodos de red."
            ],
            demoUrl: null,
            repoUrl: null
        }
    ],

    habilidades: [
        {
            categoria: "Arquitectura & Lógica de Negocio (POO)",
            icono: "fa-solid fa-cubes",
            color: "blue",
            items: [
                "Programación Orientada a Objetos (POO)",
                "Modelado de Reglas de Negocio",
                "Arquitectura Modular Desacoplada",
                "Diseño de Sistemas Resilientes (HA / DRP)",
                "Integración de Sistemas ERP (SAP B1 / Aspel SAE)",
                "Gobierno TI & Cumplimiento de SLAs"
            ]
        },
        {
            categoria: "Ciberseguridad, Redes & Sistemas (Windows / Linux)",
            icono: "fa-solid fa-shield-halved",
            color: "cyan",
            items: [
                "FortiGate NGFW (SD-WAN, VPN IPsec/SSL, ZTNA, Upgrades)",
                "EDR Corporativo (CrowdStrike Falcon, SentinelOne)",
                "Windows Server (2016–2022), Active Directory, Entra ID & Hardening",
                "Linux (RHEL / Rocky / Kali — systemctl, firewalld, logs, SSH)",
                "VMware ESXi, Switching L2/L3, VLANs, Cisco Meraki & Ubiquiti",
                "Veeam Backup & Replication (DRP / RPO / RTO)"
            ]
        },
        {
            categoria: "Backend, Bases de Datos & Cloud Security",
            icono: "fa-solid fa-database",
            color: "emerald",
            items: [
                "PostgreSQL & SQL Server (Consultas y Mantenimiento)",
                "Seguridad a Nivel de Fila (Row Level Security - RLS)",
                "Supabase (BaaS, Auth JWT, RPC Functions)",
                "Amazon AWS (IAM, VPC, Cómputo y Seguridad Cloud)",
                "Microsoft 365 Admin & Políticas de Cumplimiento",
                "Analítica Operativa (Retail Link / Excel Avanzado)"
            ]
        },
        {
            categoria: "Desarrollo Web Moderno (Frontend)",
            icono: "fa-solid fa-code",
            color: "indigo",
            items: [
                "JavaScript Moderno (ES6+ Async/Await)",
                "HTML5 Semántico & Arquitectura CSS",
                "Tailwind CSS (Diseño Responsivo & Dark Mode)",
                "APIs Nativas del Navegador (IntersectionObserver)",
                "Optimización UI/UX & Accesibilidad",
                "Despliegue Continuo en GitHub Pages"
            ]
        },
        {
            categoria: "Gobierno TI, Auditoría & Operaciones SLA",
            icono: "fa-solid fa-clipboard-check",
            color: "purple",
            items: [
                "Root Cause Analysis (RCA) & Reportes Ejecutivos",
                "Documentación Técnica, Políticas & Security Assessments",
                "Control de Contratos, Garantías & Vendors TI",
                "ITAM & ITSM (Snipe-IT, GLPI, ManageEngine, ServiceNow)",
                "Diagnóstico Avanzado de Red (TCP/IP Suite) & Pentesting Web",
                "Inglés Profesional (B2+) | Francés Básico"
            ]
        }
    ],

    certificados: [
        {
            id: "cert-utez",
            titulo: "Ingeniería en Tecnologías de la Información",
            institucion: "Universidad Tecnológica Emiliano Zapata (UTEZ)",
            anio: "Titulado",
            categoria: "Formación Académica",
            credencialId: "Grado Universitario",
            descripcion: "Formación integral en ingeniería de software, arquitectura de redes, administración de bases de datos, sistemas operativos y gestión de proyectos tecnológicos.",
            url: null
        },
        {
            id: "cert-fortinet-nse3",
            titulo: "Fortinet NSE 3 — Network Security Associate (Product & Architecture)",
            institucion: "Fortinet Training Institute",
            anio: "2023",
            categoria: "Ciberseguridad",
            credencialId: "Folio: cFE0z8Q0Uh",
            descripcion: "Especialización en arquitectura de soluciones Fortinet Security Fabric, defensa perimetral avanzada y protección contra amenazas empresariales.",
            url: "https://training.fortinet.com/mod/customcert/verify_certificate.php"
        },
        {
            id: "cert-fortinet-nse2",
            titulo: "Fortinet NSE 2 — The Evolution of Cybersecurity",
            institucion: "Fortinet Training Institute",
            anio: "2023",
            categoria: "Ciberseguridad",
            credencialId: "Folio: t3gWJMdgzb",
            descripcion: "Análisis del panorama global de ciberamenazas, vectores de ataque modernos y arquitecturas de defensa en profundidad.",
            url: "https://training.fortinet.com/mod/customcert/verify_certificate.php"
        },
        {
            id: "cert-fortinet-nse1",
            titulo: "Fortinet NSE 1 — Information Security Awareness",
            institucion: "Fortinet Training Institute",
            anio: "2023",
            categoria: "Ciberseguridad",
            credencialId: "Folio: P195C79tN",
            descripcion: "Fundamentos de seguridad de la información, gobierno de riesgos, protección de identidad y mitigación de ingeniería social.",
            url: "https://training.fortinet.com/mod/customcert/verify_certificate.php"
        },
        {
            id: "cert-pentesting-web",
            titulo: "Seguridad Ofensiva, Hacking Web & Pentesting",
            institucion: "Udemy Academy (Instr. Víctor G)",
            anio: "2025",
            categoria: "Ciberseguridad",
            credencialId: "UC-fe58fab9-e06f-4faa-ae8f-52a02ce88b8f",
            descripcion: "Auditoría de vulnerabilidades en aplicaciones web (OWASP), pruebas de penetración y endurecimiento de arquitecturas web.",
            url: "https://ude.my/UC-fe58fab9-e06f-4faa-ae8f-52a02ce88b8f"
        },
        {
            id: "cert-kali-linux",
            titulo: "Ethical Hacking & Auditoría de Sistemas en Kali Linux",
            institucion: "Udemy Academy (Instr. Erasmo C. Ortuño)",
            anio: "2025",
            categoria: "Ciberseguridad",
            credencialId: "UC-ef4ca735-bd5c-41cc-9930-5c176121334e",
            descripcion: "Reconocimiento de redes, análisis de superficies de ataque y validación de seguridad en entornos Linux.",
            url: "https://ude.my/UC-ef4ca735-bd5c-41cc-9930-5c176121334e"
        },
        {
            id: "cert-gdata-cyberdefense",
            titulo: "Programa Integral de Ciberdefensa, Cumplimiento & Gestión de Riesgos (10 Módulos)",
            institucion: "G DATA CyberDefense AG Academy (Bochum, Alemania)",
            anio: "2022",
            categoria: "Ciberseguridad",
            credencialId: "G DATA CyberDefense Approved",
            descripcion: "Certificación integral avalada por G DATA CyberDefense AG cubriendo defensa contra Ransomware, Phishing, Malware e Ingeniería Social; gobierno de datos bajo cumplimiento GDPR, clasificación de información, políticas BYOD, trabajo remoto seguro y protección en entornos Cloud.",
            url: null
        },
        {
            id: "cert-aws-cloud",
            titulo: "Fundamentos de Arquitectura Cloud & Servicios en Amazon Web Services (AWS)",
            institucion: "Udemy Academy (Instr. German Hernandez)",
            anio: "2025",
            categoria: "Cloud & Serverless",
            credencialId: "UC-1cbb89d0-0598-45d8-8ded-33a204b57eed",
            descripcion: "Despliegue de infraestructura en la nube, cómputo elástico, almacenamiento, redes virtuales (VPC) y gestión de accesos IAM en AWS.",
            url: "https://ude.my/UC-1cbb89d0-0598-45d8-8ded-33a204b57eed"
        },
        {
            id: "cert-soporte-macos",
            titulo: "Administración y Soporte Técnico en Ecosistemas Apple macOS",
            institucion: "Udemy Academy (Instr. Gabriel Flores)",
            anio: "2025",
            categoria: "Infraestructura & Soporte",
            credencialId: "UC-0f94efdc-4b39-4835-aae1-0a36d2b74613",
            descripcion: "Diagnóstico avanzado, mantenimiento, gestión de dispositivos y resolución de incidencias en entornos corporativos macOS.",
            url: "https://ude.my/UC-0f94efdc-4b39-4835-aae1-0a36d2b74613"
        },
        {
            id: "cert-hardware-laptops",
            titulo: "Ingeniería de Hardware y Diagnóstico Electrónico de Equipos Portátiles",
            institucion: "Udemy Academy (Instr. Allan Montero)",
            anio: "2024",
            categoria: "Infraestructura & Soporte",
            credencialId: "UC-8128c3f3-630d-4c2d-8177-d0f4ae426a80",
            descripcion: "Mantenimiento correctivo/preventivo a nivel componente, diagnóstico físico y recuperación de estaciones de trabajo móviles.",
            url: "https://ude.my/UC-8128c3f3-630d-4c2d-8177-d0f4ae426a80"
        },
        {
            id: "cert-santander-excel",
            titulo: "Analítica de Datos, Modelado Financiero & Inteligencia de Negocio en Excel",
            institucion: "Santander Open Academy",
            anio: "2024",
            categoria: "Datos & Gestión TI",
            credencialId: "Certificado Oficial (8h)",
            descripcion: "Estructuración de datos operativos, tablas dinámicas, funciones avanzadas y análisis cuantitativo para la toma de decisiones ejecutivas.",
            url: null
        }
    ]
};

/**
 * APLICAR ADAPTACIÓN DINÁMICA SEGÚN EL PARÁMETRO ?ref=
 */
(function aplicarPerfilDinamico() {
    const params = new URLSearchParams(window.location.search);
    const refRaw = (params.get('ref') || '').toLowerCase().trim();

    // Buscar coincidencia parcial (ej. ?ref=hyundai o ?ref=hyundai_autoever)
    const claveMatch = Object.keys(PERFILES_VACANTES).find(
        key => key !== 'default' && refRaw.includes(key)
    );

    if (claveMatch) {
        const perfilAdaptado = PERFILES_VACANTES[claveMatch];
        PORTFOLIO_DATA.perfil.titulo = perfilAdaptado.titulo;
        PORTFOLIO_DATA.perfil.subtitulo = perfilAdaptado.subtitulo;
        PORTFOLIO_DATA.perfil.disponibilidad = perfilAdaptado.disponibilidad;
        PORTFOLIO_DATA.perfil.resumen = perfilAdaptado.resumen;

        // Reordenar categorías de habilidades según relevancia para la vacante
        if (Array.isArray(perfilAdaptado.ordenHabilidades)) {
            PORTFOLIO_DATA.habilidades = perfilAdaptado.ordenHabilidades
                .map(idx => PORTFOLIO_DATA.habilidades[idx])
                .filter(Boolean);
        }
    }
})();

/**
 * MOTOR DE TELEMETRÍA SILENCIOSA (SUPABASE)
 */
class TelemetryEngine {
    constructor() {
        this.visitaId = crypto.randomUUID();
        this.ref = this.detectarReferencia();
        this.dispositivo = this.detectarDispositivo();
        this.navegador = this.detectarNavegador();
        this.inicioTimestamp = Date.now();
        this.seccionesVistas = new Set(['Perfil']);
        this.inicializado = false;
    }

    detectarReferencia() {
        const params = new URLSearchParams(window.location.search);
        const refParam = params.get('ref');
        if (refParam && refParam.trim() !== '') {
            return refParam.trim().replace(/[^a-zA-Z0-9_\-. ]/g, '').substring(0, 80);
        }
        return 'Organico / Directo';
    }

    detectarDispositivo() {
        const ua = navigator.userAgent;
        if (/tablet|ipad|playbook|silk/i.test(ua)) return 'Tablet';
        if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated/i.test(ua)) return 'Móvil';
        return 'Escritorio';
    }

    detectarNavegador() {
        const ua = navigator.userAgent;
        if (ua.includes('Edg/')) return 'Microsoft Edge';
        if (ua.includes('Chrome/') && !ua.includes('Edg/')) return 'Google Chrome';
        if (ua.includes('Firefox/')) return 'Mozilla Firefox';
        if (ua.includes('Safari/') && !ua.includes('Chrome/')) return 'Apple Safari';
        return 'Otro';
    }

    async iniciar() {
        const params = new URLSearchParams(window.location.search);
        if (params.get('admin') === 'true') return;

        try {
            const { error } = await supabaseClient
                .from('portfolio_visitas')
                .insert([{
                    id: this.visitaId,
                    ref: this.ref,
                    dispositivo: this.dispositivo,
                    navegador: this.navegador,
                    user_agent: navigator.userAgent.substring(0, 250),
                    duracion_segundos: 1,
                    secciones_vistas: Array.from(this.seccionesVistas)
                }]);

            if (!error) {
                this.inicializado = true;
                this.iniciarObservadorSecciones();
                this.iniciarHeartbeat();
            }
        } catch (err) {
            console.debug('Telemetry standby');
        }
    }

    iniciarObservadorSecciones() {
        const secciones = document.querySelectorAll('section[data-section]');
        if (!secciones.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const nombreSeccion = entry.target.getAttribute('data-section');
                    if (nombreSeccion && !this.seccionesVistas.has(nombreSeccion)) {
                        this.seccionesVistas.add(nombreSeccion);
                        this.registrarEvento('seccion_leida', `Leyó sección: ${nombreSeccion}`);
                        this.sincronizarTiempoYSecciones();
                    }
                }
            });
        }, { threshold: 0.35 });

        secciones.forEach(sec => observer.observe(sec));
    }

    iniciarHeartbeat() {
        setInterval(() => {
            if (document.visibilityState === 'visible') {
                this.sincronizarTiempoYSecciones();
            }
        }, 15000);

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                this.sincronizarTiempoYSecciones();
            }
        });
    }

    async sincronizarTiempoYSecciones() {
        if (!this.inicializado) return;
        const duracionSegundos = Math.max(1, Math.round((Date.now() - this.inicioTimestamp) / 1000));

        try {
            await supabaseClient.rpc('actualizar_telemetria_visita', {
                p_visita_id: this.visitaId,
                p_duracion: duracionSegundos,
                p_secciones: Array.from(this.seccionesVistas)
            });
        } catch (e) {
            // Silencioso
        }
    }

    async registrarEvento(tipoEvento, detalle) {
        if (!this.inicializado) return;
        try {
            await supabaseClient
                .from('portfolio_eventos')
                .insert([{
                    visita_id: this.visitaId,
                    ref: this.ref,
                    tipo_evento: tipoEvento,
                    detalle: detalle.substring(0, 250)
                }]);
        } catch (e) {
            // Silencioso
        }
    }
}

/**
 * SERVICIO DE ADMINISTRACIÓN Y ANALÍTICA (SUPABASE AUTH + RLS)
 */
class AdminAnalyticsService {
    async obtenerSesion() {
        const { data } = await supabaseClient.auth.getSession();
        return data.session;
    }

    async iniciarSesion(email, password) {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        return data;
    }

    async cerrarSesion() {
        await supabaseClient.auth.signOut();
    }

    async cargarAnaliticas() {
        const [visitasRes, eventosRes] = await Promise.all([
            supabaseClient
                .from('portfolio_visitas')
                .select('*')
                .order('creado_en', { ascending: false })
                .limit(200),
            supabaseClient
                .from('portfolio_eventos')
                .select('*')
                .order('creado_en', { ascending: false })
                .limit(200)
        ]);

        if (visitasRes.error) throw visitasRes.error;
        if (eventosRes.error) throw eventosRes.error;

        return {
            visitas: visitasRes.data || [],
            eventos: eventosRes.data || []
        };
    }
}

// Instancias globales disponibles para portfolio-ui.js
window.portfolioCore = {
    data: PORTFOLIO_DATA,
    telemetry: new TelemetryEngine(),
    admin: new AdminAnalyticsService()
};
