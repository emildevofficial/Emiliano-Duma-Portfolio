import studentImg from './assets/student-mgmt.png';
import rbImg from './assets/routebooker.png';

export const PROFILE = {
    name: "Emiliano Duma",
    title: "Fullstack Developer",
    location: "Tirana, Albania",
    email: "devemilianoops@gmail.com",
    github: "https://github.com/emildevofficial",
    linkedin: "https://www.linkedin.com/in/emiliano-duma-8a7213285",
    summary: "I'm a motivated Fullstack Developer with hands-on experience in Laravel (PHP), MySQL, and REST API development. I focus on building scalable backend systems, designing efficient databases, and creating seamless user experiences. I'm dedicated to clean code practices and continuous learning in the JavaScript and PHP ecosystems.",
    skills: {
        backend: ["PHP", "Laravel", "REST APIs", "Laravel Sanctum", "Node.js (Learning)"],
        frontend: ["HTML5", "CSS3", "JavaScript", "React (Learning)"],
        database: ["MySQL", "phpMyAdmin"],
        tools: ["Git", "GitHub", "VS Code", "Composer", "Laravel Artisan", "Git CLI"]
    },
    experience: [
        {
            role: "Backend Developer",
            company: "Future Block Group",
            period: "April 2025 – September 2025",
            points: [
                "Built and maintained backend systems using Laravel (PHP) and MySQL.",
                "Implemented REST APIs with validation, authentication, and clean code structure.",
                "Developed UI components using HTML, CSS, and JavaScript.",
                "Optimized MySQL queries and improved backend performance.",
                "Handled debugging, documentation, and testing tasks.",
                "Collaborated with a development team using Git and GitHub workflows."
            ]
        }
    ],
    projects: [
        {
            title: "RouteBooker",
            subtitle: "Appointment & Business Management System",
            tech: "Laravel + MySQL",
            image: rbImg,
            description: "SaaS-style management platform for services, clients, and bookings. Includes authentication, CRUD operations, analytics, and dashboards. Modern UI built with Tailwind and Bootstrap.",
            links: { github: "https://github.com/emildevofficial/RouteBooker" }
        },
        {
            title: "Student Management API",
            subtitle: "Laravel REST API & Frontend",
            tech: "Laravel + MySQL + Sanctum",
            image: studentImg,
            description: "CRUD API to manage students, classes, and performance records. Relational MySQL database with structured schema. Authentication using Laravel Sanctum.",
            links: { github: "https://github.com/emildevofficial/StudentManagementAPI" }
        },
        {
            title: "Booking System API",
            subtitle: "Laravel REST API",
            tech: "Laravel + MySQL + Sanctum",
            description: "Endpoints for businesses, services, clients, and appointments. Secure authentication with Laravel Sanctum. Fully validated, error-handled API responses.",
            links: { github: "https://github.com/emildevofficial/BookingSystemAPI" }
        }
    ]
};
