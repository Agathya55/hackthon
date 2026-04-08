// =============================================
// SkillForge AI — Main Application Controller
// =============================================

import CAREERS from './data/careers.js';
import { SKILLS } from './data/skills.js';
import SkillAnalyzer from './engine/analyzer.js';
import Recommender from './engine/recommender.js';
import ProgressTracker from './engine/progress.js';
import OnboardingUI from './ui/onboarding.js';
import AssessmentUI from './ui/assessment.js';
import DashboardUI from './ui/dashboard.js';
import RoadmapUI from './ui/roadmap.js';
import ChatbotUI from './ui/chatbot.js';

class App {
  constructor() {
    this.state = {
      currentView: 'landing',
      userName: '',
      careerId: '',
      careerTitle: '',
      userSkills: {},
      gapAnalysis: null,
      roadmap: null,
      onboardingData: null,
      assessmentResults: null
    };

    this.analyzer = new SkillAnalyzer();
    this.recommender = new Recommender();
    this.progress = new ProgressTracker();

    this.views = {};
    this.chatbot = null;

    this._loadState();
  }

  init() {
    // Cache view containers
    document.querySelectorAll('.view').forEach(v => {
      this.views[v.id.replace('view-', '')] = v;
    });

    // Initialize navigation
    this._setupNav();

    // Initialize chatbot
    this.chatbot = new ChatbotUI(this);
    this.chatbot.init();

    // Check if user has existing progress
    if (this.state.careerId && this.state.gapAnalysis) {
      this.navigateTo('dashboard');
    } else {
      this.navigateTo('landing');
    }
  }

