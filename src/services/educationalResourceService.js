// Educational Resource Service - Mock Implementation
class EducationalResourceService {
  constructor() {
    this.resources = [
      {
        id: 'res-001',
        title: 'React Fundamentals',
        description: 'Learn the basics of React including components, props, and state management',
        type: 'VIDEO',
        category: 'technical',
        url: 'https://example.com/react-fundamentals',
        estimatedTime: '2 hours',
        difficulty: 'Beginner',
        tags: ['React', 'JavaScript', 'Frontend', 'Components'],
        objectives: [
          'Understand React components and JSX',
          'Learn about props and state',
          'Create interactive user interfaces',
          'Handle events in React applications'
        ],
        progress: 0,
        createdAt: new Date('2024-01-15'),
        createdBy: 'mentor-001'
      },
      {
        id: 'res-002',
        title: 'JavaScript ES6+ Features',
        description: 'Modern JavaScript features including arrow functions, destructuring, and async/await',
        type: 'DOCUMENT',
        category: 'technical',
        url: 'https://example.com/js-es6-guide.pdf',
        estimatedTime: '1.5 hours',
        difficulty: 'Intermediate',
        tags: ['JavaScript', 'ES6', 'Modern JS', 'Programming'],
        objectives: [
          'Master arrow functions and template literals',
          'Use destructuring and spread operators',
          'Understand promises and async/await',
          'Work with modules and classes'
        ],
        progress: 45,
        createdAt: new Date('2024-01-10'),
        createdBy: 'mentor-002'
      },
      {
        id: 'res-003',
        title: 'Communication Skills Assessment',
        description: 'Interactive quiz to evaluate and improve your communication skills',
        type: 'QUIZ',
        category: 'soft-skills',
        url: 'https://example.com/communication-quiz',
        estimatedTime: '30 minutes',
        difficulty: 'Beginner',
        tags: ['Communication', 'Soft Skills', 'Assessment', 'Professional Development'],
        objectives: [
          'Assess current communication level',
          'Identify areas for improvement',
          'Learn effective communication techniques',
          'Practice active listening skills'
        ],
        progress: 100,
        createdAt: new Date('2024-01-20'),
        createdBy: 'hr-001'
      },
      {
        id: 'res-004',
        title: 'Project Management Basics',
        description: 'Learn fundamental project management concepts and methodologies',
        type: 'VIDEO',
        category: 'career',
        url: 'https://example.com/project-management',
        estimatedTime: '3 hours',
        difficulty: 'Intermediate',
        tags: ['Project Management', 'Leadership', 'Planning', 'Agile'],
        objectives: [
          'Understand project lifecycle',
          'Learn planning and scheduling techniques',
          'Master risk management',
          'Apply Agile methodologies'
        ],
        progress: 25,
        createdAt: new Date('2024-01-12'),
        createdBy: 'coordinator-001'
      },
      {
        id: 'res-005',
        title: 'Git Version Control',
        description: 'Complete guide to using Git for version control in software development',
        type: 'DOCUMENT',
        category: 'tools',
        url: 'https://example.com/git-guide',
        estimatedTime: '2 hours',
        difficulty: 'Beginner',
        tags: ['Git', 'Version Control', 'Development Tools', 'Collaboration'],
        objectives: [
          'Set up Git repository',
          'Learn basic Git commands',
          'Understand branching and merging',
          'Collaborate using Git workflows'
        ],
        progress: 0,
        createdAt: new Date('2024-01-18'),
        createdBy: 'mentor-003'
      },
      {
        id: 'res-006',
        title: 'Database Design Assignment',
        description: 'Hands-on assignment to design and implement a relational database',
        type: 'ASSIGNMENT',
        category: 'technical',
        url: 'https://example.com/db-assignment',
        estimatedTime: '4 hours',
        difficulty: 'Advanced',
        tags: ['Database', 'SQL', 'Design', 'Assignment'],
        objectives: [
          'Design normalized database schema',
          'Write complex SQL queries',
          'Implement database constraints',
          'Optimize query performance'
        ],
        progress: 0,
        createdAt: new Date('2024-01-22'),
        createdBy: 'mentor-001'
      },
      {
        id: 'res-007',
        title: 'Industry Trends 2024',
        description: 'Stay updated with the latest trends in technology and business',
        type: 'LINK',
        category: 'industry',
        url: 'https://example.com/industry-trends-2024',
        estimatedTime: '1 hour',
        difficulty: 'Beginner',
        tags: ['Industry Trends', 'Technology', 'Business', 'Innovation'],
        objectives: [
          'Understand current market trends',
          'Identify emerging technologies',
          'Analyze business implications',
          'Prepare for future changes'
        ],
        progress: 0,
        createdAt: new Date('2024-01-25'),
        createdBy: 'hr-002'
      },
      {
        id: 'res-008',
        title: 'Time Management Techniques',
        description: 'Learn effective time management strategies for better productivity',
        type: 'VIDEO',
        category: 'soft-skills',
        url: 'https://example.com/time-management',
        estimatedTime: '1 hour',
        difficulty: 'Beginner',
        tags: ['Time Management', 'Productivity', 'Soft Skills', 'Efficiency'],
        objectives: [
          'Learn prioritization techniques',
          'Master the Pomodoro Technique',
          'Eliminate time wasters',
          'Create effective schedules'
        ],
        progress: 75,
        createdAt: new Date('2024-01-14'),
        createdBy: 'mentor-002'
      },
      {
        id: 'res-009',
        title: 'API Development with Node.js',
        description: 'Build RESTful APIs using Node.js and Express framework',
        type: 'DOCUMENT',
        category: 'technical',
        url: 'https://example.com/nodejs-api-guide',
        estimatedTime: '3 hours',
        difficulty: 'Intermediate',
        tags: ['Node.js', 'API', 'Backend', 'Express', 'REST'],
        objectives: [
          'Set up Node.js development environment',
          'Create RESTful API endpoints',
          'Implement authentication and authorization',
          'Handle errors and validation'
        ],
        progress: 0,
        createdAt: new Date('2024-01-16'),
        createdBy: 'mentor-003'
      },
      {
        id: 'res-010',
        title: 'Leadership Skills Quiz',
        description: 'Assess and develop your leadership capabilities',
        type: 'QUIZ',
        category: 'soft-skills',
        url: 'https://example.com/leadership-quiz',
        estimatedTime: '45 minutes',
        difficulty: 'Intermediate',
        tags: ['Leadership', 'Management', 'Soft Skills', 'Assessment'],
        objectives: [
          'Evaluate leadership style',
          'Identify leadership strengths',
          'Learn delegation techniques',
          'Develop team management skills'
        ],
        progress: 0,
        createdAt: new Date('2024-01-21'),
        createdBy: 'coordinator-002'
      }
    ];
  }

