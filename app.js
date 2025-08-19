// SETH PCB Manufacturing Plant - Cost Coverage Analysis Application
// Financial data and scenarios
const INVESTMENT_DATA = {
  initialInvestment: 138.3, // Million USD
  scenarios: [
    {
      id: 1,
      name: "السوق المحلي فقط",
      description: "التركيز على السوق المصري المحلي بحصة 3% من السوق",
      marketShare: "3% من السوق المحلي",
      year1Revenue: 30.9,
      year10Revenue: 45.9,
      year1Profit: 2.1,
      year10Profit: 3.7,
      totalProfit: 28.8,
      roi: 20.8,
      averageAnnualProfit: 2.9,
      paybackPeriod: "لم يسترد",
      riskLevel: "منخفض",
      marketSize: "985 مليون دولار"
    },
    {
      id: 2,
      name: "السوق المحلي + الشرق الأوسط وأفريقيا",
      description: "التوسع في الأسواق الإقليمية بحصص 8% محلياً و 2.5% إقليمياً",
      marketShare: "8% محلي + 2.5% إقليمي",
      year1Revenue: 122.1,
      year10Revenue: 179.9,
      year1Profit: 14.2,
      year10Profit: 21.6,
      totalProfit: 176.8,
      roi: 127.9,
      averageAnnualProfit: 17.7,
      paybackPeriod: "9 سنوات",
      riskLevel: "متوسط",
      marketSize: "2.5 مليار دولار"
    },
    {
      id: 3,
      name: "السوق المحلي + التصدير العالمي",
      description: "دخول السوق العالمي بحصة 15% محلياً و 0.8% عالمياً",
      marketShare: "15% محلي + 0.8% عالمي",
      year1Revenue: 875.2,
      year10Revenue: 1396.5,
      year1Profit: 129.4,
      year10Profit: 207.9,
      totalProfit: 1659.6,
      roi: 1200.3,
      averageAnnualProfit: 166.0,
      paybackPeriod: "2 سنة",
      riskLevel: "متوسط إلى مرتفع",
      marketSize: "85.4 مليار دولار"
    },
    {
      id: 4,
      name: "السوق المحلي + العالمي + الشراكات العالمية",
      description: "شراكات مع سامسونج وشركات عالمية أخرى + مكافأة 15%",
      marketShare: "20% محلي + 1.2% عالمي + شراكات",
      year1Revenue: 1480.1,
      year10Revenue: 2364.9,
      year1Profit: 176.4,
      year10Profit: 283.1,
      totalProfit: 2260.6,
      roi: 1635.1,
      averageAnnualProfit: 226.1,
      paybackPeriod: "1 سنة",
      riskLevel: "متوسط",
      marketSize: "85.4+ مليار دولار"
    },
    {
      id: 5,
      name: "السوق المحلي + العالمي + الشراكات + إنتاج اللوحات الأم",
      description: "إضافة إنتاج اللوحات الأم لـ ASUS, MSI, Gigabyte + مكافأة 20%",
      marketShare: "25% محلي + 1.5% عالمي + 0.5% لوحات أم",
      year1Revenue: 1977.0,
      year10Revenue: 3143.6,
      year1Profit: 337.6,
      year10Profit: 538.5,
      totalProfit: 4311.3,
      roi: 3118.3,
      averageAnnualProfit: 431.1,
      paybackPeriod: "1 سنة",
      riskLevel: "مرتفع",
      marketSize: "93+ مليار دولار"
    }
  ]
};

class SETHFinancialApp {
  constructor() {
    this.currentScenario = 3; // Default to scenario 3
    this.isNavOpen = false;
    this.countersAnimated = false;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.initializeNavigation();
    this.initializeCounters();
    this.initializeScenarioCards();
    this.initializeCalculator();
    this.setupScrollEffects();
    this.loadScenarioDetails(this.currentScenario);
    console.log('SETH Financial App initialized successfully');
  }

  setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleMobileMenu();
      });
      console.log('Mobile menu toggle initialized');
    }

    // Navigation links - Fixed navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('href');
        console.log('Navigating to:', target);
        this.scrollToSection(target);
        this.setActiveNavLink(link);
        if (this.isNavOpen) {
          this.toggleMobileMenu();
        }
      });
    });

    // Scenario buttons
    document.querySelectorAll('.scenario-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const scenarioId = parseInt(btn.getAttribute('data-scenario'));
        console.log('Loading scenario:', scenarioId);
        this.loadScenarioDetails(scenarioId);
        this.scrollToSection('#analysis');
      });
    });

    // Scenario selector dropdown - Fixed
    const scenarioSelect = document.getElementById('scenario-select');
    if (scenarioSelect) {
      scenarioSelect.addEventListener('change', (e) => {
        this.currentScenario = parseInt(e.target.value);
        console.log('Scenario changed to:', this.currentScenario);
        this.loadScenarioDetails(this.currentScenario);
        this.updateCalculator();
      });
    }

    // Compare all button - Fixed and made visible
    const compareBtn = document.getElementById('compare-all');
    if (compareBtn) {
      compareBtn.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Showing comparison of all scenarios');
        this.showAllScenariosComparison();
      });
    }

    // Calculator inputs
    this.setupCalculatorEventListeners();

    // Export and print functionality
    const exportBtn = document.getElementById('export-results');
    const printBtn = document.getElementById('print-summary');
    
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportResults());
    }
    
    if (printBtn) {
      printBtn.addEventListener('click', () => this.printSummary());
    }

    // Scroll events
    window.addEventListener('scroll', this.handleScroll.bind(this));
    
    // Resize events
    window.addEventListener('resize', this.handleResize.bind(this));

    // Keyboard navigation
    document.addEventListener('keydown', this.handleKeyboard.bind(this));

    console.log('All event listeners set up successfully');
  }

  toggleMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    this.isNavOpen = !this.isNavOpen;
    
    if (menuToggle && navMenu) {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      // Update ARIA attributes
      menuToggle.setAttribute('aria-expanded', this.isNavOpen.toString());
      
      console.log('Mobile menu toggled:', this.isNavOpen);
      
      // Trap focus when menu is open
      if (this.isNavOpen) {
        this.trapFocus(navMenu);
      }
    }
  }

  initializeNavigation() {
    // Set up intersection observer for active navigation
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
          if (targetLink) {
            this.setActiveNavLink(targetLink);
          }
        }
      });
    }, {
      rootMargin: '-20% 0% -60% 0%'
    });
    
    sections.forEach(section => observer.observe(section));
    console.log('Navigation observer initialized for', sections.length, 'sections');
  }

  setActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    activeLink.classList.add('active');
  }

  scrollToSection(target) {
    const element = document.querySelector(target);
    if (element) {
      const navbar = document.querySelector('.navbar');
      const navbarHeight = navbar ? navbar.offsetHeight : 80;
      const elementPosition = element.offsetTop - navbarHeight - 20;
      
      window.scrollTo({
        top: Math.max(0, elementPosition),
        behavior: 'smooth'
      });
      
      console.log('Scrolled to section:', target);
    } else {
      console.warn('Section not found:', target);
    }
  }

  initializeCounters() {
    const counterElements = document.querySelectorAll('[data-target]');
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.countersAnimated) {
          this.animateCounters();
          this.countersAnimated = true;
        }
      });
    }, { threshold: 0.5 });
    
    counterElements.forEach(el => counterObserver.observe(el));
    console.log('Counter animation initialized for', counterElements.length, 'elements');
  }

  animateCounters() {
    const counters = document.querySelectorAll('[data-target]');
    
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 2000;
      const start = performance.now();
      
      const animate = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = target * this.easeOutQuart(progress);
        
        // Format the number appropriately
        let displayValue = current;
        if (target >= 1000) {
          displayValue = Math.floor(current).toLocaleString();
        } else {
          displayValue = current.toFixed(1);
        }
        
        counter.textContent = displayValue;
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    });
    
    console.log('Counter animations started');
  }

  easeOutQuart(t) {
    return 1 - (--t) * t * t * t;
  }

  initializeScenarioCards() {
    document.querySelectorAll('.scenario-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Don't trigger if clicking on the button
        if (e.target.classList.contains('scenario-btn')) return;
        
        const scenarioId = parseInt(card.getAttribute('data-scenario'));
        this.highlightScenarioCard(card);
        this.loadScenarioDetails(scenarioId);
        this.scrollToSection('#analysis');
      });
    });
    
    console.log('Scenario cards initialized');
  }

  highlightScenarioCard(selectedCard) {
    document.querySelectorAll('.scenario-card').forEach(card => {
      card.classList.remove('selected');
    });
    selectedCard.classList.add('selected');
  }

  loadScenarioDetails(scenarioId) {
    const scenario = INVESTMENT_DATA.scenarios.find(s => s.id === scenarioId);
    if (!scenario) {
      console.error('Scenario not found:', scenarioId);
      return;
    }

    this.currentScenario = scenarioId;
    this.updateScenarioSelect(scenarioId);
    this.renderScenarioDetails(scenario);
    this.updateCalculator();
    
    console.log('Loaded scenario details for:', scenario.name);
  }

  updateScenarioSelect(scenarioId) {
    const select = document.getElementById('scenario-select');
    if (select) {
      select.value = scenarioId.toString();
    }
  }

  renderScenarioDetails(scenario) {
    const detailsContainer = document.getElementById('scenario-details');
    if (!detailsContainer) {
      console.error('Scenario details container not found');
      return;
    }

    const breakEvenYear = this.calculateBreakEvenYear(scenario);
    const monthlyRevenue = (scenario.year1Revenue / 12).toFixed(1);
    const profitMargin = ((scenario.year1Profit / scenario.year1Revenue) * 100).toFixed(1);

    detailsContainer.innerHTML = `
      <div class="scenario-detail-header">
        <h3>${scenario.name}</h3>
        <span class="scenario-risk risk-${this.getRiskClass(scenario.riskLevel)}">${scenario.riskLevel} المخاطر</span>
      </div>
      
      <div class="scenario-overview">
        <p class="scenario-desc">${scenario.description}</p>
        <p class="market-info"><strong>حجم السوق المستهدف:</strong> ${scenario.marketSize}</p>
        <p class="market-share"><strong>الحصة السوقية:</strong> ${scenario.marketShare}</p>
      </div>

      <div class="financial-metrics-grid">
        <div class="metric-card">
          <h4>الإيرادات السنة الأولى</h4>
          <div class="metric-value">$${scenario.year1Revenue.toFixed(1)}M</div>
          <div class="metric-sub">$${monthlyRevenue}M شهرياً</div>
        </div>
        
        <div class="metric-card">
          <h4>الإيرادات السنة العاشرة</h4>
          <div class="metric-value">$${scenario.year10Revenue.toFixed(1)}M</div>
          <div class="metric-growth">نمو ${((scenario.year10Revenue / scenario.year1Revenue - 1) * 100).toFixed(1)}%</div>
        </div>
        
        <div class="metric-card">
          <h4>الربح السنة الأولى</h4>
          <div class="metric-value">$${scenario.year1Profit.toFixed(1)}M</div>
          <div class="metric-sub">هامش ربح ${profitMargin}%</div>
        </div>
        
        <div class="metric-card">
          <h4>إجمالي الأرباح (10 سنوات)</h4>
          <div class="metric-value highlight">$${this.formatLargeNumber(scenario.totalProfit)}M</div>
          <div class="metric-sub">متوسط $${scenario.averageAnnualProfit.toFixed(1)}M سنوياً</div>
        </div>
        
        <div class="metric-card">
          <h4>عائد الاستثمار</h4>
          <div class="metric-value roi">${scenario.roi.toFixed(1)}%</div>
          <div class="metric-sub">على مدى 10 سنوات</div>
        </div>
        
        <div class="metric-card">
          <h4>فترة الاسترداد</h4>
          <div class="metric-value payback">${scenario.paybackPeriod}</div>
          <div class="metric-sub">${breakEvenYear ? `نقطة التعادل: السنة ${breakEvenYear}` : 'استثمار طويل الأمد'}</div>
        </div>
      </div>

      <div class="scenario-analysis">
        <div class="analysis-section">
          <h4>تحليل المخاطر والفرص</h4>
          ${this.generateRiskAnalysis(scenario)}
        </div>
        
        <div class="analysis-section">
          <h4>التوقعات المالية التفصيلية</h4>
          ${this.generateYearlyProjection(scenario)}
        </div>
      </div>
    `;
  }

  formatLargeNumber(num) {
    if (num >= 1000) {
      return (num / 1000).toFixed(2) + 'B';
    }
    return num.toFixed(1);
  }

  getRiskClass(riskLevel) {
    const riskMap = {
      'منخفض': 'low',
      'متوسط': 'medium',
      'متوسط إلى مرتفع': 'medium-high',
      'مرتفع': 'high'
    };
    return riskMap[riskLevel] || 'medium';
  }

  calculateBreakEvenYear(scenario) {
    let cumulativeProfit = 0;
    const annualGrowthRate = Math.pow(scenario.year10Profit / scenario.year1Profit, 1/9) - 1;
    
    for (let year = 1; year <= 10; year++) {
      const yearProfit = scenario.year1Profit * Math.pow(1 + annualGrowthRate, year - 1);
      cumulativeProfit += yearProfit;
      
      if (cumulativeProfit >= INVESTMENT_DATA.initialInvestment) {
        return year;
      }
    }
    return null;
  }

  generateRiskAnalysis(scenario) {
    const riskFactors = {
      1: {
        pros: ['مخاطر منخفضة', 'سوق مضمون', 'سهولة الإدارة'],
        cons: ['عائد محدود', 'لا يحقق الاسترداد', 'نمو بطيء']
      },
      2: {
        pros: ['نمو متوسط', 'تنويع السوق', 'مخاطر محسوبة'],
        cons: ['يتطلب وقت للاسترداد', 'منافسة إقليمية', 'تحديات لوجستية']
      },
      3: {
        pros: ['عائد ممتاز', 'نمو سريع', 'سوق واسع'],
        cons: ['منافسة عالمية', 'تقلبات العملة', 'تحديات تنظيمية']
      },
      4: {
        pros: ['شراكات قوية', 'عائد عالي', 'استرداد سريع'],
        cons: ['اعتماد على الشركاء', 'تعقيد الإدارة', 'مشاركة الأرباح']
      },
      5: {
        pros: ['أعلى عائد', 'تنويع المنتجات', 'قيمة مضافة عالية'],
        cons: ['مخاطر تقنية عالية', 'استثمار إضافي', 'منافسة شديدة']
      }
    };

    const factors = riskFactors[scenario.id] || riskFactors[3];
    
    return `
      <div class="risk-analysis-grid">
        <div class="pros-section">
          <h5>نقاط القوة والفرص</h5>
          <ul>
            ${factors.pros.map(pro => `<li class="pro-item">✓ ${pro}</li>`).join('')}
          </ul>
        </div>
        <div class="cons-section">
          <h5>المخاطر والتحديات</h5>
          <ul>
            ${factors.cons.map(con => `<li class="con-item">⚠ ${con}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  generateYearlyProjection(scenario) {
    const revenueGrowth = Math.pow(scenario.year10Revenue / scenario.year1Revenue, 1/9) - 1;
    const profitGrowth = Math.pow(scenario.year10Profit / scenario.year1Profit, 1/9) - 1;
    
    let tableHTML = `
      <div class="projection-table-wrapper">
        <table class="projection-table">
          <thead>
            <tr>
              <th>السنة</th>
              <th>الإيرادات (مليون $)</th>
              <th>الربح السنوي (مليون $)</th>
              <th>الربح التراكمي (مليون $)</th>
              <th>معدل العائد التراكمي</th>
            </tr>
          </thead>
          <tbody>
    `;
    
    let cumulativeProfit = 0;
    
    for (let year = 1; year <= 10; year++) {
      const revenue = scenario.year1Revenue * Math.pow(1 + revenueGrowth, year - 1);
      const profit = scenario.year1Profit * Math.pow(1 + profitGrowth, year - 1);
      cumulativeProfit += profit;
      const cumulativeROI = ((cumulativeProfit / INVESTMENT_DATA.initialInvestment) * 100);
      
      const isBreakEven = cumulativeProfit >= INVESTMENT_DATA.initialInvestment && 
                         (year === 1 || (scenario.year1Profit * Math.pow(1 + profitGrowth, year - 2)) + 
                         (cumulativeProfit - profit) < INVESTMENT_DATA.initialInvestment);
      
      tableHTML += `
        <tr ${isBreakEven ? 'class="break-even-row"' : ''}>
          <td>${year}</td>
          <td>${revenue.toFixed(1)}</td>
          <td>${profit.toFixed(1)}</td>
          <td>${cumulativeProfit.toFixed(1)}</td>
          <td class="${cumulativeROI >= 100 ? 'positive-roi' : 'negative-roi'}">${cumulativeROI.toFixed(1)}%</td>
        </tr>
      `;
    }
    
    tableHTML += `
          </tbody>
        </table>
      </div>
    `;
    
    return tableHTML;
  }

  showAllScenariosComparison() {
    const detailsContainer = document.getElementById('scenario-details');
    if (!detailsContainer) return;

    let comparisonHTML = `
      <div class="comparison-header">
        <h3>مقارنة جميع السيناريوهات</h3>
        <p>مقارنة شاملة لجميع السيناريوهات الاستثمارية الخمسة</p>
      </div>
      
      <div class="comparison-table-wrapper">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>السيناريو</th>
              <th>إجمالي الأرباح</th>
              <th>عائد الاستثمار</th>
              <th>فترة الاسترداد</th>
              <th>المخاطر</th>
              <th>التوصية</th>
            </tr>
          </thead>
          <tbody>
    `;

    INVESTMENT_DATA.scenarios.forEach((scenario, index) => {
      const recommendationClass = this.getRecommendationClass(scenario.roi);
      const recommendation = this.getRecommendation(scenario);
      
      comparisonHTML += `
        <tr class="scenario-row" data-scenario="${scenario.id}">
          <td class="scenario-name">
            <strong>${scenario.name}</strong>
            <br><small>${scenario.marketShare}</small>
          </td>
          <td class="profit-amount">$${this.formatLargeNumber(scenario.totalProfit)}M</td>
          <td class="roi-value">${scenario.roi.toFixed(1)}%</td>
          <td class="payback-period">${scenario.paybackPeriod}</td>
          <td class="risk-level">
            <span class="risk-badge risk-${this.getRiskClass(scenario.riskLevel)}">${scenario.riskLevel}</span>
          </td>
          <td class="recommendation">
            <span class="rec-badge ${recommendationClass}">${recommendation}</span>
          </td>
        </tr>
      `;
    });

    comparisonHTML += `
          </tbody>
        </table>
      </div>
      
      <div class="comparison-insights">
        <div class="insight-cards">
          <div class="insight-card best-roi">
            <h4>أفضل عائد استثمار</h4>
            <p><strong>السيناريو الخامس:</strong> 3,118.3% عائد بأرباح $4.31 مليار</p>
          </div>
          <div class="insight-card balanced">
            <h4>الأكثر توازناً</h4>
            <p><strong>السيناريو الرابع:</strong> عائد ممتاز مع مخاطر محسوبة</p>
          </div>
          <div class="insight-card conservative">
            <h4>الاستثمار المحافظ</h4>
            <p><strong>السيناريو الثاني:</strong> نمو مستدام مع مخاطر منخفضة</p>
          </div>
        </div>
      </div>
    `;

    detailsContainer.innerHTML = comparisonHTML;

    // Add click handlers for scenario rows
    document.querySelectorAll('.scenario-row').forEach(row => {
      row.addEventListener('click', () => {
        const scenarioId = parseInt(row.getAttribute('data-scenario'));
        this.loadScenarioDetails(scenarioId);
      });
    });
    
    console.log('All scenarios comparison displayed');
  }

  getRecommendationClass(roi) {
    if (roi >= 2000) return 'excellent';
    if (roi >= 1000) return 'very-good';
    if (roi >= 100) return 'good';
    return 'limited';
  }

  getRecommendation(scenario) {
    if (scenario.roi >= 2000) return 'ممتاز';
    if (scenario.roi >= 1000) return 'جيد جداً';
    if (scenario.roi >= 100) return 'جيد';
    return 'محدود';
  }

  setupCalculatorEventListeners() {
    const investmentSlider = document.getElementById('investment-amount');
    const investmentDisplay = document.getElementById('investment-display');
    const scenarioChoice = document.getElementById('scenario-choice');
    const timeHorizon = document.getElementById('time-horizon');
    const timeDisplay = document.getElementById('time-display');
    const calculateBtn = document.getElementById('calculate-roi');

    if (investmentSlider && investmentDisplay) {
      investmentSlider.addEventListener('input', (e) => {
        investmentDisplay.textContent = `$${e.target.value}M`;
        this.updateCalculator();
      });
    }

    if (scenarioChoice) {
      scenarioChoice.addEventListener('change', () => {
        console.log('Calculator scenario changed');
        this.updateCalculator();
      });
    }

    if (timeHorizon && timeDisplay) {
      timeHorizon.addEventListener('input', (e) => {
        const years = e.target.value;
        timeDisplay.textContent = `${years} سنوات`;
        this.updateCalculator();
      });
    }

    if (calculateBtn) {
      calculateBtn.addEventListener('click', () => {
        this.updateCalculator();
        this.scrollToSection('#roi-chart');
      });
    }
    
    console.log('Calculator event listeners set up');
  }

  initializeCalculator() {
    this.updateCalculator();
    console.log('Calculator initialized');
  }

  updateCalculator() {
    const investmentSlider = document.getElementById('investment-amount');
    const scenarioChoice = document.getElementById('scenario-choice');
    const timeHorizon = document.getElementById('time-horizon');

    if (!investmentSlider || !scenarioChoice || !timeHorizon) {
      console.warn('Calculator elements not found');
      return;
    }

    const investment = parseFloat(investmentSlider.value);
    const scenarioId = parseInt(scenarioChoice.value || this.currentScenario);
    const years = parseInt(timeHorizon.value);

    const scenario = INVESTMENT_DATA.scenarios.find(s => s.id === scenarioId);
    if (!scenario) {
      console.error('Scenario not found for calculator:', scenarioId);
      return;
    }

    // Calculate scaled results based on investment amount
    const scaleFactor = investment / INVESTMENT_DATA.initialInvestment;
    const timeScaleFactor = years / 10;

    const scaledProfit = scenario.totalProfit * scaleFactor * timeScaleFactor;
    const scaledROI = (scaledProfit / investment) * 100;
    const scaledAnnualProfit = scenario.averageAnnualProfit * scaleFactor;

    // Update display
    this.updateCalculatorDisplay({
      roi: scaledROI,
      profit: scaledProfit,
      payback: scenario.paybackPeriod,
      annual: scaledAnnualProfit
    });

    // Update chart if canvas exists
    this.updateROIChart(scenario, investment, years);
  }

  updateCalculatorDisplay(results) {
    const roiElement = document.getElementById('calculated-roi');
    const profitElement = document.getElementById('calculated-profit');
    const paybackElement = document.getElementById('calculated-payback');
    const annualElement = document.getElementById('calculated-annual');

    if (roiElement) {
      roiElement.textContent = `${results.roi.toFixed(1)}%`;
    }

    if (profitElement) {
      if (results.profit >= 1000) {
        profitElement.textContent = `$${(results.profit / 1000).toFixed(2)}B`;
      } else {
        profitElement.textContent = `$${results.profit.toFixed(1)}M`;
      }
    }

    if (paybackElement) {
      paybackElement.textContent = results.payback;
    }

    if (annualElement) {
      annualElement.textContent = `$${results.annual.toFixed(1)}M`;
    }
    
    console.log('Calculator display updated');
  }

  updateROIChart(scenario, investment, years) {
    const canvas = document.getElementById('roi-chart');
    if (!canvas) {
      console.warn('ROI chart canvas not found');
      return;
    }

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Chart styling
    const margin = { top: 40, right: 40, bottom: 60, left: 80 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    // Generate data points
    const dataPoints = [];
    const revenueGrowth = Math.pow(scenario.year10Revenue / scenario.year1Revenue, 1/9) - 1;
    const profitGrowth = Math.pow(scenario.year10Profit / scenario.year1Profit, 1/9) - 1;
    const scaleFactor = investment / INVESTMENT_DATA.initialInvestment;

    let cumulativeProfit = 0;
    for (let year = 0; year <= years; year++) {
      if (year === 0) {
        dataPoints.push({ year, cumulative: 0, annual: 0 });
      } else {
        const annualProfit = scenario.year1Profit * Math.pow(1 + profitGrowth, year - 1) * scaleFactor;
        cumulativeProfit += annualProfit;
        dataPoints.push({ year, cumulative: cumulativeProfit, annual: annualProfit });
      }
    }

    // Find max value for scaling
    const maxValue = Math.max(...dataPoints.map(d => d.cumulative), investment);
    const investmentLine = investment;

    // Draw chart background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(margin.left, margin.top, chartWidth, chartHeight);

    // Draw grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    for (let i = 0; i <= 10; i++) {
      const y = margin.top + (chartHeight * i / 10);
      ctx.beginPath();
      ctx.moveTo(margin.left, y);
      ctx.lineTo(margin.left + chartWidth, y);
      ctx.stroke();
    }
    
    // Vertical grid lines
    for (let i = 0; i <= years; i++) {
      const x = margin.left + (chartWidth * i / years);
      ctx.beginPath();
      ctx.moveTo(x, margin.top);
      ctx.lineTo(x, margin.top + chartHeight);
      ctx.stroke();
    }

    // Draw investment line (break-even)
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    const investmentY = margin.top + chartHeight - ((investment / maxValue) * chartHeight);
    ctx.beginPath();
    ctx.moveTo(margin.left, investmentY);
    ctx.lineTo(margin.left + chartWidth, investmentY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw profit line
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    dataPoints.forEach((point, index) => {
      const x = margin.left + (chartWidth * point.year / years);
      const y = margin.top + chartHeight - ((point.cumulative / maxValue) * chartHeight);
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();

    // Add data points
    ctx.fillStyle = '#059669';
    dataPoints.forEach(point => {
      const x = margin.left + (chartWidth * point.year / years);
      const y = margin.top + chartHeight - ((point.cumulative / maxValue) * chartHeight);
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });

    // Draw axes
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 2;
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(margin.left, margin.top);
    ctx.lineTo(margin.left, margin.top + chartHeight);
    ctx.stroke();
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(margin.left, margin.top + chartHeight);
    ctx.lineTo(margin.left + chartWidth, margin.top + chartHeight);
    ctx.stroke();

    // Add labels
    ctx.fillStyle = '#374151';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    
    // X-axis labels (years)
    for (let i = 0; i <= years; i += Math.max(1, Math.floor(years / 10))) {
      const x = margin.left + (chartWidth * i / years);
      ctx.fillText(i.toString(), x, height - 20);
    }
    
    // Y-axis labels
    ctx.textAlign = 'right';
    for (let i = 0; i <= 10; i += 2) {
      const y = margin.top + chartHeight - (chartHeight * i / 10);
      const value = (maxValue * i / 10);
      if (value >= 1000) {
        ctx.fillText(`$${(value / 1000).toFixed(1)}B`, margin.left - 10, y + 5);
      } else {
        ctx.fillText(`$${value.toFixed(0)}M`, margin.left - 10, y + 5);
      }
    }

    // Chart title
    ctx.textAlign = 'center';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('الأرباح التراكمية مقابل الاستثمار الأولي', width / 2, 25);

    // Legend
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';
    
    // Profit line legend
    ctx.fillStyle = '#059669';
    ctx.fillRect(width - 150, 50, 15, 3);
    ctx.fillStyle = '#374151';
    ctx.fillText('الأرباح التراكمية', width - 10, 55);
    
    // Investment line legend
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(width - 150, 70, 15, 3);
    ctx.fillStyle = '#374151';
    ctx.fillText('الاستثمار الأولي', width - 10, 75);

    console.log('ROI chart updated');
  }

  exportResults() {
    const scenario = INVESTMENT_DATA.scenarios.find(s => s.id === this.currentScenario);
    if (!scenario) return;

    const data = {
      scenario: scenario.name,
      roi: scenario.roi,
      totalProfit: scenario.totalProfit,
      paybackPeriod: scenario.paybackPeriod,
      riskLevel: scenario.riskLevel,
      exportDate: new Date().toLocaleDateString('ar-EG')
    };

    const jsonData = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `seth-financial-analysis-${scenario.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log('Results exported');
  }

  printSummary() {
    window.print();
  }

  setupScrollEffects() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });
    }

    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.summary-card, .scenario-card, .advantage-item, .stat-box');
    
    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    animateElements.forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      animationObserver.observe(element);
    });
    
    console.log('Scroll effects initialized');
  }

  handleScroll() {
    // Update navbar scroll state
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  handleResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && this.isNavOpen) {
      this.toggleMobileMenu();
    }

    // Redraw chart if visible
    const canvas = document.getElementById('roi-chart');
    if (canvas && this.isElementInViewport(canvas)) {
      this.updateCalculator();
    }
  }

  handleKeyboard(e) {
    // Handle keyboard navigation
    if (e.key === 'Escape' && this.isNavOpen) {
      this.toggleMobileMenu();
    }

    // Handle Enter key on interactive elements
    if (e.key === 'Enter') {
      const focused = document.activeElement;
      if (focused.classList.contains('scenario-card')) {
        focused.click();
      }
    }
  }

  trapFocus(container) {
    const focusableElements = container.querySelectorAll(
      'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    container.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    });

    // Focus first element
    if (firstElement) {
      firstElement.focus();
    }
  }

  isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const app = new SETHFinancialApp();
  
  // Add some custom CSS styles for dynamic elements
  const style = document.createElement('style');
  style.textContent = `
    .scenario-detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-24);
      padding-bottom: var(--space-16);
      border-bottom: 2px solid var(--color-border);
    }

    .scenario-overview {
      background: var(--color-bg-1);
      padding: var(--space-16);
      border-radius: var(--radius-base);
      margin-bottom: var(--space-24);
    }

    .financial-metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: var(--space-16);
      margin-bottom: var(--space-32);
    }

    .metric-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: var(--space-16);
      text-align: center;
      transition: all 0.3s ease;
    }

    .metric-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
    }

    .metric-card h4 {
      color: var(--color-text-secondary);
      font-size: var(--font-size-sm);
      margin-bottom: var(--space-8);
    }

    .metric-value {
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-bold);
      color: var(--color-seth-navy);
      margin-bottom: var(--space-4);
    }

    .metric-value.highlight {
      color: var(--color-seth-gold);
      font-size: var(--font-size-2xl);
    }

    .metric-value.roi {
      color: var(--color-seth-accent);
    }

    .metric-sub, .metric-growth {
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
    }

    .metric-growth {
      color: var(--color-seth-accent);
      font-weight: var(--font-weight-medium);
    }

    .scenario-card.selected {
      border-color: var(--color-seth-gold);
      box-shadow: var(--shadow-gold);
      transform: translateY(-3px);
    }

    .input-display {
      display: inline-block;
      margin-top: var(--space-8);
      font-weight: var(--font-weight-semibold);
      color: var(--color-seth-navy);
    }

    .calculator-action {
      margin-top: var(--space-16);
      display: flex;
      gap: var(--space-12);
      flex-wrap: wrap;
    }

    .risk-analysis-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-24);
    }

    .pros-section, .cons-section {
      padding: var(--space-16);
      border-radius: var(--radius-base);
    }

    .pros-section {
      background: rgba(5, 150, 105, 0.1);
      border: 1px solid rgba(5, 150, 105, 0.2);
    }

    .cons-section {
      background: rgba(245, 158, 11, 0.1);
      border: 1px solid rgba(245, 158, 11, 0.2);
    }

    .pro-item {
      color: var(--color-seth-accent);
    }

    .con-item {
      color: #d97706;
    }

    .projection-table-wrapper {
      overflow-x: auto;
      margin: var(--space-16) 0;
    }

    .projection-table {
      width: 100%;
      border-collapse: collapse;
      background: var(--color-surface);
    }

    .projection-table th,
    .projection-table td {
      padding: var(--space-12);
      text-align: center;
      border: 1px solid var(--color-border);
    }

    .projection-table th {
      background: var(--color-seth-navy);
      color: white;
      font-weight: var(--font-weight-semibold);
    }

    .break-even-row {
      background: rgba(5, 150, 105, 0.1);
      font-weight: var(--font-weight-semibold);
    }

    .positive-roi {
      color: var(--color-seth-accent);
      font-weight: var(--font-weight-semibold);
    }

    .negative-roi {
      color: var(--color-text-secondary);
    }

    .comparison-table-wrapper {
      overflow-x: auto;
      margin: var(--space-24) 0;
    }

    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      background: var(--color-surface);
    }

    .comparison-table th,
    .comparison-table td {
      padding: var(--space-16);
      text-align: right;
      border: 1px solid var(--color-border);
    }

    .comparison-table th {
      background: var(--color-seth-navy);
      color: white;
    }

    .scenario-row {
      cursor: pointer;
      transition: background 0.3s ease;
    }

    .scenario-row:hover {
      background: var(--color-bg-1);
    }

    .rec-badge {
      padding: var(--space-4) var(--space-8);
      border-radius: var(--radius-sm);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
    }

    .rec-badge.excellent {
      background: rgba(5, 150, 105, 0.2);
      color: var(--color-seth-accent);
    }

    .rec-badge.very-good {
      background: rgba(212, 175, 55, 0.2);
      color: var(--color-seth-gold);
    }

    .rec-badge.good {
      background: rgba(59, 130, 246, 0.2);
      color: #3b82f6;
    }

    .rec-badge.limited {
      background: rgba(107, 114, 128, 0.2);
      color: var(--color-text-secondary);
    }

    .insight-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: var(--space-16);
      margin-top: var(--space-24);
    }

    .insight-card {
      padding: var(--space-16);
      border-radius: var(--radius-lg);
      border: 1px solid var(--color-border);
    }

    .insight-card.best-roi {
      background: linear-gradient(135deg, rgba(5, 150, 105, 0.1), rgba(5, 150, 105, 0.05));
      border-color: var(--color-seth-accent);
    }

    .insight-card.balanced {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.05));
      border-color: var(--color-seth-gold);
    }

    .insight-card.conservative {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.05));
      border-color: #3b82f6;
    }

    @media (max-width: 768px) {
      .risk-analysis-grid {
        grid-template-columns: 1fr;
      }
      
      .financial-metrics-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }

      .calculator-action {
        flex-direction: column;
      }
    }
  `;
  document.head.appendChild(style);
  
  console.log('SETH Financial Analysis Application initialized successfully');
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SETHFinancialApp, INVESTMENT_DATA };
}