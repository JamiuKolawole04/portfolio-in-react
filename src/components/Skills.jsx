import {
  siNodedotjs,
  siNestjs,
  siExpress,
  siPrisma,
  siPostgresql,
  siMongodb,
  siRedis,
  siTypescript,
  siReact,
  siNextdotjs,
  siRedux,
  siTailwindcss,
  siLinux,
  siDocker,
  siNginx,
  siPm2,
  siGit,
  siGithub,
} from "simple-icons";

const toolIcons = {
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  Express: siExpress,
  Prisma: siPrisma,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Redis: siRedis,
  BullMQ: siNodedotjs,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  Redux: siRedux,
  "Tailwind CSS": siTailwindcss,
  Linux: siLinux,
  Docker: siDocker,
  Nginx: siNginx,
  PM2: siPm2,
  Git: siGit,
  GitHub: siGithub,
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
          {tools.map((tool) => {
            const icon = toolIcons[tool];
            return (
              <div key={tool} className="tool__item">
                {icon ? (
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill={`#${icon.hex}`}
                    aria-hidden="true"
                  >
                    <path d={icon.path} />
                  </svg>
                ) : (
                  <i className="ri-code-line"></i>
                )}
                <span>{tool}</span>
              </div>
            );
          })}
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