  // Get all educational resources
  async getAllResources() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.resources]);
      }, 500);
    });
  }

  // Get resources by category
  async getResourcesByCategory(category) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.resources.filter(resource => resource.category === category);
        resolve(filtered);
      }, 300);
    });
  }

  // Get resources by type
  async getResourcesByType(type) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.resources.filter(resource => resource.type === type);
        resolve(filtered);
      }, 300);
    });
  }

  // Search resources
  async searchResources(query) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.resources.filter(resource =>
          resource.title.toLowerCase().includes(query.toLowerCase()) ||
          resource.description.toLowerCase().includes(query.toLowerCase()) ||
          resource.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        resolve(filtered);
      }, 400);
    });
  }

  // Get resource by ID
  async getResourceById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const resource = this.resources.find(r => r.id === id);
        if (resource) {
          resolve(resource);
        } else {
          reject(new Error('Resource not found'));
        }
      }, 200);
    });
  }

  // Update resource progress
  async updateProgress(resourceId, progress) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const resourceIndex = this.resources.findIndex(r => r.id === resourceId);
        if (resourceIndex !== -1) {
          this.resources[resourceIndex].progress = Math.min(100, Math.max(0, progress));
          resolve(this.resources[resourceIndex]);
        } else {
          reject(new Error('Resource not found'));
        }
      }, 300);
    });
  }

  // Get recommended resources for intern
  async getRecommendedResources(internId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock recommendation logic - return resources with 0% progress
        const recommended = this.resources
          .filter(resource => resource.progress === 0)
          .slice(0, 5);
        resolve(recommended);
      }, 400);
    });
  }

  // Get resources by difficulty
  async getResourcesByDifficulty(difficulty) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.resources.filter(resource => resource.difficulty === difficulty);
        resolve(filtered);
      }, 300);
    });
  }

  // Get resource statistics
  async getResourceStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const stats = {
          total: this.resources.length,
          byType: {
            VIDEO: this.resources.filter(r => r.type === 'VIDEO').length,
            DOCUMENT: this.resources.filter(r => r.type === 'DOCUMENT').length,
            QUIZ: this.resources.filter(r => r.type === 'QUIZ').length,
            ASSIGNMENT: this.resources.filter(r => r.type === 'ASSIGNMENT').length,
            LINK: this.resources.filter(r => r.type === 'LINK').length
          },
          byCategory: {
            technical: this.resources.filter(r => r.category === 'technical').length,
            'soft-skills': this.resources.filter(r => r.category === 'soft-skills').length,
            industry: this.resources.filter(r => r.category === 'industry').length,
            tools: this.resources.filter(r => r.category === 'tools').length,
            career: this.resources.filter(r => r.category === 'career').length
          },
          byDifficulty: {
            Beginner: this.resources.filter(r => r.difficulty === 'Beginner').length,
            Intermediate: this.resources.filter(r => r.category === 'Intermediate').length,
            Advanced: this.resources.filter(r => r.difficulty === 'Advanced').length
          }
        };
        resolve(stats);
      }, 300);
    });
  }

  // Create new resource (for admin/mentor)
  async createResource(resourceData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newResource = {
          id: `res-${String(this.resources.length + 1).padStart(3, '0')}`,
          ...resourceData,
          progress: 0,
          createdAt: new Date()
        };
        this.resources.push(newResource);
        resolve(newResource);
      }, 500);
    });
  }

  // Update resource
  async updateResource(id, updates) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const resourceIndex = this.resources.findIndex(r => r.id === id);
        if (resourceIndex !== -1) {
          this.resources[resourceIndex] = { ...this.resources[resourceIndex], ...updates };
          resolve(this.resources[resourceIndex]);
        } else {
          reject(new Error('Resource not found'));
        }
      }, 400);
    });
  }

  // Delete resource
  async deleteResource(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const resourceIndex = this.resources.findIndex(r => r.id === id);
        if (resourceIndex !== -1) {
          const deletedResource = this.resources.splice(resourceIndex, 1)[0];
          resolve(deletedResource);
        } else {
          reject(new Error('Resource not found'));
        }
      }, 300);
    });
  }
}

export const educationalResourceService = new EducationalResourceService();
