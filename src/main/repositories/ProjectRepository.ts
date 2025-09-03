import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';


export class ProjectRepository {
  private dataPath: string;
  private projects: any[] = [];

  constructor() {
    // 获取当前文件的目录路径
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    
    // 优先尝试从 dist/resources 读取（生产环境）
    const distPath = path.join(__dirname, 'resources', 'projects.json');
    const srcPath = path.join(__dirname, 'src', 'resources', 'projects.json');
    
    // 检查文件是否存在，优先使用 dist 路径
    try {
      const fsSync = require('fs');
      if (fsSync.existsSync(distPath)) {
        this.dataPath = distPath;
      } else {
        this.dataPath = srcPath;
      }
      console.log('⚠️:[ this.dataPath ]🎈：', this.dataPath)
    } catch (error) {
      // 如果无法检查文件存在性，默认使用 dist 路径
      this.dataPath = distPath;
    }
  }

  async initialize(): Promise<void> {
    try {
      const data = await fs.readFile(this.dataPath, 'utf-8');
      this.projects = JSON.parse(data);
    } catch (error) {
      console.error('读取项目数据失败:', error);
      this.projects = [];
    }
  }

  async saveProjects(): Promise<void> {
    await fs.writeFile(this.dataPath, JSON.stringify(this.projects, null, 2));
  }

  getAllProjects(): any[] {
    return this.projects;
  }

  getProjectCount(): number {
    return this.projects.length;
  }

  findProjectByName(projectName: string): any {
    return this.projects.find((p: any) => p.name === projectName || p.name.includes(projectName));
  }

  addProject(project: any): void {
    this.projects.push(project);
  }
}

// module.exports = { ProjectRepository };
