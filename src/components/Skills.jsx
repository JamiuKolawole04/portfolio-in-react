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
            <span key={tool} className="tool__item">
              {tool}
            </span>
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