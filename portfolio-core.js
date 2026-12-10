/**
 * portfolio-core.js
 * Capa de Datos Multi-Perfil (Local + Supabase), Motor ATS Real, Telemetría y Analítica.
 */

const SUPABASE_CONFIG = {
    url: 'https://idfihnsusdaicekzgqwa.supabase.co',
    anonKey: 'sb_publishable_dTEb5RjRayaUMy7ZWtxTkg_7RW86Ht_'
};

const supabaseClient = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

/**
 * DATOS BASE MAESTROS DEL PORTAFOLIO (Emmanuel Luna Yáñez)
 */
const BASE_PORTFOLIO_DATA = {
    perfil: {
        nombre: "Emmanuel Luna Yáñez",
        titulo: "Arquitecto de Infraestructura TI, Ciberseguridad & Soluciones Serverless",
        subtitulo: "Especialista en Alta Disponibilidad (24/7), Seguridad Zero-Trust, Lógica de Negocio e Ingeniería Asistida por IA",
        disponibilidad: "Disponible para roles de Liderazgo Técnico, Arquitectura TI & Desarrollo de Soluciones",
        ubicacion: "Morelos, México (Disponibilidad Híbrida / Remota)",
        resumen: "Ingeniero en Tecnologías de la Información con más de 7 años de trayectoria liderando ecosistemas críticos de misión empresarial y manufactura continua. Combino una sólida base en arquitectura de infraestructura híbrida, virtualización de alto rendimiento, redes segmentadas y ciberdefensa perimetral (Zero-Trust / EDR), con el diseño de aplicaciones web serverless modernas, modelado relacional en PostgreSQL y automatización inteligente asistida por IA. Enfocado en traducir reglas complejas de negocio en sistemas resilientes, seguros y de cero tiempos muertos.",
        contacto: {
            email: "emmans0621@gmail.com",
            telefono: "+52 777 615 7529",
            linkedin: "https://www.linkedin.com/in/emmanuel-luna-yanez",
            github: "https://github.com/emmans5917-star"
        },
        metricas: [
            { valor: "+7 Años", etiqueta: "Continuidad Operativa 24/7" },
            { valor: "0 Paros", etiqueta: "En Migraciones Críticas" },
            { valor: "Zero-Trust", etiqueta: "Ciberdefensa & SD-WAN" },
            { valor: "Serverless", etiqueta: "PostgreSQL + RLS + IA" }
        ]
    },

    experiencia: [
        {
            id: "exp-lavin",
            puesto: "Coordinador de Arquitectura de Infraestructura, Ciberseguridad y Operaciones TI",
            empresa: "Industrias Lavin de México",
            periodo: "Agosto 2022 – Actualidad",
            ubicacion: "Jiutepec, Morelos",
            modalidad: "Liderazgo de Área",
            resumen: "Dirección estratégica de la infraestructura tecnológica corporativa, gobierno de identidad, ciberdefensa perimetral y continuidad de negocio para operaciones empresariales.",
            responsabilidades: [
                "Arquitectura de Virtualización y Gobierno de Identidad: Diseño y administración de clústeres virtualizados sobre VMware ESXi y Windows Server (2019/2022), orquestando identidades híbridas con Active Directory, Microsoft Entra ID, GPO, DNS, DHCP y granjas RDS.",
                "Ingeniería de Resiliencia y Recuperación ante Desastres (DRP): Implementación de estrategias inmutables de respaldo y replicación mediante Veeam Backup & Replication, garantizando el cumplimiento estricto de métricas RPO y RTO.",
                "Ciberseguridad Perimetral, SD-WAN y Endpoint Detection (EDR): Arquitectura de redes empresariales multimarca (Cisco, Meraki, Ubiquiti, Omada) protegidas mediante políticas avanzadas en FortiGate (SD-WAN, VPN IPsec/SSL, ZTNA) y protección autónoma de endpoints con CrowdStrike Falcon y SentinelOne.",
                "Continuidad de ERP e Inteligencia de Negocio: Aseguramiento de disponibilidad, mantenimiento e integridad de bases de datos SQL para SAP Business One y supervisión de flujos de datos en Retail Link para la toma de decisiones ejecutivas.",
                "Gobierno TI, FinOps y Gestión de Activos (ITAM): Liderazgo de proyectos tecnológicos, negociación de SLAs con carriers y proveedores cloud, administración de ecosistema Microsoft 365 y trazabilidad de activos con Snipe-IT."
            ],
            logros: [
                "Ejecución exitosa del proyecto de renovación tecnológica integral de infraestructura crítica (+5 años de antigüedad) logrando 0 minutos de inactividad operativa.",
                "Consolidación estratégica de servicios de hosting bajo un esquema unificado, optimizando costos operativos y mejorando los tiempos de respuesta de soporte.",
                "Incremento sustancial en el cumplimiento de SLAs internos mediante reingeniería de reglas de firewall FortiGate y automatización de atención de incidentes."
            ]
        },
        {
            id: "exp-aguila-analista",
            puesto: "Especialista de Infraestructura Crítica y Operaciones de Manufactura 24/7",
            empresa: "Aguila Ammunition",
            periodo: "Mayo 2020 – Junio 2022",
            ubicacion: "Ahuatepec, Morelos",
            modalidad: "Entorno Industrial 24/7",
            resumen: "Aseguramiento de conectividad industrial, segmentación de redes y soporte a sistemas core de producción continua.",
            responsabilidades: [
                "Ingeniería de Redes Segmentadas y Seguridad Perimetral: Configuración de switching administrable, micro-segmentación mediante VLANs, monitoreo avanzado TCP/IP y administración de firewalls FortiGate y SonicWall.",
                "Soporte a Sistemas Misión Crítica en Planta: Garantía de disponibilidad 24/7 en terminales industriales y enlaces de líneas de producción de alta demanda.",
                "Respaldo Cloud y Soporte ERP/BI: Automatización de respaldos en la nube con Carbonite y administración de consultas y clientes Oracle BI Discoverer para áreas de ingeniería y finanzas."
            ],
            logros: [
                "Migración y modernización masiva de sistemas operativos en estaciones críticas de manufactura sin interrumpir las líneas de producción.",
                "Reestructuración integral de la topología de cableado estructurado en múltiples naves industriales, eliminando cuellos de botella en la red."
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
                "Migración de telefonía analógica hacia arquitectura de comunicaciones unificadas Cisco VoIP, desplegando y configurando 150 terminales IP.",
                "Certificación de nodos de red, tendido de cableado estructurado y habilitación de enlaces tácticos de alta disponibilidad para auditorías e inventarios."
            ],
            logros: [
                "Transición limpia de 150 extensiones a telefonía IP Cisco, modernizando la comunicación interna de toda la planta."
            ]
        }
    ],

    proyectos: [
        {
            id: "proj-finanzasmx",
            destacado: true,
            titulo: "FinanzasMX — Plataforma Serverless de Inteligencia Financiera",
            categoria: "Arquitectura Full-Stack Serverless & FinTech",
            resumen: "Aplicación web progresiva de grado productivo diseñada para el control estratégico de líneas de crédito, proyección automatizada de fechas de corte/pago, amortización de Meses Sin Intereses (MSI) y optimización de liquidez personal.",
            stack: ["PostgreSQL", "Supabase Auth", "Row Level Security (RLS)", "JavaScript ES6+ (POO)", "Tailwind CSS", "IA-Assisted Engineering"],
            arquitectura: "Arquitectura 100% Serverless orientada a eventos y programación orientada a objetos en el cliente. Implementa aislamiento estricto de datos multi-usuario mediante políticas RLS nativas en PostgreSQL y autenticación basada en JWT.",
            caracteristicas: [
                "Motor de cálculo financiero dinámico para ciclos de facturación, fechas límite de pago y capacidad de endeudamiento.",
                "Seguridad de grado bancario a nivel de fila (RLS) en PostgreSQL que impide el acceso cruzado entre cuentas.",
                "Interfaz analítica responsiva con proyección de flujo de efectivo mensual."
            ],
            demoUrl: "https://github.com/emmans5917-star",
            repoUrl: "https://github.com/emmans5917-star"
        },
        {
            id: "proj-renovacion-site",
            destacado: false,
            titulo: "Modernización de Datacenter Híbrido & Ciberdefensa Zero-Trust",
            categoria: "Arquitectura de Infraestructura & Ciberseguridad",
            resumen: "Renovación completa de servidores físicos/virtuales, segmentación de red y despliegue de políticas Zero-Trust en entorno empresarial sin interrupción operativa.",
            stack: ["VMware ESXi", "Windows Server 2022", "FortiGate SD-WAN", "Veeam Backup", "CrowdStrike Falcon", "Entra ID"],
            arquitectura: "Topología redundante con hipervisores ESXi, controladores de dominio replicados, políticas de respaldo inmutables 3-2-1 y firewall perimetral con inspección profunda de paquetes y túneles IPsec/ZTNA.",
            caracteristicas: [
                "Migración en caliente logrando 0% de afectación a la operación diaria.",
                "Reducción drástica de superficie de ataque mediante Windows Hardening y EDR.",
                "Planes de recuperación ante desastres (DRP) auditables con RTO optimizado."
            ],
            demoUrl: null,
            repoUrl: null
        },
        {
            id: "proj-telemetria-cv",
            destacado: false,
            titulo: "Portafolio Multi-Perfil con Motor ATS & Telemetría en Tiempo Real",
            categoria: "Ingeniería Frontend & Cloud Telemetry",
            resumen: "Sistema de marca personal adaptable dinámicamente por vacante (?ref=empresa), analizador de compatibilidad ATS y rastreo silencioso de engagement.",
            stack: ["HTML5 Semántico", "Vanilla JS Modular", "Supabase RPC", "PostgreSQL", "Tailwind CSS"],
            arquitectura: "Separación estricta entre capa de datos/telemetría (core) y renderizado reactivo (UI). Utiliza funciones PostgreSQL SECURITY DEFINER para telemetría anónima controlada.",
            caracteristicas: [
                "Adaptación profunda de experiencia, métricas y habilidades según el parámetro URL (?ref=).",
                "Medición real de lectura por sección y bitácora cronológica de eventos.",
                "Generación limpia de versión imprimible en PDF mediante hojas de estilo @media print."
            ],
            demoUrl: "#perfil",
            repoUrl: "https://github.com/emmans5917-star"
        },
        {
            id: "proj-voip-industrial",
            destacado: false,
            titulo: "Despliegue de Comunicaciones Unificadas Cisco VoIP & Segmentación VLAN",
            categoria: "Telecomunicaciones & Redes Industriales",
            resumen: "Sustitución de infraestructura telefónica analógica legada por ecosistema VoIP empresarial y reingeniería de red en naves de manufactura.",
            stack: ["Cisco VoIP", "Switching L2/L3", "VLANs", "QoS", "Cableado Estructurado"],
            arquitectura: "Segmentación lógica de tráfico de voz y datos mediante VLANs dedicadas y políticas de Calidad de Servicio (QoS) para garantizar claridad de audio en entornos industriales de alta densidad.",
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
            categoria: "Ciberseguridad, Redes & Cloud Híbrido",
            icono: "fa-solid fa-shield-halved",
            items: [
                "FortiGate (SD-WAN, VPN IPsec/SSL, ZTNA)",
                "EDR Corporativo (CrowdStrike Falcon, SentinelOne)",
                "VMware ESXi & Windows Server (2016–2022)",
                "Active Directory, Microsoft Entra ID & Hardening",
                "Switching L2/L3, VLANs, Cisco Meraki & Ubiquiti",
                "Veeam Backup & Replication (RPO/RTO)"
            ]
        },
        {
            categoria: "Backend, Bases de Datos & Serverless",
            icono: "fa-solid fa-database",
            items: [
                "PostgreSQL & SQL Server (Consultas y Optimización)",
                "Supabase (BaaS, Auth JWT, RPC Functions)",
                "Seguridad a Nivel de Fila (Row Level Security - RLS)",
                "APIs RESTful & Arquitectura Cloud-Native",
                "Microsoft 365 Admin & Automatización",
                "Analítica Operativa (Retail Link / Power BI)"
            ]
        },
        {
            categoria: "Desarrollo Web Moderno (Frontend)",
            icono: "fa-solid fa-code",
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
            categoria: "Gobierno TI, Auditoría & Herramientas",
            icono: "fa-solid fa-microchip",
            items: [
                "Desarrollo Acelerado & Arquitectura con LLMs",
                "Root Cause Analysis (RCA) & Documentación Técnica",
                "Git & Control de Versiones (GitHub)",
                "ITAM & ITSM (Snipe-IT, GLPI, ManageEngine, ServiceNow)",
                "Diagnóstico Avanzado de Red (TCP/IP Suite)",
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
 * MOTOR ATS INTELIGENTE
 * Analiza cualquier vacante, calcula % de compatibilidad y genera la configuración completa del CV.
 */
class ATSCompatibilityEngine {
    constructor() {
        this.catalogoHabilidades = [
            { keyword: "vmware", label: "VMware (ESXi / vCenter)", dominio: "Infraestructura", core: true },
            { keyword: "esxi", label: "VMware ESXi", dominio: "Infraestructura", core: true },
            { keyword: "vcenter", label: "VMware vCenter", dominio: "Infraestructura", core: true },
            { keyword: "vxrail", label: "Dell VxRail Manager & Hiperconvergencia (HCI)", dominio: "Infraestructura", core: false },
            { keyword: "vsan", label: "Almacenamiento vSAN / SAN", dominio: "Infraestructura", core: false },
            { keyword: "nas", label: "Almacenamiento NAS & Respaldos", dominio: "Infraestructura", core: true },
            { keyword: "windows", label: "Windows Server (2016–2022) & Hardening", dominio: "Sistemas", core: true },
            { keyword: "linux", label: "Sistemas Linux (RHEL / Rocky / Kali)", dominio: "Sistemas", core: true },
            { keyword: "red hat", label: "Red Hat Enterprise Linux (RHEL)", dominio: "Sistemas", core: false },
            { keyword: "ansible", label: "Automatización con Ansible (Playbooks YAML)", dominio: "Automatización", core: false },
            { keyword: "powershell", label: "Scripting & Automatización PowerShell", dominio: "Automatización", core: false },
            { keyword: "active directory", label: "Active Directory, GPO, DNS, DHCP & DC", dominio: "Identidad", core: true },
            { keyword: "entra id", label: "Microsoft Entra ID (Azure AD)", dominio: "Identidad", core: true },
            { keyword: "fortinet", label: "Firewalls Fortinet / FortiGate (NGFW, VPN, SD-WAN)", dominio: "Ciberseguridad", core: true },
            { keyword: "fortigate", label: "FortiGate NGFW / ZTNA", dominio: "Ciberseguridad", core: true },
            { keyword: "vpn", label: "Túneles VPN IPsec / SSL & Acceso Remoto", dominio: "Ciberseguridad", core: true },
            { keyword: "dlp", label: "Prevención de Pérdida de Datos (DLP)", dominio: "Ciberseguridad", core: false },
            { keyword: "edr", label: "EDR Corporativo (CrowdStrike Falcon / SentinelOne)", dominio: "Ciberseguridad", core: true },
            { keyword: "cisco", label: "Redes Cisco (Switching, Routing, VoIP)", dominio: "Redes", core: true },
            { keyword: "meraki", label: "Cisco Meraki (Switches & Access Points)", dominio: "Redes", core: true },
            { keyword: "vlan", label: "Segmentación de Redes por VLANs", dominio: "Redes", core: true },
            { keyword: "voip", label: "Telefonía Empresarial VoIP", dominio: "Redes", core: true },
            { keyword: "veeam", label: "Veeam Backup & Replication", dominio: "Continuidad", core: true },
            { keyword: "drp", label: "Planes de Recuperación ante Desastres (DRP / BCP)", dominio: "Continuidad", core: true },
            { keyword: "bcp", label: "Business Continuity Plan (BCP)", dominio: "Continuidad", core: true },
            { keyword: "ups", label: "Administración de Site / Centros de Cómputo & UPS", dominio: "Infraestructura", core: true },
            { keyword: "sla", label: "Gestión de Incidentes & Cumplimiento de SLAs", dominio: "Gobierno", core: true },
            { keyword: "noc", label: "Coordinación Operativa con NOC / SOC", dominio: "Gobierno", core: true },
            { keyword: "soc", label: "Operaciones de Seguridad (SOC) & Respuesta", dominio: "Ciberseguridad", core: true },
            { keyword: "iso 27001", label: "Marcos de Seguridad ISO 27001", dominio: "Auditoría", core: false },
            { keyword: "tisax", label: "Estándar Automotriz TISAX & Evidencias de Auditoría", dominio: "Auditoría", core: false },
            { keyword: "sql", label: "Bases de Datos SQL / PostgreSQL", dominio: "Datos", core: true },
            { keyword: "postgresql", label: "PostgreSQL & Row Level Security (RLS)", dominio: "Datos", core: true },
            { keyword: "aws", label: "Amazon Web Services (AWS Cloud)", dominio: "Cloud", core: true },
            { keyword: "sap", label: "Soporte e Integración ERP (SAP Business One)", dominio: "ERP", core: true }
        ];
    }

analizarYGenerarPerfil(empresa, slug, textoOferta) {
        const lower = textoOferta.toLowerCase();
        const presentes = [];
        const faltantes = [];
        const vistas = new Set();

        this.catalogoHabilidades.forEach(item => {
            if (lower.includes(item.keyword) && !vistas.has(item.label)) {
                vistas.add(item.label);
                if (item.core) {
                    presentes.push(item);
                } else {
                    faltantes.push(item);
                }
            }
        });

        const total = presentes.length + faltantes.length;
        const score = total > 0
            ? Math.min(98, Math.round(((presentes.length + (faltantes.length * 0.45)) / total) * 100))
            : 88;

        const esSeguridad = (lower.includes('security') || lower.includes('seguridad') || lower.includes('soc') || lower.includes('fortinet')) && !lower.includes('meraki');
        const esDesarrollo = lower.includes('developer') || lower.includes('desarrollador') || lower.includes('fullstack') || lower.includes('postgresql');

        // Títulos 100% naturales sin mencionar la empresa objetivo
        let tituloGenerado = "Coordinador de Infraestructura TI, Redes & Seguridad";
        let proyectoEstrellaId = "proj-renovacion-site";
        let metricasNaturales = [
            { valor: "+7 Años", etiqueta: "Infraestructura & Redes 24/7" },
            { valor: "0 Paros", etiqueta: "En Migraciones Críticas" },
            { valor: "VMware + FortiGate", etiqueta: "Redes & Ciberdefensa" },
            { valor: "SLAs & DRP", etiqueta: "Continuidad Operativa" }
        ];

        if (esDesarrollo) {
            tituloGenerado = "Full-Stack Serverless Architect & Cloud Security Engineer";
            proyectoEstrellaId = "proj-finanzasmx";
            metricasNaturales = [
                { valor: "+7 Años", etiqueta: "Ingeniería TI & Arquitectura" },
                { valor: "PostgreSQL", etiqueta: "Seguridad RLS & JWT" },
                { valor: "Serverless", etiqueta: "Desarrollo Web & IA" },
                { valor: "0 Paros", etiqueta: "Despliegues Críticos" }
            ];
        } else if (esSeguridad) {
            tituloGenerado = "IT Security Sr. Specialist & Network Security Architect";
            proyectoEstrellaId = "proj-renovacion-site";
            metricasNaturales = [
                { valor: "+7 Años", etiqueta: "Seguridad & Redes 24/7" },
                { valor: "NSE 1-3", etiqueta: "FortiGate NGFW & VPN" },
                { valor: "EDR + Hardening", etiqueta: "CrowdStrike & SentinelOne" },
                { valor: "RCA & SLAs", etiqueta: "Gobierno & Continuidad" }
            ];
        }

        const topKeywords = presentes.slice(0, 6).map(p => p.label.split('(')[0].trim()).join(', ');
        const subtituloGenerado = topKeywords
            ? `Especialista en ${topKeywords} • Continuidad Operativa 24/7`
            : "VMware ESXi, Redes Cisco/Meraki, Fortinet NGFW, Veeam DRP/BCP & Gobierno TI";

        const resumenGenerado = `Ingeniero en Tecnologías de la Información con más de 7 años de trayectoria liderando operaciones críticas de misión empresarial y manufactura continua 24/7. Experiencia comprobada en ${topKeywords || 'infraestructura híbrida, redes segmentadas, ciberseguridad perimetral y continuidad operativa'}, gestión de proyectos tecnológicos, análisis de causa raíz (RCA), cumplimiento estricto de SLAs y coordinación con proveedores y equipos especializados.`;

        const habilidadesBase = faltantes.map(f => `${f.label} (Fundamentos / Nivel Base)`);

        const experienciaOverrides = {
            "exp-lavin": {
                puesto: tituloGenerado,
                resumen: "Liderazgo integral de operaciones TI, arquitectura de red, ciberseguridad perimetral y continuidad operativa en entornos empresariales.",
                responsabilidades: [
                    "Arquitectura y Operación Core: Administración de servidores físicos y virtuales (VMware ESXi, Windows Server, Linux), gobierno de identidades (Active Directory, Entra ID, DNS, DHCP) y supervisión de Site / UPS.",
                    "Seguridad Perimetral y Redes: Gestión de firewalls Fortinet (reglas, VPN IPsec/SSL, SD-WAN), redes Cisco/Meraki, VLANs y protección EDR (CrowdStrike Falcon, SentinelOne).",
                    "Continuidad de Negocio (Veeam DRP / BCP): Ejecución y monitoreo de respaldos empresariales, almacenamiento NAS y pruebas periódicas de recuperación ante desastres.",
                    "Gestión de Incidentes, SLAs y Auditorías: Atención de incidencias bajo SLAs estrictos, análisis de causa raíz (RCA), coordinación con proveedores y levantamiento de evidencias técnicas."
                ]
            }
        };

        return {
            slug: slug || empresa.toLowerCase().replace(/[^a-z0-9]/g, '_'),
            empresa, // Solo se usa internamente en tu panel admin, nunca se muestra al reclutador
            score_ats: score, // Solo visible en tu panel admin
            titulo: tituloGenerado,
            subtitulo: subtituloGenerado,
            disponibilidad: "Disponible para roles de Liderazgo Técnico, Seguridad & Arquitectura TI",
            resumen: resumenGenerado,
            metricas: metricasNaturales,
            proyecto_estrella_id: proyectoEstrellaId,
            experiencia_overrides: experienciaOverrides,
            habilidades_base: habilidadesBase,
            orden_habilidades: esDesarrollo ? [0, 2, 3, 1, 4] : [1, 4, 0, 2, 3],
            presentes: presentes.map(p => p.label),
            faltantes: faltantes.map(f => f.label)
        };
    }
}

/**
 * GESTOR DE DATOS DEL PORTAFOLIO (Aplica perfiles desde Supabase o LocalStorage)
 */
class PortfolioManager {
    constructor() {
        this.data = JSON.parse(JSON.stringify(BASE_PORTFOLIO_DATA));
        this.atsEngine = new ATSCompatibilityEngine();
        this.perfilActivoSlug = 'default';
    }

    async inicializarPerfilDesdeURL() {
        const params = new URLSearchParams(window.location.search);
        const refRaw = (params.get('ref') || '').toLowerCase().trim();
        if (!refRaw) return;

        try {
            // 1. Buscar si existe un perfil adaptado en Supabase para ese ?ref=
            const { data, error } = await supabaseClient
                .from('portfolio_perfiles')
                .select('*')
                .eq('slug', refRaw)
                .maybeSingle();

            if (!error && data) {
                this.aplicarConfiguracionPerfil(data);
                return;
            }
        } catch (e) {
            console.debug('Fallback to local profile check');
        }

        // 2. Fallback: revisar si hay vista previa local recién generada en sessionStorage
        const localDraft = sessionStorage.getItem(`ats_draft_${refRaw}`);
        if (localDraft) {
            this.aplicarConfiguracionPerfil(JSON.parse(localDraft));
        }
    }

    aplicarConfiguracionPerfil(cfg) {
        this.perfilActivoSlug = cfg.slug;
        this.data = JSON.parse(JSON.stringify(BASE_PORTFOLIO_DATA));

        this.data.perfil.titulo = cfg.titulo;
        this.data.perfil.subtitulo = cfg.subtitulo;
        this.data.perfil.disponibilidad = cfg.disponibilidad;
        this.data.perfil.resumen = cfg.resumen;
        if (cfg.metricas) this.data.perfil.metricas = cfg.metricas;

        if (cfg.proyecto_estrella_id) {
            this.data.proyectos.forEach(p => {
                p.destacado = (p.id === cfg.proyecto_estrella_id);
            });
            this.data.proyectos.sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0));
        }

        if (cfg.experiencia_overrides) {
            this.data.experiencia.forEach(exp => {
                if (cfg.experiencia_overrides[exp.id]) {
                    Object.assign(exp, cfg.experiencia_overrides[exp.id]);
                }
            });
        }

        if (Array.isArray(cfg.orden_habilidades)) {
            this.data.habilidades = cfg.orden_habilidades
                .map(idx => this.data.habilidades[idx])
                .filter(Boolean);
        }

        if (Array.isArray(cfg.habilidades_base) && cfg.habilidades_base.length > 0) {
            this.data.habilidades.splice(1, 0, {
                categoria: "Automatización, Marcos & Tecnologías Complementarias",
                icono: "fa-solid fa-layer-group",
                items: cfg.habilidades_base
            });
        }
    }
}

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
        } catch (e) {}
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
        } catch (e) {}
    }
}

