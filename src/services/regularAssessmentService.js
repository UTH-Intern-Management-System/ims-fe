// Regular Assessment Service - Mock Implementation
class RegularAssessmentService {
  constructor() {
    this.assessments = [
      {
        id: 'assess-001',
        internId: 'intern-001',
        coordinatorId: 'coord-001',
        assessmentType: 'MONTHLY',
        title: 'Monthly Performance Review - January',
        description: 'Comprehensive monthly assessment covering technical and soft skills',
        scheduledDate: '2024-01-25',
        status: 'COMPLETED',
        criteria: [
          { name: 'Technical Skills', weight: 25, score: 8 },
          { name: 'Communication', weight: 20, score: 7 },
          { name: 'Problem Solving', weight: 20, score: 9 },
          { name: 'Teamwork', weight: 15, score: 8 },
          { name: 'Initiative', weight: 10, score: 7 },
          { name: 'Time Management', weight: 10, score: 8 }
        ],
        totalScore: 7.9,
        feedback: 'Excellent technical performance with strong problem-solving skills. Communication has improved significantly. Continue working on taking more initiative in team projects.',
        actionItems: [
          'Lead next sprint planning meeting',
          'Present technical solution to stakeholders',
          'Mentor new intern in React development'
        ],
        nextAssessmentDate: '2024-02-25',
        completedAt: new Date('2024-01-25'),
        createdAt: new Date('2024-01-15')
      },
      {
        id: 'assess-002',
        internId: 'intern-002',
        coordinatorId: 'coord-001',
        assessmentType: 'WEEKLY',
        title: 'Weekly Check-in - Week 3',
        description: 'Weekly progress assessment and goal setting',
        scheduledDate: '2024-01-30',
        status: 'SCHEDULED',
        criteria: [
          { name: 'Technical Skills', weight: 30, score: 0 },
          { name: 'Communication', weight: 25, score: 0 },
          { name: 'Problem Solving', weight: 25, score: 0 },
          { name: 'Teamwork', weight: 20, score: 0 }
        ],
        totalScore: null,
        feedback: '',
        actionItems: [''],
        nextAssessmentDate: '2024-02-06',
        completedAt: null,
        createdAt: new Date('2024-01-23')
      },
      {
        id: 'assess-003',
        internId: 'intern-003',
        coordinatorId: 'coord-002',
        assessmentType: 'QUARTERLY',
        title: 'Q1 Comprehensive Review',
        description: 'Quarterly assessment covering all aspects of internship performance',
        scheduledDate: '2024-01-28',
        status: 'OVERDUE',
        criteria: [
          { name: 'Technical Skills', weight: 25, score: 0 },
          { name: 'Communication', weight: 20, score: 0 },
          { name: 'Problem Solving', weight: 20, score: 0 },
          { name: 'Teamwork', weight: 15, score: 0 },
          { name: 'Initiative', weight: 10, score: 0 },
          { name: 'Time Management', weight: 10, score: 0 }
        ],
        totalScore: null,
        feedback: '',
        actionItems: [''],
        nextAssessmentDate: '2024-04-28',
        completedAt: null,
        createdAt: new Date('2024-01-10')
      },
      {
        id: 'assess-004',
        internId: 'intern-001',
        coordinatorId: 'coord-001',
        assessmentType: 'MONTHLY',
        title: 'Monthly Performance Review - February',
        description: 'Follow-up monthly assessment to track improvement',
        scheduledDate: '2024-02-25',
        status: 'SCHEDULED',
        criteria: [
          { name: 'Technical Skills', weight: 25, score: 0 },
          { name: 'Communication', weight: 20, score: 0 },
          { name: 'Problem Solving', weight: 20, score: 0 },
          { name: 'Teamwork', weight: 15, score: 0 },
          { name: 'Initiative', weight: 10, score: 0 },
          { name: 'Time Management', weight: 10, score: 0 }
        ],
        totalScore: null,
        feedback: '',
        actionItems: [''],
        nextAssessmentDate: '2024-03-25',
        completedAt: null,
        createdAt: new Date('2024-01-25')
      },
      {
        id: 'assess-005',
        internId: 'intern-004',
        coordinatorId: 'coord-002',
        assessmentType: 'FINAL',
        title: 'Final Internship Assessment',
        description: 'Comprehensive final evaluation of internship performance',
        scheduledDate: '2024-02-15',
        status: 'IN_PROGRESS',
        criteria: [
          { name: 'Technical Skills', weight: 30, score: 8 },
          { name: 'Communication', weight: 20, score: 9 },
          { name: 'Problem Solving', weight: 20, score: 7 },
          { name: 'Teamwork', weight: 15, score: 9 },
          { name: 'Initiative', weight: 15, score: 8 }
        ],
        totalScore: null,
        feedback: 'Outstanding communication skills and excellent teamwork. Technical skills are solid with room for growth in complex problem-solving scenarios.',
        actionItems: [
          'Complete final project presentation',
          'Document lessons learned',
          'Provide feedback on internship program'
        ],
        nextAssessmentDate: null,
        completedAt: null,
        createdAt: new Date('2024-02-01')
      }
    ];
  }

