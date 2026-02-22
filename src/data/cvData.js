import certImage from '../assets/certificate.png';

export const cvData = {
    personalInfo: {
        name: "Manoj Madushanka",
        title: "Full Stack Senior Software Engineer",
        email: "devmanojmadushanka@gmail.com",
        phone: "(+94) 71 5147270",
        location: "Colombo, Sri Lanka",
        linkedin: "linkedin.com/in/manoj-madushanka",
        github: "github.com/manoj1995madushanka",
        about: "Senior Software Engineer with 5+ years of experience delivering high-quality enterprise software in the Travel, Restaurant and HealthTech domains using Java, Spring Boot, and AWS. A natural leader adept at solving complex problems, mentoring teams, and managing stakeholder communication within Agile environments. Actively expanding expertise in Artificial Intelligence, having completed specialized coursework and projects involving n8n automation, Hugging Face, LangGraph, CrewAI, and MCP to build intelligent, agentic workflows and automated solutions."
    },
    experience: [
        {
            company: "Cloud Solutions International",
            location: "Colombo, Sri Lanka",
            role: "Senior Software Engineer",
            period: "September 2025 – Present",
            description: "Contribute to the development of Vida 4.0, a comprehensive healthcare platform serving the UAE market.",
            achievements: [
                "Key member of the Billing and Admin team contributing to Vida 4.0.",
                "Leading end-to-end implementation of the Outward Referral feature, enabling patients to access medical services across any branch within a hospital group."
            ]
        },
        {
            company: "Mad Mobile LK",
            location: "Colombo, Sri Lanka",
            role: "Senior Software Engineer",
            period: "April 2023 – August 2025",
            description: "Drove key feature development for the CAKE Point Of Sale (POS) system, trusted by over 4,000 restaurants.",
            achievements: [
                "Optimized a critical data migration tool, boosting performance by 60% through advanced thread pooling and ETL enhancements.",
                "Architected and implemented a customer ingestion tool for the CAKE Loyalty platform using Java 21 features.",
                "Enhanced stock management ('86ing') feature for universal inventory synchronization across POS, KIOSK, OLO, and Admin Dashboard.",
                "Implemented Email Marketing Campaign Feature end-to-end (NoSQL design, two microservices, React frontend with image cropper).",
                "Engineered full-stack Activity Log feature from API spec to React UI.",
                "Optimized production issue resolution (Dev Run Book) and led technical training sessions."
            ]
        },
        {
            company: "HCL Tech",
            location: "Colombo, Sri Lanka",
            role: "Senior Software Engineer",
            period: "Jan 2022 - April 2023",
            description: "Contributed to a key internal logistics tool for FedEx as part of a global engineering team.",
            achievements: [
                "Developed core REST services integration with internal FedEx systems.",
                "Engineered a responsive Angular front-end to streamline internal workflows.",
                "Created insightful Power BI dashboards for business stakeholders.",
                "Collaborated with distributed teams in USA, India, and Sri Lanka."
            ]
        },
        {
            company: "Codegen",
            location: "Colombo, Sri Lanka",
            role: "Software Engineer",
            period: "Sep 2020 - Dec 2021",
            description: "Contributed to 'Travelbox' digital transformation, migrating monolithic app to microservices.",
            achievements: [
                "Re-architected legacy back-end functionalities into independent microservices.",
                "Re-implemented front-end features from Java Swing to Angular 6.",
                "Analyzed complex monolithic system for seamless business logic migration."
            ]
        },
        {
            company: "Codegen",
            location: "Colombo, Sri Lanka",
            role: "Associate Software Engineer",
            period: "Feb 2020 - Sep 2020",
            description: "Contributed to 'Tritium' module for Travelbox.",
            achievements: [
                "Developed data pipeline using Apache Camel to process accommodation data from external providers.",
                "Engineered solution to handle CSV, JSON, TEXT, and XML formats.",
                "Implemented automated scheduled triggers for data processing jobs."
            ]
        },
        {
            company: "Codegen",
            location: "Colombo, Sri Lanka",
            role: "Intern Software Engineer",
            period: "Aug 2019 - Feb 2020",
            description: "Comprehensive internship focused on back-end development and integration.",
            achievements: [
                "Gained hands-on experience in TDD with Spring Boot, JUnit, and Mockito.",
                "Developed integration connectors for third-party travel providers (SOAP/REST).",
                "Integrated providers like Bonotel and Pegasus into Travelbox."
            ]
        }
    ],
    education: [
        {
            institution: "SLIIT",
            degree: "Msc in Artificial Intelligence ",
            period: "Jan 2026 - Present"
        },
        {
            institution: "University of Colombo School of Computing",
            degree: "BSc in Computer Science",
            period: "Jan 2017 - Feb 2020"
        },
        {
            institution: "St. Aloysius College, Galle",
            degree: "Advanced Level Physical Science",
            period: "Jan 2012 - Dec 2015"
        }
    ],
    skills: {
        languages: ["Java", "Typescript", "Javascript", "Python", "Bash"],
        frameworks: ["Springboot", "React", "Angular", "Apache POI", "Apache Camel", "Liquibase", "Hibernate", "QueryDSL", "OpenCV", "Junit", "Mockito", "Jest", "Jasmine", "JMeter"],
        databases: ["MYSQL", "MongoDB", "Redis", "Firebase", "Oracle SQL"],
        ai: ["Hugging Face", "N8N", "LangGraph", "Crew AI", "Docker MCP", "Prompt Engineering"],
        cloudAndTools: ["Docker", "AWS (S3, EC2, ECS, Lambda, SQS, API Gateway)", "Maven", "Tomcat", "Jenkins", "ArgoCD", "SonarQube", "IntelliJ", "Cursor", "Postman", "SOAP UI", "Locust", "Graylog", "Grafana", "BitBucket", "Github", "Webpack"]
    },
    certifications: {
        professional: [
            { title: "AWS Certified Cloud Practitioner", link: "", image: "" },
            { title: "R3 Corda Certified Developer", link: "https://www.udemy.com/certificate/UC-496f9dff-5cac-4ab0-be57-60d700b1c96b/", image: certImage }
        ],
        hackathons: [
            { title: "Winner - CodeGen Designathon (2020)", link: "", image: "" },
            { title: "Competitor - Codegoda by Agoda, IEEE Xtreme (2017 & 2018)", link: "", image: "" },
            { title: "Participant - CodeForGood Hackathon (2019)", link: "", image: "" }
        ],
        udemy: [
            { title: "Complete Next.js Developer Course", link: "", image: "" },
            { title: "Advanced Artificial Intelligence in React", link: "", image: "" }
        ]
    },
    publications: [
        {
            title: "My Journey in Software Engineering",
            link: "https://medium.com/@manojmadushanka/"
        },
        {
            title: "Building Scalable Microservices with Spring Boot",
            link: "https://medium.com/@manojmadushanka/"
        }
    ]
};
