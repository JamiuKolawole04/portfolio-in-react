const toolIcons = {
  "Node.js": "ri-nodejs-line",
  NestJS: "ri-nestjs-line",
  Express: "ri-express-line",
  Prisma: "ri-triangle-line",
  PostgreSQL: "ri-database-2-line",
  MongoDB: "ri-leaf-line",
  Redis: "ri-stack-line",
  BullMQ: "ri-list-check-2",
  TypeScript: "ri-typescript-line",
  React: "ri-reactjs-line",
  "Next.js": "ri-nextjs-line",
  Redux: "ri-redux-line",
  "Tailwind CSS": "ri-wind-line",
  Linux: "ri-ubuntu-line",
  Docker: "ri-docker-line",
  Nginx: "ri-server-line",
  PM2: "ri-node-tree",
  AWS: "ri-cloud-line",
  Git: "ri-git-merge-line",
  GitHub: "ri-github-line",
};

export const Skills = () => {
  const backendTools = [
    "Node.js",
    "NestJS",
    "Express",
    "Prisma",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "BullMQ",
  ];

  const webTools = [
    "TypeScript",
    "React",
    "Next.js",
    "Redux",
    "Tailwind CSS",
  ];

  const infraTools = [
    "Linux",
    "Docker",
    "Nginx",
    "PM2",
    "AWS",
    "Git",
    "GitHub",
  ];

  const ToolGroup = ({ title, tools }) => {
    return (
      <div className="tools__group">
        <h6>{title}</h6>
        <div className="tools__list">
          {tools.map((tool) => (
            <div key={tool} className="tool__item">
              <i className={toolIcons[tool] || "ri-code-line"}></i>
              <span>{tool}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="skills__wrapper">
      <ToolGroup title="Backend & data" tools={backendTools} />
      <ToolGroup title="Web" tools={webTools} />
      <ToolGroup title="Infrastructure" tools={infraTools} />
    </div>
  );
};