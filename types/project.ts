export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}
export interface ProjectWithId extends Project{
  _id: string
}