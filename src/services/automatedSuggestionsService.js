// Automated Suggestions Service - Mock Implementation with AI-powered recommendations
class AutomatedSuggestionsService {
  constructor() {
    this.suggestions = [
      {
        id: 'sug-001',
        internId: 'intern-001',
        category: 'skill_development',
        priority: 'HIGH',
        title: 'Enhance React Performance Skills',
        description: 'Based on your recent task completion patterns, focusing on React optimization techniques could significantly improve your development efficiency.',
        reasoning: 'Your task completion time for React components has been 20% slower than average. Learning optimization techniques like useMemo, useCallback, and code splitting could help.',
        confidence: 85,
        expectedImpact: 75,
        actionSteps: [
          'Complete the React Performance course in Educational Resources',
          'Practice implementing useMemo and useCallback in current projects',
          'Refactor existing components to use React.memo where appropriate',
          'Learn about code splitting and lazy loading techniques'
        ],
        resources: [
          {
            title: 'React Performance Optimization',
            description: 'Advanced techniques for optimizing React applications',
            url: '/resources/react-performance'
          },
          {
            title: 'Memory Management in React',
            description: 'Best practices for preventing memory leaks',
            url: '/resources/react-memory'
          }
        ],
        tags: ['React', 'Performance', 'Optimization', 'Frontend'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-20'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-002',
        internId: 'intern-001',
        category: 'time_management',
        priority: 'MEDIUM',
        title: 'Implement Pomodoro Technique',
        description: 'Your work patterns suggest you could benefit from structured time management. The Pomodoro Technique could help improve focus and productivity.',
        reasoning: 'Analysis of your daily logs shows irregular work patterns with frequent context switching. Structured time blocks could improve efficiency by 30%.',
        confidence: 78,
        expectedImpact: 65,
        actionSteps: [
          'Download a Pomodoro timer app or use built-in tools',
          'Start with 25-minute focused work sessions',
          'Take 5-minute breaks between sessions',
          'Track your productivity improvements over 2 weeks'
        ],
        resources: [
          {
            title: 'Time Management Techniques',
            description: 'Comprehensive guide to productivity methods',
            url: '/resources/time-management'
          }
        ],
        tags: ['Time Management', 'Productivity', 'Focus', 'Soft Skills'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-18'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-003',
        internId: 'intern-001',
        category: 'learning_resources',
        priority: 'LOW',
        title: 'Explore Advanced JavaScript Concepts',
        description: 'To complement your React skills, diving deeper into advanced JavaScript concepts would strengthen your foundation.',
        reasoning: 'Your skill assessments show strong React knowledge but gaps in advanced JavaScript concepts like closures, prototypes, and async patterns.',
        confidence: 72,
        expectedImpact: 60,
        actionSteps: [
          'Study closures and lexical scoping',
          'Learn about prototypal inheritance',
          'Master async/await and Promise patterns',
          'Practice with advanced array methods and functional programming'
        ],
        resources: [
          {
            title: 'JavaScript ES6+ Features',
            description: 'Modern JavaScript features and best practices',
            url: '/resources/js-es6'
          },
          {
            title: 'Functional Programming in JavaScript',
            description: 'Learn functional programming concepts',
            url: '/resources/js-functional'
          }
        ],
        tags: ['JavaScript', 'Advanced Concepts', 'Programming', 'Foundation'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-15'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-004',
        internId: 'intern-001',
        category: 'performance_improvement',
        priority: 'HIGH',
        title: 'Improve Code Review Participation',
        description: 'Increasing your participation in code reviews could accelerate your learning and improve code quality awareness.',
        reasoning: 'Your mentor feedback indicates limited engagement in code review processes. Active participation could improve your code quality by 40%.',
        confidence: 88,
        expectedImpact: 80,
        actionSteps: [
          'Review at least 2 pull requests per week',
          'Ask questions about code patterns you don\'t understand',
          'Provide constructive feedback on code style and logic',
          'Learn from senior developers\' review comments'
        ],
        resources: [
          {
            title: 'Effective Code Review Practices',
            description: 'How to give and receive code reviews',
            url: '/resources/code-review'
          }
        ],
        tags: ['Code Review', 'Collaboration', 'Learning', 'Quality'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-22'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-005',
        internId: 'intern-001',
        category: 'career_guidance',
        priority: 'MEDIUM',
        title: 'Build a Technical Portfolio',
        description: 'Creating a comprehensive portfolio showcasing your projects would enhance your professional profile and career prospects.',
        reasoning: 'As you approach the mid-point of your internship, having a portfolio ready will be valuable for future opportunities and performance reviews.',
        confidence: 82,
        expectedImpact: 70,
        actionSteps: [
          'Select your best 3-4 projects to showcase',
          'Write detailed descriptions and technical explanations',
          'Include live demos and source code links',
          'Add testimonials from mentors and team members'
        ],
        resources: [
          {
            title: 'Portfolio Development Guide',
            description: 'How to create an impressive technical portfolio',
            url: '/resources/portfolio-guide'
          }
        ],
        tags: ['Portfolio', 'Career', 'Professional Development', 'Showcase'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-19'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-006',
        internId: 'intern-001',
        category: 'task_optimization',
        priority: 'MEDIUM',
        title: 'Adopt Test-Driven Development',
        description: 'Implementing TDD practices could improve your code quality and reduce debugging time significantly.',
        reasoning: 'Your recent tasks show high debugging time. TDD could reduce bugs by 60% and improve development confidence.',
        confidence: 75,
        expectedImpact: 68,
        actionSteps: [
          'Learn Jest and React Testing Library basics',
          'Write tests before implementing new features',
          'Aim for 80% test coverage on new code',
          'Practice refactoring with test safety net'
        ],
        resources: [
          {
            title: 'Test-Driven Development Guide',
            description: 'Complete guide to TDD practices',
            url: '/resources/tdd-guide'
          },
          {
            title: 'React Testing Best Practices',
            description: 'How to test React components effectively',
            url: '/resources/react-testing'
          }
        ],
        tags: ['Testing', 'TDD', 'Quality', 'Development Process'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-17'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-007',
        internId: 'intern-001',
        category: 'skill_development',
        priority: 'LOW',
        title: 'Learn Backend Integration Basics',
        description: 'Understanding backend integration would make you a more well-rounded full-stack developer.',
        reasoning: 'Your current focus is frontend-heavy. Learning API integration and backend basics would expand your capabilities.',
        confidence: 70,
        expectedImpact: 55,
        actionSteps: [
          'Learn about RESTful API design principles',
          'Practice making API calls with different HTTP methods',
          'Understand authentication and authorization basics',
          'Learn about database concepts and SQL basics'
        ],
        resources: [
          {
            title: 'API Integration Guide',
            description: 'How to work with REST APIs effectively',
            url: '/resources/api-integration'
          },
          {
            title: 'Backend Basics for Frontend Developers',
            description: 'Essential backend concepts for frontend developers',
            url: '/resources/backend-basics'
          }
        ],
        tags: ['Backend', 'API', 'Full Stack', 'Integration'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-16'),
        acceptedAt: null,
        dismissedAt: null
      },
      {
        id: 'sug-008',
        internId: 'intern-001',
        category: 'performance_improvement',
        priority: 'MEDIUM',
        title: 'Enhance Communication Skills',
        description: 'Improving technical communication could help you better collaborate with team members and stakeholders.',
        reasoning: 'Feedback from recent presentations suggests room for improvement in explaining technical concepts clearly.',
        confidence: 80,
        expectedImpact: 65,
        actionSteps: [
          'Practice explaining technical concepts to non-technical audiences',
          'Join or create technical discussion groups',
          'Write technical blog posts or documentation',
          'Ask for feedback on your communication style'
        ],
        resources: [
          {
            title: 'Technical Communication Skills',
            description: 'How to communicate technical ideas effectively',
            url: '/resources/tech-communication'
          }
        ],
        tags: ['Communication', 'Soft Skills', 'Presentation', 'Collaboration'],
        status: 'ACTIVE',
        createdAt: new Date('2024-01-21'),
        acceptedAt: null,
        dismissedAt: null
      }
    ];
  }

  // Get personalized suggestions for an intern
  async getPersonalizedSuggestions(internId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const internSuggestions = this.suggestions.filter(s => 
          s.internId === internId && s.status === 'ACTIVE'
        );
        // Sort by priority and confidence
        internSuggestions.sort((a, b) => {
          const priorityOrder = { HIGH: 3, MEDIUM: 2, LOW: 1 };
          if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
            return priorityOrder[b.priority] - priorityOrder[a.priority];
          }
          return b.confidence - a.confidence;
        });
        resolve(internSuggestions);
      }, 600);
    });
  }

  // Get suggestions by category
  async getSuggestionsByCategory(internId, category) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.suggestions.filter(s => 
          s.internId === internId && s.category === category && s.status === 'ACTIVE'
        );
        resolve(filtered);
      }, 300);
    });
  }

  // Get suggestions by priority
  async getSuggestionsByPriority(internId, priority) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = this.suggestions.filter(s => 
          s.internId === internId && s.priority === priority && s.status === 'ACTIVE'
        );
        resolve(filtered);
      }, 300);
    });
  }

  // Get suggestion by ID
  async getSuggestionById(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const suggestion = this.suggestions.find(s => s.id === id);
        if (suggestion) {
          resolve(suggestion);
        } else {
          reject(new Error('Suggestion not found'));
        }
      }, 200);
    });
  }

  // Accept a suggestion
  async acceptSuggestion(suggestionId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const suggestionIndex = this.suggestions.findIndex(s => s.id === suggestionId);
        if (suggestionIndex !== -1) {
          this.suggestions[suggestionIndex].status = 'ACCEPTED';
          this.suggestions[suggestionIndex].acceptedAt = new Date();
          resolve(this.suggestions[suggestionIndex]);
        } else {
          reject(new Error('Suggestion not found'));
        }
      }, 400);
    });
  }

  // Dismiss a suggestion
  async dismissSuggestion(suggestionId) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const suggestionIndex = this.suggestions.findIndex(s => s.id === suggestionId);
        if (suggestionIndex !== -1) {
          this.suggestions[suggestionIndex].status = 'DISMISSED';
          this.suggestions[suggestionIndex].dismissedAt = new Date();
          resolve(this.suggestions[suggestionIndex]);
        } else {
          reject(new Error('Suggestion not found'));
        }
      }, 300);
    });
  }

  // Generate new suggestions based on performance data
  async generateSuggestions(internId, performanceData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock AI-powered suggestion generation
        const newSuggestions = [];
        
        // Analyze performance data and generate suggestions
        if (performanceData.taskCompletionRate < 0.8) {
          newSuggestions.push({
            id: `sug-${Date.now()}-1`,
            internId,
            category: 'task_optimization',
            priority: 'HIGH',
            title: 'Improve Task Completion Rate',
            description: 'Your task completion rate could be improved with better planning and time management.',
            reasoning: `Current completion rate is ${(performanceData.taskCompletionRate * 100).toFixed(1)}%. Target is 80%+.`,
            confidence: 85,
            expectedImpact: 70,
            actionSteps: [
              'Break large tasks into smaller, manageable chunks',
              'Set realistic deadlines and buffer time',
              'Use task tracking tools more effectively',
              'Communicate blockers early to mentors'
            ],
            resources: [],
            tags: ['Task Management', 'Planning', 'Productivity'],
            status: 'ACTIVE',
            createdAt: new Date()
          });
        }

        if (performanceData.skillGaps && performanceData.skillGaps.length > 0) {
          performanceData.skillGaps.forEach(skill => {
            newSuggestions.push({
              id: `sug-${Date.now()}-${skill}`,
              internId,
              category: 'skill_development',
              priority: 'MEDIUM',
              title: `Improve ${skill} Skills`,
              description: `Focus on developing your ${skill} capabilities to meet project requirements.`,
              reasoning: `Skill gap identified in ${skill} based on recent assessments.`,
              confidence: 80,
              expectedImpact: 75,
              actionSteps: [
                `Find relevant ${skill} courses in Educational Resources`,
                `Practice ${skill} in current projects`,
                `Ask mentor for ${skill}-specific guidance`,
                `Set measurable ${skill} improvement goals`
              ],
              resources: [],
              tags: [skill, 'Skill Development', 'Learning'],
              status: 'ACTIVE',
              createdAt: new Date()
            });
          });
        }

        // Add new suggestions to the collection
        this.suggestions.push(...newSuggestions);
        resolve(newSuggestions);
      }, 800);
    });
  }

  // Get suggestion statistics
  async getSuggestionStats(internId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const internSuggestions = this.suggestions.filter(s => s.internId === internId);
        const stats = {
          total: internSuggestions.length,
          active: internSuggestions.filter(s => s.status === 'ACTIVE').length,
          accepted: internSuggestions.filter(s => s.status === 'ACCEPTED').length,
          dismissed: internSuggestions.filter(s => s.status === 'DISMISSED').length,
          byCategory: {
            skill_development: internSuggestions.filter(s => s.category === 'skill_development').length,
            performance_improvement: internSuggestions.filter(s => s.category === 'performance_improvement').length,
            learning_resources: internSuggestions.filter(s => s.category === 'learning_resources').length,
            task_optimization: internSuggestions.filter(s => s.category === 'task_optimization').length,
            career_guidance: internSuggestions.filter(s => s.category === 'career_guidance').length,
            time_management: internSuggestions.filter(s => s.category === 'time_management').length
          },
          byPriority: {
            HIGH: internSuggestions.filter(s => s.priority === 'HIGH').length,
            MEDIUM: internSuggestions.filter(s => s.priority === 'MEDIUM').length,
            LOW: internSuggestions.filter(s => s.priority === 'LOW').length
          },
          averageConfidence: internSuggestions.length > 0 
            ? (internSuggestions.reduce((sum, s) => sum + s.confidence, 0) / internSuggestions.length).toFixed(1)
            : 0,
          averageImpact: internSuggestions.length > 0
            ? (internSuggestions.reduce((sum, s) => sum + s.expectedImpact, 0) / internSuggestions.length).toFixed(1)
            : 0
        };
        resolve(stats);
      }, 400);
    });
  }

  // Get trending suggestions (most accepted across all interns)
  async getTrendingSuggestions() {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock trending logic - group by title and count acceptances
        const trendingMap = {};
        this.suggestions
          .filter(s => s.status === 'ACCEPTED')
          .forEach(s => {
            if (!trendingMap[s.title]) {
              trendingMap[s.title] = { ...s, acceptanceCount: 0 };
            }
            trendingMap[s.title].acceptanceCount++;
          });

        const trending = Object.values(trendingMap)
          .sort((a, b) => b.acceptanceCount - a.acceptanceCount)
          .slice(0, 5);

        resolve(trending);
      }, 500);
    });
  }

  // Refresh suggestions based on latest data
  async refreshSuggestions(internId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock refresh logic - mark old suggestions as stale and generate new ones
        const internSuggestions = this.suggestions.filter(s => s.internId === internId);
        
        // Simulate AI re-evaluation
        internSuggestions.forEach(suggestion => {
          // Randomly update confidence and impact based on "new data"
          suggestion.confidence = Math.min(95, suggestion.confidence + Math.random() * 10 - 5);
          suggestion.expectedImpact = Math.min(95, suggestion.expectedImpact + Math.random() * 10 - 5);
        });

        resolve(internSuggestions.filter(s => s.status === 'ACTIVE'));
      }, 700);
    });
  }

  // Get suggestions that complement current tasks
  async getTaskRelatedSuggestions(internId, currentTasks) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock logic to find suggestions related to current tasks
        const taskKeywords = currentTasks.flatMap(task => 
          task.title.toLowerCase().split(' ')
        );

        const relatedSuggestions = this.suggestions.filter(s => 
          s.internId === internId && 
          s.status === 'ACTIVE' &&
          s.tags.some(tag => 
            taskKeywords.some(keyword => 
              tag.toLowerCase().includes(keyword)
            )
          )
        );

        resolve(relatedSuggestions);
      }, 400);
    });
  }

  // Provide feedback on suggestion effectiveness
  async provideSuggestionFeedback(suggestionId, feedback) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const suggestionIndex = this.suggestions.findIndex(s => s.id === suggestionId);
        if (suggestionIndex !== -1) {
          if (!this.suggestions[suggestionIndex].feedback) {
            this.suggestions[suggestionIndex].feedback = [];
          }
          this.suggestions[suggestionIndex].feedback.push({
            ...feedback,
            timestamp: new Date()
          });
          resolve(this.suggestions[suggestionIndex]);
        } else {
          reject(new Error('Suggestion not found'));
        }
      }, 300);
    });
  }
}

export const automatedSuggestionsService = new AutomatedSuggestionsService();
