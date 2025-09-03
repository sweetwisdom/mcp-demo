import { Project } from '../models/Project.js';
import { ProjectRepository } from '../repositories/ProjectRepository.js';

export class ProjectService {
  private projectRepository: ProjectRepository;

  constructor(projectRepository: ProjectRepository) {
    this.projectRepository = projectRepository;
  }

  async getProjectInfo(projectName: string): Promise<Project | null> {
    return this.projectRepository.findProjectByName(projectName) || null;
  }

  getProjectCount(): number {
    return this.projectRepository.getProjectCount();
  }

  getAllProjects(): Project[] {
    return this.projectRepository.getAllProjects();
  }

  async addProject(project: Project): Promise<void> {
    this.projectRepository.addProject(project);
    await this.projectRepository.saveProjects();
  }
}