  // Get all assessments
  async getAllAssessments() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...this.assessments]);
      }, 500);
    });
  }

  // Get assessments by coordinator
  async getAssessmentsByCoordinator(coordinatorId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.assessments.filter(a => a.coordinatorId === coordinatorId);
        resolve(filtered);
      }, 300);
    });
  }

  // Get assessments by intern
  async getAssessmentsByIntern(internId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.assessments.filter(a => a.internId === internId);
        resolve(filtered);
      }, 300);
    });
  }

  // Get assessments by status
  async getAssessmentsByStatus(status) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.assessments.filter(a => a.status === status);
        resolve(filtered);
      }, 300);
    });
  }

  // Get assessments by type
  async getAssessmentsByType(type) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.assessments.filter(a => a.assessmentType === type);
        resolve(filtered);
      }, 300);
    });
  }

  // Get assessment by ID
  async getAssessmentById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const assessment = this.assessments.find(a => a.id === id);
        if (assessment) {
          resolve(assessment);
        } else {
          reject(new Error('Assessment not found'));
        }
      }, 200);
    });
  }

  // Create new assessment
  async createAssessment(assessmentData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newAssessment = {
          id: `assess-${String(this.assessments.length + 1).padStart(3, '0')}`,
          ...assessmentData,
          status: 'SCHEDULED',
          totalScore: null,
          completedAt: null,
          createdAt: new Date()
        };
        this.assessments.push(newAssessment);
        resolve(newAssessment);
      }, 500);
    });
  }

  // Update assessment
  async updateAssessment(id, updates) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const assessmentIndex = this.assessments.findIndex(a => a.id === id);
        if (assessmentIndex !== -1) {
          this.assessments[assessmentIndex] = { 
            ...this.assessments[assessmentIndex], 
            ...updates,
            updatedAt: new Date()
          };
          resolve(this.assessments[assessmentIndex]);
        } else {
          reject(new Error('Assessment not found'));
        }
      }, 400);
    });
  }

  // Complete assessment (conduct assessment)
  async completeAssessment(id, assessmentData) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const assessmentIndex = this.assessments.findIndex(a => a.id === id);
        if (assessmentIndex !== -1) {
          this.assessments[assessmentIndex] = {
            ...this.assessments[assessmentIndex],
            ...assessmentData,
            status: 'COMPLETED',
            completedAt: new Date()
          };
          resolve(this.assessments[assessmentIndex]);
        } else {
          reject(new Error('Assessment not found'));
        }
      }, 600);
    });
  }

  // Delete assessment
  async deleteAssessment(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const assessmentIndex = this.assessments.findIndex(a => a.id === id);
        if (assessmentIndex !== -1) {
          const deletedAssessment = this.assessments.splice(assessmentIndex, 1)[0];
          resolve(deletedAssessment);
        } else {
          reject(new Error('Assessment not found'));
        }
      }, 300);
    });
  }

  // Get assessment statistics
  async getAssessmentStats() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const stats = {
          total: this.assessments.length,
          byStatus: {
            SCHEDULED: this.assessments.filter(a => a.status === 'SCHEDULED').length,
            IN_PROGRESS: this.assessments.filter(a => a.status === 'IN_PROGRESS').length,
            COMPLETED: this.assessments.filter(a => a.status === 'COMPLETED').length,
            OVERDUE: this.assessments.filter(a => a.status === 'OVERDUE').length
          },
          byType: {
            WEEKLY: this.assessments.filter(a => a.assessmentType === 'WEEKLY').length,
            MONTHLY: this.assessments.filter(a => a.assessmentType === 'MONTHLY').length,
            QUARTERLY: this.assessments.filter(a => a.assessmentType === 'QUARTERLY').length,
            FINAL: this.assessments.filter(a => a.assessmentType === 'FINAL').length
          },
          averageScore: this.calculateAverageScore(),
          completionRate: this.calculateCompletionRate()
        };
        resolve(stats);
      }, 400);
    });
  }

  // Calculate average score
  calculateAverageScore() {
    const completedAssessments = this.assessments.filter(a => a.totalScore !== null);
    if (completedAssessments.length === 0) return 0;
    
    const totalScore = completedAssessments.reduce((sum, a) => sum + a.totalScore, 0);
    return (totalScore / completedAssessments.length).toFixed(2);
  }

  // Calculate completion rate
  calculateCompletionRate() {
    const completed = this.assessments.filter(a => a.status === 'COMPLETED').length;
    return ((completed / this.assessments.length) * 100).toFixed(1);
  }

  // Get overdue assessments
  async getOverdueAssessments() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const today = new Date();
        const overdue = this.assessments.filter(a => {
          if (a.status !== 'SCHEDULED') return false;
          const scheduledDate = new Date(a.scheduledDate);
          return scheduledDate < today;
        });
        
        // Update status to OVERDUE
        overdue.forEach(assessment => {
          assessment.status = 'OVERDUE';
        });
        
        resolve(overdue);
      }, 300);
    });
  }

  // Get upcoming assessments (next 7 days)
  async getUpcomingAssessments() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const today = new Date();
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        
        const upcoming = this.assessments.filter(a => {
          if (a.status !== 'SCHEDULED') return false;
          const scheduledDate = new Date(a.scheduledDate);
          return scheduledDate >= today && scheduledDate <= nextWeek;
        });
        
        resolve(upcoming);
      }, 300);
    });
  }

  // Generate assessment report
  async generateAssessmentReport(internId, dateRange) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const internAssessments = this.assessments.filter(a => a.internId === internId);
        const completedAssessments = internAssessments.filter(a => a.status === 'COMPLETED');
        
        const report = {
          internId,
          totalAssessments: internAssessments.length,
          completedAssessments: completedAssessments.length,
          averageScore: completedAssessments.length > 0 
            ? (completedAssessments.reduce((sum, a) => sum + a.totalScore, 0) / completedAssessments.length).toFixed(2)
            : 0,
          scoreHistory: completedAssessments.map(a => ({
            date: a.completedAt,
            score: a.totalScore,
            type: a.assessmentType
          })),
          skillProgress: this.calculateSkillProgress(completedAssessments),
          recommendations: this.generateRecommendations(completedAssessments)
        };
        
        resolve(report);
      }, 600);
    });
  }

  // Calculate skill progress over time
  calculateSkillProgress(assessments) {
    const skills = {};
    
    assessments.forEach(assessment => {
      assessment.criteria.forEach(criterion => {
        if (!skills[criterion.name]) {
          skills[criterion.name] = [];
        }
        skills[criterion.name].push({
          date: assessment.completedAt,
          score: criterion.score
        });
      });
    });
    
    // Calculate trend for each skill
    Object.keys(skills).forEach(skill => {
      skills[skill].sort((a, b) => new Date(a.date) - new Date(b.date));
      const scores = skills[skill].map(s => s.score);
      const trend = scores.length > 1 
        ? scores[scores.length - 1] - scores[0]
        : 0;
      skills[skill].trend = trend;
    });
    
    return skills;
  }

  // Generate recommendations based on assessment history
  generateRecommendations(assessments) {
    if (assessments.length === 0) return [];
    
    const recommendations = [];
    const latestAssessment = assessments[assessments.length - 1];
    
    latestAssessment.criteria.forEach(criterion => {
      if (criterion.score < 6) {
        recommendations.push({
          area: criterion.name,
          priority: 'HIGH',
          suggestion: `Focus on improving ${criterion.name.toLowerCase()} through targeted training and practice`
        });
      } else if (criterion.score < 8) {
        recommendations.push({
          area: criterion.name,
          priority: 'MEDIUM',
          suggestion: `Continue developing ${criterion.name.toLowerCase()} skills with additional challenges`
        });
      }
    });
    
    return recommendations;
  }

  // Schedule recurring assessments
  async scheduleRecurringAssessments(internId, assessmentType, startDate, endDate) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const scheduledAssessments = [];
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        let currentDate = new Date(start);
        let counter = 1;
        
        while (currentDate <= end) {
          const assessment = {
            id: `assess-recurring-${Date.now()}-${counter}`,
            internId,
            coordinatorId: 'coord-001', // Default coordinator
            assessmentType,
            title: `${assessmentType} Assessment - ${counter}`,
            description: `Recurring ${assessmentType.toLowerCase()} assessment`,
            scheduledDate: currentDate.toISOString().split('T')[0],
            status: 'SCHEDULED',
            criteria: [
              { name: 'Technical Skills', weight: 25, score: 0 },
              { name: 'Communication', weight: 20, score: 0 },
              { name: 'Problem Solving', weight: 20, score: 0 },
              { name: 'Teamwork', weight: 15, score: 0 },
              { name: 'Initiative', weight: 10, score: 0 },
              { name: 'Time Management', weight: 10, score: 0 }
            ],
            totalScore: null,
            feedback: '',
            actionItems: [''],
            nextAssessmentDate: null,
            completedAt: null,
            createdAt: new Date()
          };
          
          this.assessments.push(assessment);
          scheduledAssessments.push(assessment);
          
          // Calculate next date based on type
          switch (assessmentType) {
            case 'WEEKLY':
              currentDate.setDate(currentDate.getDate() + 7);
              break;
            case 'MONTHLY':
              currentDate.setMonth(currentDate.getMonth() + 1);
              break;
            case 'QUARTERLY':
              currentDate.setMonth(currentDate.getMonth() + 3);
              break;
            default:
              currentDate = new Date(end.getTime() + 1); // End loop
          }
          
          counter++;
        }
        
        resolve(scheduledAssessments);
      }, 800);
    });
  }
}

export const regularAssessmentService = new RegularAssessmentService();