/**
 * SERVICIO DE ADMINISTRACIÓN, ANALÍTICA Y PUBLICACIÓN DE PERFILES ATS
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

    async guardarPerfilATS(perfilObj) {
        const payload = {
            slug: perfilObj.slug,
            empresa: perfilObj.empresa,
            score_ats: perfilObj.score_ats,
            titulo: perfilObj.titulo,
            subtitulo: perfilObj.subtitulo,
            disponibilidad: perfilObj.disponibilidad,
            resumen: perfilObj.resumen,
            metricas: perfilObj.metricas,
            proyecto_estrella_id: perfilObj.proyecto_estrella_id,
            experiencia_overrides: perfilObj.experiencia_overrides,
            habilidades_base: perfilObj.habilidades_base,
            orden_habilidades: perfilObj.orden_habilidades
        };

        const { error } = await supabaseClient
            .from('portfolio_perfiles')
            .upsert([payload], { onConflict: 'slug' });

        if (error) throw error;
        return payload;
    }

    async listarPerfilesATS() {
        const { data, error } = await supabaseClient
            .from('portfolio_perfiles')
            .select('*')
            .order('creado_en', { ascending: false });

        if (error) return [];
        return data || [];
    }

    async eliminarPerfilATS(slug) {
        const { error } = await supabaseClient
            .from('portfolio_perfiles')
            .delete()
            .eq('slug', slug);
        if (error) throw error;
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

window.portfolioCore = {
    manager: new PortfolioManager(),
    telemetry: new TelemetryEngine(),
    admin: new AdminAnalyticsService()
};