  /**
   * Navigate to a different view
   */
  navigateTo(viewId) {
    // Hide all views
    Object.values(this.views).forEach(v => v.classList.remove('active'));

    // Show target view
    const view = this.views[viewId];
    if (view) {
      view.classList.add('active');
      this.state.currentView = viewId;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update nav
    document.querySelectorAll('.nav-links button, .nav-links a').forEach(link => {
      link.classList.toggle('active', link.dataset.view === viewId);
    });

    // Show/hide nav
    const nav = document.querySelector('.top-nav');
    if (viewId === 'landing') {
      nav.classList.add('nav-hidden');
    } else {
      nav.classList.remove('nav-hidden');
    }

    // Render the view
    switch (viewId) {
      case 'landing': this._renderLanding(); break;
      case 'onboarding': this._renderOnboarding(); break;
      case 'assessment': this._renderAssessment(); break;
      case 'dashboard': this._renderDashboard(); break;
      case 'roadmap': this._renderRoadmap(); break;
    }
  }

  /**
   * Get careers data
   */
  getCareers() {
    return CAREERS;
  }

  /**
   * Show toast notification
   */
  showToast(title, message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">🎉</span>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  // --- Private Methods ---

  _setupNav() {
    document.querySelectorAll('[data-view]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.navigateTo(link.dataset.view);
      });
    });
  }

  _renderLanding() {
    const container = this.views['landing'];
    container.innerHTML = `
      <div class="landing-hero">
        <div class="hero-badge">
          ✨ AI-Powered Career Development Platform
        </div>
        <h1 class="hero-title">
          Master Your Skills,<br>
          <span class="text-gradient">Shape Your Future</span>
        </h1>
        <p class="hero-description">
          SkillForge AI analyzes your current abilities, identifies skill gaps, and creates a personalized 
          learning roadmap tailored to your dream career — with progress tracking and AI mentorship.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-lg" id="btn-get-started">
            🚀 Get Started Free
          </button>
          <button class="btn btn-secondary btn-lg" id="btn-learn-more">
            Learn More ↓
          </button>
        </div>

        <div class="hero-stats">
          <div class="stat-card">
            <div class="stat-value">6+</div>
            <div class="stat-label">Career Paths</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">80+</div>
            <div class="stat-label">Skills Tracked</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">50+</div>
            <div class="stat-label">Curated Courses</div>
          </div>
        </div>

        <div class="hero-features">
          <div class="glass-card feature-card interactive">
            <div class="feature-icon" style="background: rgba(139, 92, 246, 0.15);">🎯</div>
            <h3>Skill Gap Analysis</h3>
            <p>Our AI compares your abilities against industry requirements and pinpoints exactly where you need to improve.</p>
          </div>
          <div class="glass-card feature-card interactive">
            <div class="feature-icon" style="background: rgba(6, 182, 212, 0.15);">🗺️</div>
            <h3>Custom Learning Roadmaps</h3>
            <p>Receive a structured, phase-by-phase learning plan with hand-picked courses, projects, and milestones.</p>
          </div>
          <div class="glass-card feature-card interactive">
            <div class="feature-icon" style="background: rgba(16, 185, 129, 0.15);">📈</div>
            <h3>Progress Tracking</h3>
            <p>Track your learning streaks, earn XP and badges, and watch your career readiness score climb.</p>
          </div>
          <div class="glass-card feature-card interactive">
            <div class="feature-icon" style="background: rgba(245, 158, 11, 0.15);">🤖</div>
            <h3>AI Mentor Chatbot</h3>
            <p>Get 24/7 personalized guidance, study tips, and motivation from your AI-powered learning assistant.</p>
          </div>
          <div class="glass-card feature-card interactive">
            <div class="feature-icon" style="background: rgba(244, 63, 94, 0.15);">📊</div>
            <h3>Smart Assessments</h3>
            <p>Take adaptive quizzes that accurately measure your skill level across multiple categories.</p>
          </div>
          <div class="glass-card feature-card interactive">
            <div class="feature-icon" style="background: rgba(99, 102, 241, 0.15);">💼</div>
            <h3>Job & Cert Matcher</h3>
            <p>Discover job opportunities and certifications that match your growing skill set in real-time.</p>
          </div>
        </div>
      </div>`;

    document.getElementById('btn-get-started')?.addEventListener('click', () => {
      this.navigateTo('onboarding');
    });

    document.getElementById('btn-learn-more')?.addEventListener('click', () => {
      const features = container.querySelector('.hero-features');
      features?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  _renderOnboarding() {
    const onboarding = new OnboardingUI(this.views['onboarding'], (userData) => {
      this.state.onboardingData = userData;
      this.state.userName = userData.name;
      this.state.careerId = userData.careerId;
      this.state.careerTitle = CAREERS[userData.careerId]?.title || '';

      // Pre-fill skills from self-report
      const baseSkills = {};
      const expMultiplier = { student: 0.2, entry: 0.3, junior: 0.4, mid: 0.6, senior: 0.75, expert: 0.85 };
      const mult = expMultiplier[userData.experienceLevel] || 0.3;

      for (const skillId of userData.currentSkills) {
        baseSkills[skillId] = Math.round(30 + mult * 40 + Math.random() * 10);
      }

      this.state.userSkills = baseSkills;
      this._saveState();

      // Navigate to assessment
      this.navigateTo('assessment');
    });
    onboarding.render();
  }

  _renderAssessment() {
    const career = CAREERS[this.state.careerId];
    if (!career) {
      this.navigateTo('onboarding');
      return;
    }

    const assessment = new AssessmentUI(this.views['assessment'], (assessedSkills, results) => {
      this.state.userSkills = assessedSkills;
      this.state.assessmentResults = results;

      // Run gap analysis
      this.state.gapAnalysis = this.analyzer.analyze(assessedSkills, this.state.careerId);

      // Generate roadmap
      this.state.roadmap = this.recommender.generateRoadmap(
        this.state.gapAnalysis,
        {
          hoursPerWeek: this.state.onboardingData?.hoursPerWeek || 10,
          preferredFormat: this.state.onboardingData?.preferredFormat || 'any'
        }
      );

      // Initialize progress
      this.progress.init({
        name: this.state.userName,
        careerId: this.state.careerId
      });
      this.progress.logAssessmentComplete(results.accuracy);
      this.progress.logDailyActivity();

      this._saveState();
      this.navigateTo('dashboard');
    });

    assessment.start(
      career.requiredSkills,
      { ...this.state.userSkills },
      this.state.onboardingData?.resumeText || ''
    );
  }

  _renderDashboard() {
    if (!this.state.gapAnalysis) {
      this.navigateTo('onboarding');
      return;
    }

    const stats = this.progress.getStats();
    const badges = this.progress.getBadges();
    const heatmap = this.progress.getHeatmapData();
    const radarData = this.analyzer.getRadarData(this.state.userSkills, this.state.careerId);

    const dashboard = new DashboardUI(this.views['dashboard'], this);
    dashboard.render(this.state.gapAnalysis, stats, this.state.roadmap, badges, heatmap, radarData);
  }

  _renderRoadmap() {
    if (!this.state.roadmap) {
      this.navigateTo('dashboard');
      return;
    }

    const roadmap = new RoadmapUI(this.views['roadmap'], this);
    roadmap.render(this.state.roadmap, this.state.gapAnalysis);
  }

  _saveState() {
    try {
      const toSave = {
        userName: this.state.userName,
        careerId: this.state.careerId,
        careerTitle: this.state.careerTitle,
        userSkills: this.state.userSkills,
        gapAnalysis: this.state.gapAnalysis,
        roadmap: this.state.roadmap,
        onboardingData: this.state.onboardingData,
        assessmentResults: this.state.assessmentResults
      };
      localStorage.setItem('skillforge_state', JSON.stringify(toSave));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }

  _loadState() {
    try {
      const saved = localStorage.getItem('skillforge_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(this.state, parsed);
      }
    } catch (e) {
      console.warn('Failed to load state:', e);
    }
  }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();

  // Expose for debugging
  window.skillforgeApp = app;
});
