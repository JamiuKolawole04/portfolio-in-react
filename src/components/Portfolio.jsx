import { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import { ExternalLink } from "lucide-react";

import img01 from "../asset/images/car-rental.png";
import img02 from "../asset/images/powerful-python.png";
import img03 from "../asset/images/vawulens_img.png";
import img04 from "../asset/images/finer_Point.png";
import img06 from "../asset/images/project_1.png";
import img07 from "../asset/images/project_2.png";
import img08 from "../asset/images/minimalist.png";
import img09 from "../asset/images/fastrack.webp";
import img10 from "../asset/images/tradeflow-africa.png";
import img11 from "../asset/images/thunderpick.png";
import img12 from "../asset/images/tryndx.png";
import img13 from "../asset/images/firstchoice-property.png";
import img14 from "../asset/images/eshop.png";

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const portfolioData = [
    {
      imgUrl: img14,
      title: "Eshop Store - Multi-Vendor E-Commerce Platform",
      description:
        "A multi-vendor e-commerce platform built on a microservices architecture. Next.js storefronts for buyers, sellers, and admins communicate with dedicated auth, product, user, order, and admin services through Kafka event streaming.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Nx",
        "Node.js",
        "Kafka",
        "PostgreSQL",
        "Prisma",
        "Tailwind CSS",
      ],
      url: "https://www.eshopstore.com.ng",
      type: "fullstack",
    },
    {
      imgUrl: img11,
      title: "Thunderpick - Crypto Esports Betting & Casino Platform",
      description:
        "A modern crypto esports betting and casino platform featuring a sleek, gaming-focused user interface. Built with React.js, to deliver a responsive, high-performance betting experience optimized for cryptocurrency transactions and esports enthusiasts.",
      technologies: ["React js", "Javascript", "Bootstrap", "Material UI"],
      url: "https://thunderpick.io",
      type: "frontend",
    },
    {
      imgUrl: img12,
      title: "Tryndx - Trading Journal Website",
      description:
        "A high-powered trading journal that’s made to analyze your performance and crunch the numbers. Get real-time, actionable trading insights right at your fingertips.",
      technologies: ["React js", "Tailwind CSS", "API Integration"],
      url: "https://tryndx.vercel.app",
      type: "frontend",
    },
    {
      imgUrl: img13,
      title: "First choice property - Trading Journal Website",
      description:
        "A trusted real-estate firm based in Nigeria, committed to delivering honest, reliable, and transparent services in letting, leasing, buying, and selling residential and commercial properties.",
      technologies: ["React js", "Tailwind CSS", "API Integration"],
      url: "https://www.1stchoiceproperties.com.ng",
      type: "frontend",
    },
    {
      imgUrl: img10,
      title: "Tradeflow Africa",
      description:
        "An innovative trade-enablement ecosystem empowering African SMEs with real-time market intelligence, compliance support, and access to regional and global trade networks",
      technologies: ["React js", "Typescript", "Tailwind CSS"],
      url: "https://www.tradeflow.africa/",
      type: "frontend",
    },
    {
      imgUrl: img06,
      title: "Profit curve - Accounting Services with Profitable Analysis",
      description:
        "A modern business website focused on profit optimization with integrated API consumption for dynamic data display and business analytics.",
      technologies: ["HTML", "CSS", "JavaScript"],
      url: "https://www.profitcurve.ca",
      type: "frontend",
    },
    {
      imgUrl: img07,
      title: "Zisk properties - Property investment platform",
      description:
        "A comprehensive property management API built with modern backend technologies, featuring robust data handling and type safety.",
      technologies: ["Node.js", "Express", "TypeScript", "API Development"],
      url: "https://www.ziskproperties.com/",
      type: "backend",
    },
    {
      imgUrl: img08,
      title: "Minimalist - Real Estate development company",
      description:
        "Full-time backend development role focusing on scalable architecture, database optimization, and API development for enterprise solutions.",
      technologies: [
        "Nodejs",
        "Fastify",
        "Typescript",
        "Backend Engineering",
        "Database Design",
        "API Development",
        "System Architecture",
      ],
      url: "https://minimalistlimited.com",
      type: "backend",
    },
    {
      imgUrl: img02,
      title:
        "Powerful Python - A powerful platform for learning python programming language",
      description:
        "An educational platform designed to teach Python programming with interactive examples and comprehensive learning resources.",
      technologies: ["HTML", "CSS", "JavaScript"],
      url: "https://powerfulpython.com/",
      type: "frontend",
    },
    {
      imgUrl: img01,
      title: "Car Rental Service in React",
      description:
        "A full-featured car rental application with booking system, vehicle management, and user-friendly interface built with React.",
      technologies: ["React", "JavaScript", "Bootstrap", "CSS"],
      url: "https://carentalservice.netlify.app/",
      type: "frontend",
    },
    {
      imgUrl: img09,
      title: "Fastrack logistics app for tracking orders.",
      description:
        "A mobile logistics application for real-time order tracking and delivery management, focusing on backend infrastructure and API development.",
      technologies: [
        "Nodejs",
        "Fastify",
        "Typescript",
        "Backend Engineering",
        "Mobile API",
        "Order Management",
        "Real-time Tracking",
      ],
      url: "https://play.google.com/store/apps/details?id=com.fastrack.delivery&pcampaignid=web_share",
      type: "backend",
    },
    {
      imgUrl: img03,
      title: "Vawulens fitness website - React Landing Page",
      description:
        "A responsive and modern landing page built with React, featuring clean design principles and optimized user experience.",
      technologies: ["React", "CSS", "Javascript", "Responsive Design"],
      url: "https://vawulens-fitness.netlify.app/",
      type: "frontend",
    },
    {
      imgUrl: img04,
      title: "Learn the finer points",
      description:
        "An educational platform focused on detailed learning experiences with comprehensive course materials and interactive content.",
      technologies: [
        "Web Development",
        "Educational Platform",
        "Interactive Learning",
      ],
      url: "https://www.learnthefinerpoints.com/",
      type: "frontend",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? portfolioData
      : portfolioData.filter((project) => project.type === activeFilter);

  const filterButtons = [
    { key: "all", label: "All Projects" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "fullstack", label: "Fullstack" },
  ];

  return (
    <section id="portfolio">
      <Container>
        <Row>
          <Col lg="12" className="portfolio__top mb-5">
            <h6>Explore my work</h6>
            <h2>Portfolio</h2>

            {/* Filter Buttons */}
            <div className="portfolio__filters">
              {filterButtons.map((button) => (
                <button
                  key={button.key}
                  className={`filter__btn ${
                    activeFilter === button.key ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(button.key)}
                >
                  {button.label}
                </button>
              ))}
            </div>
          </Col>

          {filteredProjects.map((item, index) => (
            <Col lg="4" md="6" sm="6" key={`${item.type}-${index}`}>
              <div className="portfolio__card">
                <div className="portfolio__img">
                  <img src={item.imgUrl} alt={item.title} className="w-100" />
                  {/* Project type badge */}
                  <span className={`project__type ${item.type}`}>
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>
                </div>

                <div className="portfolio__content">
                  <h5>{item.title}</h5>
                  <p className="portfolio__description">{item.description}</p>

                  <div className="portfolio__technologies">
                    {item.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech__badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="demo__link"
                  >
                    View live demo
                    <ExternalLink className="external__icon" size={16} />
                  </a>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
