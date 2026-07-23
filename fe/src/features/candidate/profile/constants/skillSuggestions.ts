/**
 * Danh sách skill gợi ý cho autocomplete trong SkillsEditor.
 * V1: danh sách tĩnh phía FE. V2 (đề xuất): BE trả về qua GET /skills?q=
 * để autocomplete luôn khớp với embedding của BE.
 */
export const SKILL_SUGGESTIONS: string[] = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "Spring Data JPA",
  "Hibernate",
  "JavaScript",
  "TypeScript",
  "React",
  "Vue",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Kubernetes",
  "CI/CD",
  "GitHub Actions",
  "Jenkins",
  "REST API",
  "GraphQL",
  "Microservices",
  "Kafka",
  "RabbitMQ",
  "JUnit",
  "Mockito",
  "Testcontainers",
  "Git",
  "Linux",
  "AWS",
  "Maven",
  "Gradle",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "SQL",
  "Python",
];

export const MAX_SKILLS = 30;
