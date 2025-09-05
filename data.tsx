import { BookText, CodeSquare, HomeIcon, UserRound, Linkedin, Instagram, Rss, Twitch, Youtube, Crop, Pencil, Computer, Book, Rocket, Speech, QrCode } from "lucide-react";

export const socialNetworks = [

    {
        id: 2,
        logo: <Linkedin size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 3,
        logo: <Rss size={30} strokeWidth={1} />,
        src: "#!",
    },

    {
        id: 4,
        logo: <Instagram size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 5,
        logo: <QrCode size={30} strokeWidth={1} />,

            src: "#!",
    },
    {
        id: 6,
        logo: <Twitch size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 7,
        logo: <Youtube size={30} strokeWidth={1} />,
        src: "#!",
    },
];

export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
    {
        id: 5,
        title: "Home",
        icon: <Speech size={25} color="#fff" strokeWidth={1} />,
        link: "/testimonials",
    },
];

export const dataAboutPage = [
    {
        id: 1,
        title: "Frontend Developer",
        subtitle: "Creative Solutions",
        description: "Colabora con un equipo dinámico para desarrollar interfaces de usuario atractivas y funcionales que impulsen el éxito de las empresas en el mundo digital.",
        date: "Nov 2025 ",
    },
    {
        id: 2,
        title: "Analista de Proyectos",
        subtitle: "Innovatech Labs",
        description: "nuestro equipo como analista de proyectos desempeña un papel clave en la planificación, coordinación y ejecución exitosa de iniciativas tecnológicas innovadoras.",
        date: "May 2024",
    },
    {
        id: 3,
        title: "Arquitectura de datos",
        subtitle: "ALL DATA Solutions",
        description: "Como arquitecto de datos, diseño y gestiono infraestructuras de datos robustas y escalables que permiten a las organizaciones aprovechar al máximo su información para tomar decisiones estratégicas basadas en datos.",
        date: "Ago 2022",
    },
    {
        id: 4,
        title: "Práctica de Grado",
        subtitle: "league Inc.",
        description: "Durante mis prácticas de grado en League Inc., tuve la oportunidad de aplicar mis conocimientos académicos en un entorno profesional, contribuyendo al desarrollo de proyectos innovadores y adquiriendo experiencia práctica en el campo de la tecnología.",
        date: "Mar 2021",
    },
]

export const dataCounter = [
    {
        id: 0,
        endCounter: 4,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 4,
        endCounter: 80,
        text: "Clientes satisfechos",
        lineRight: true,
        lineRightMobile: false,
    },

];

export const serviceData = [
    {
        icon: <Crop />,
        title: "arquitectura de datos",
        description: "Diseño y gestión de infraestructuras de datos robustas y escalables ",
    },
    {
        icon: <Pencil />,
        title: "Diseño web",
        description: "Diseño creativo y profesional de interfaces web intuitivas y atractivas, centradas en la experiencia del usuario",
    },
    {
        icon: <Computer />,
        title: "Desarrollo web",
        description: "Diseño y desarrollo de sitios web a medida, adaptados a tus necesidades",
    },
    {
        icon: <Book />,
        title: "Copywriting",
        description: "Creación de contenido persuasivo y atractivo que capta la atención de tu audiencia",
    },
    {
        icon: <Rocket />,
        title: "SEO",
        description: "Optimización de tu presencia en línea mediante estrategias de SEO avanzadas, ",
    },
];

export const dataPortfolio = [
    {
        id: 1,
        title: "Data estructures",
        image: "/work-12.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 2,
        title: "IOT Solutions",
        image: "/work-10.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 3,
        title: "Estrategias Web",
        image: "/work-11.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 4,
        title: "Datos seguros",
        image: "/work-13.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
];

export const dataTestimonials = [
    {
        id: 1,
        name: "Fernando Campos",
        description:
            "¡Increíble plataforma! Los testimonios aquí son genuinos y me han ayudado a tomar decisiones informadas. ¡Altamente recomendado!",
        imageUrl: "/profile1.png",
    },
    {
        id: 2,
        name: "Luciana Rojas",
        description:
            "Me encanta la variedad de testimonios disponibles en esta página. Es inspirador ver cómo otras personas han superado desafíos similares a los míos. ¡Gracias por esta invaluable fuente de motivación!",
        imageUrl: "/profile2.png",
    },
    {
        id: 3,
        name: "Claudio Contreras",
        description:
            "Excelente recurso para obtener opiniones auténticas sobre diferentes productos y servicios. Me ha ayudado mucho en mis compras en línea. ¡Bravo por este sitio!",
        imageUrl: "/profile3.png",
    },
    {
        id: 4,
        name: "Felipe Gutierrez",
        description:
            "¡Qué descubrimiento tan fantástico! Los testimonios aquí son honestos y detallados. Me siento más seguro al tomar decisiones después de leer las experiencias compartidas por otros usuarios.",
        imageUrl: "/profile4.png",
    },
    {
        id: 5,
        name: "Johana Smith",
        description:
            "Una joya en la web. Los testimonios son fáciles de encontrar y están bien organizados. ¡Definitivamente mi destino número uno cuando necesito referencias confiables!",
        imageUrl: "/profile5.png",
    },
    {
        id: 6,
        name: "Antonio Martínez",
        description:
            "¡Fantástico recurso para aquellos que buscan validación antes de tomar decisiones importantes! Los testimonios aquí son veraces y realmente útiles. ¡Gracias por simplificar mi proceso de toma de decisiones!",
        imageUrl: "/profile6.png",
    },
];