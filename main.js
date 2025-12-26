// AF Clinical Decision Support Tool - Main JavaScript
// Comprehensive interactive functionality for evidence-based AF management

const AFDecisionTool = {
    // Application State Management
    state: {
        currentStep: 1,
        totalSteps: 5,
        patientData: {
            symptoms: [],
            hemodynamicStatus: null,
            afConfirmed: false,
            cha2ds2vaScore: 0,
            hasbledScore: 0,
            managementStrategy: {}
        },
        selectedNodes: new Set()
    },

    // Navigation System
    navigation: {
        steps: [
            'clinicalPresentation',
            'diagnosisConfirmation', 
            'riskStratification',
            'abcManagement',
            'managementPlan'
        ],

        init() {
            this.bindEvents();
            this.updateProgress();
        },

        bindEvents() {
            // Navigation buttons
            document.getElementById('confirmPresentation')?.addEventListener('click', () => {
                AFDecisionTool.navigation.nextStep();
            });

            document.getElementById('confirmDiagnosis')?.addEventListener('click', () => {
                AFDecisionTool.navigation.nextStep();
            });

            document.getElementById('confirmRisk')?.addEventListener('click', () => {
                AFDecisionTool.navigation.nextStep();
            });

            document.getElementById('generateManagement')?.addEventListener('click', () => {
                AFDecisionTool.navigation.nextStep();
            });

            // Emergency button
            document.querySelector('.emergency-alert')?.addEventListener('click', () => {
                AFDecisionTool.emergencyProtocol.activate();
            });
        },

        nextStep() {
            if (AFDecisionTool.state.currentStep < AFDecisionTool.state.totalSteps) {
                // Hide current step
                const currentStepId = this.steps[AFDecisionTool.state.currentStep - 1];
                document.getElementById(currentStepId)?.classList.add('hidden');
                
                // Show next step
                AFDecisionTool.state.currentStep++;
                const nextStepId = this.steps[AFDecisionTool.state.currentStep - 1];
                
                if (nextStepId === 'managementPlan') {
                    AFDecisionTool.management.generatePlan();
                } else {
                    document.getElementById(nextStepId)?.classList.remove('hidden');
                }
                
                this.updateProgress();
                AFDecisionTool.clinicalGuidance.updateContext();
            }
        },

        updateProgress() {
            const progressBar = document.getElementById('progressBar');
            const progressPercent = (AFDecisionTool.state.currentStep / AFDecisionTool.state.totalSteps) * 100;
            if (progressBar) {
                progressBar.style.width = `${progressPercent}%`;
            }

            // Update step indicators
            document.querySelectorAll('.flex.items-center.text-sm').forEach((step, index) => {
                const circle = step.querySelector('.w-6.h-6');
                const text = step.querySelector('span');
                
                if (index + 1 < AFDecisionTool.state.currentStep) {
                    // Completed step
                    circle.className = 'w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs mr-3';
                    circle.innerHTML = '<i class="fas fa-check text-xs"></i>';
                    text.className = 'text-green-600 font-medium';
                } else if (index + 1 === AFDecisionTool.state.currentStep) {
                    // Current step
                    circle.className = 'w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs mr-3';
                    text.className = 'text-blue-600 font-medium';
                } else {
                    // Future step
                    circle.className = 'w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-xs mr-3';
                    text.className = 'text-gray-600';
                }
            });
        }
    },

    // Clinical Presentation Module
    clinicalPresentation: {
        init() {
            this.bindEvents();
        },

        bindEvents() {
            // Symptom selection
            document.querySelectorAll('[data-symptom]').forEach(node => {
                node.addEventListener('click', () => {
                    this.toggleSymptom(node);
                });
            });

            // Hemodynamic status selection
            document.querySelectorAll('[data-status]').forEach(node => {
                node.addEventListener('click', () => {
                    this.selectHemodynamicStatus(node);
                });
            });
        },

        toggleSymptom(node) {
            const symptom = node.dataset.symptom;
            
            if (AFDecisionTool.state.selectedNodes.has(node)) {
                // Deselect symptom
                AFDecisionTool.state.selectedNodes.delete(node);
                node.classList.remove('selected');
                AFDecisionTool.state.patientData.symptoms = 
                    AFDecisionTool.state.patientData.symptoms.filter(s => s !== symptom);
            } else {
                // Select symptom
                AFDecisionTool.state.selectedNodes.add(node);
                node.classList.add('selected');
                AFDecisionTool.state.patientData.symptoms.push(symptom);
            }
            
            this.updateConfirmButton();
        },

        selectHemodynamicStatus(node) {
            // Clear previous selection
            document.querySelectorAll('[data-status]').forEach(n => {
                AFDecisionTool.state.selectedNodes.delete(n);
                n.classList.remove('selected');
            });

            // Select new status
            AFDecisionTool.state.selectedNodes.add(node);
            node.classList.add('selected');
            AFDecisionTool.state.patientData.hemodynamicStatus = node.dataset.status;
            
            this.updateConfirmButton();
        },

        updateConfirmButton() {
            const confirmBtn = document.getElementById('confirmPresentation');
            const hasSymptoms = AFDecisionTool.state.patientData.symptoms.length > 0;
            const hasStatus = AFDecisionTool.state.patientData.hemodynamicStatus !== null;
            
            if (confirmBtn) {
                confirmBtn.disabled = !(hasSymptoms && hasStatus);
            }
        }
    },

    // Diagnosis Confirmation Module
    diagnosisConfirmation: {
        init() {
            this.bindEvents();
        },

        bindEvents() {
            const checkboxes = ['irregularRR', 'absentPwaves', 'duration30s'];
            checkboxes.forEach(id => {
                document.getElementById(id)?.addEventListener('change', () => {
                    this.validateDiagnosis();
                });
            });
        },

        validateDiagnosis() {
            const irregularRR = document.getElementById('irregularRR')?.checked;
            const absentPwaves = document.getElementById('absentPwaves')?.checked;
            const duration30s = document.getElementById('duration30s')?.checked;
            
            const allCriteriaMet = irregularRR && absentPwaves && duration30s;
            AFDecisionTool.state.patientData.afConfirmed = allCriteriaMet;
            
            const confirmBtn = document.getElementById('confirmDiagnosis');
            if (confirmBtn) {
                confirmBtn.disabled = !allCriteriaMet;
                
                if (allCriteriaMet) {
                    confirmBtn.classList.remove('disabled:opacity-50');
                }
            }
        }
    },

    // Risk Stratification Calculators
    riskCalculators: {
        init() {
            this.bindCha2ds2vaCalculator();
            this.bindHasbledCalculator();
        },

        bindCha2ds2vaCalculator() {
            document.querySelectorAll('[data-cha2ds2va]').forEach(checkbox => {
                checkbox.addEventListener('change', () => {
                    this.calculateCha2ds2va();
                });
            });
        },

        bindHasbledCalculator() {
            document.querySelectorAll('[data-hasbled]').forEach(checkbox => {
                checkbox.addEventListener('change', () => {
                    this.calculateHasbled();
                });
            });
        },

        calculateCha2ds2va() {
            let totalScore = 0;
            const selectedFactors = [];
            
            document.querySelectorAll('[data-cha2ds2va]:checked').forEach(checkbox => {
                const points = parseInt(checkbox.dataset.cha2ds2va);
                const label = checkbox.dataset.label;
                totalScore += points;
                selectedFactors.push(`${label} (${points})`);
            });
            
            AFDecisionTool.state.patientData.cha2ds2vaScore = totalScore;
            
            // Update display
            const scoreDisplay = document.getElementById('cha2ds2vaScore');
            if (scoreDisplay) {
                scoreDisplay.textContent = totalScore;
                scoreDisplay.className = `text-2xl font-bold text-white ${this.getRiskColor(totalScore, 'cha2ds2va')}`;
            }
            
            // Update interpretation
            this.updateCha2ds2vaInterpretation(totalScore, selectedFactors);
        },

        calculateHasbled() {
            let totalScore = 0;
            const selectedFactors = [];
            
            document.querySelectorAll('[data-hasbled]:checked').forEach(checkbox => {
                const points = parseInt(checkbox.dataset.hasbled);
                const label = checkbox.dataset.label;
                totalScore += points;
                selectedFactors.push(`${label} (${points})`);
            });
            
            AFDecisionTool.state.patientData.hasbledScore = totalScore;
            
            // Update display
            const scoreDisplay = document.getElementById('hasbledScore');
            if (scoreDisplay) {
                scoreDisplay.textContent = totalScore;
                scoreDisplay.className = `text-2xl font-bold text-white ${this.getRiskColor(totalScore, 'hasbled')}`;
            }
            
            // Update interpretation
            this.updateHasbledInterpretation(totalScore, selectedFactors);
        },

        getRiskColor(score, calculator) {
            if (calculator === 'cha2ds2va') {
                if (score === 0) return 'bg-green-600';
                if (score === 1) return 'bg-yellow-600';
                return 'bg-red-600';
            } else { // hasbled
                if (score <= 1) return 'bg-green-600';
                if (score <= 2) return 'bg-yellow-600';
                return 'bg-red-600';
            }
        },

        updateCha2ds2vaInterpretation(score, factors) {
            const interpretationDiv = document.getElementById('cha2ds2vaRisk');
            if (!interpretationDiv) return;
            
            let riskLevel, recommendation, annualRisk;
            
            if (score === 0) {
                riskLevel = 'Low Risk';
                annualRisk = '0.0-0.7%';
                recommendation = 'No anticoagulation recommended';
            } else if (score === 1) {
                riskLevel = 'Low-Moderate Risk';
                annualRisk = '0.9-2.3%';
                recommendation = 'Consider anticoagulation';
            } else if (score <= 3) {
                riskLevel = 'Moderate Risk';
                annualRisk = '2.9-4.5%';
                recommendation = 'Anticoagulation recommended';
            } else {
                riskLevel = 'High Risk';
                annualRisk = '>4.5%';
                recommendation = 'Anticoagulation strongly recommended';
            }
            
            interpretationDiv.innerHTML = `
                <div class="font-medium ${this.getRiskColor(score, 'cha2ds2va').replace('bg-', 'text-')}">${riskLevel}</div>
                <div class="text-gray-600">Annual stroke risk: ${annualRisk}</div>
                <div class="text-gray-600 mt-1">${recommendation}</div>
                ${factors.length > 0 ? `<div class="text-xs text-gray-500 mt-2">Factors: ${factors.join(', ')}</div>` : ''}
            `;
        },

        updateHasbledInterpretation(score, factors) {
            const interpretationDiv = document.getElementById('hasbledRisk');
            if (!interpretationDiv) return;
            
            let riskLevel, recommendation, annualRisk;
            
            if (score <= 1) {
                riskLevel = 'Low Risk';
                annualRisk = '1.0-1.9%';
                recommendation = 'Standard anticoagulation';
            } else if (score <= 2) {
                riskLevel = 'Moderate Risk';
                annualRisk = '1.9-3.7%';
                recommendation = 'Cautious anticoagulation, address modifiable factors';
            } else {
                riskLevel = 'High Risk';
                annualRisk = '>3.7%';
                recommendation = 'High bleeding risk - consider alternatives, frequent monitoring';
            }
            
            interpretationDiv.innerHTML = `
                <div class="font-medium ${this.getRiskColor(score, 'hasbled').replace('bg-', 'text-')}">${riskLevel}</div>
                <div class="text-gray-600">Annual bleeding risk: ${annualRisk}</div>
                <div class="text-gray-600 mt-1">${recommendation}</div>
                ${factors.length > 0 ? `<div class="text-xs text-gray-500 mt-2">Factors: ${factors.join(', ')}</div>` : ''}
            `;
        }
    },

    // ABC Management Module
    abcManagement: {
        init() {
            this.bindEvents();
        },

        bindEvents() {
            // Treatment selection
            document.querySelectorAll('[data-treatment]').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.selectTreatment(btn);
                });
            });

            // Strategy selection
            document.querySelectorAll('[data-strategy]').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.selectStrategy(btn);
                });
            });
        },

        selectTreatment(node) {
            // Clear previous selection
            document.querySelectorAll('[data-treatment]').forEach(n => {
                n.classList.remove('selected');
            });

            // Select new treatment
            node.classList.add('selected');
            AFDecisionTool.state.patientData.managementStrategy.anticoagulation = node.dataset.treatment;
        },

        selectStrategy(node) {
            // Clear previous selection
            document.querySelectorAll('[data-strategy]').forEach(n => {
                n.classList.remove('selected');
            });

            // Select new strategy
            node.classList.add('selected');
            AFDecisionTool.state.patientData.managementStrategy.symptomControl = node.dataset.strategy;
        }
    },

    // Management Plan Generation
    management: {
        generatePlan() {
            const plan = this.createManagementPlan();
            this.displayPlan(plan);
        },

        createManagementPlan() {
            const patient = AFDecisionTool.state.patientData;
            const plan = {
                anticoagulation: {},
                symptomControl: {},
                investigations: [],
                followUp: {},
                specialConsiderations: []
            };

            // Anticoagulation recommendations
            if (patient.cha2ds2vaScore >= 2) {
                plan.anticoagulation.recommended = true;
                plan.anticoagulation.agent = patient.managementStrategy.anticoagulation || 'DOAC';
                plan.anticoagulation.duration = 'Long-term';
            } else if (patient.cha2ds2vaScore === 1) {
                plan.anticoagulation.recommended = true;
                plan.anticoagulation.agent = 'Consider based on bleeding risk';
                plan.anticoagulation.duration = 'Evaluate periodically';
            } else {
                plan.anticoagulation.recommended = false;
                plan.anticoagulation.agent = 'No anticoagulation needed';
            }

            // Symptom control recommendations
            if (patient.managementStrategy.symptomControl === 'rate') {
                plan.symptomControl.strategy = 'Rate Control';
                plan.symptomControl.target = 'Lenient rate control (<110 bpm) if asymptomatic';
                plan.symptomControl.medications = ['Beta-blocker', 'Non-DHP CCB', 'Digoxin'];
            } else {
                plan.symptomControl.strategy = 'Rhythm Control';
                plan.symptomControl.options = ['Pharmacological cardioversion', 'Electrical cardioversion', 'Catheter ablation'];
            }

            // Investigations based on presentation
            plan.investigations = [
                '12-lead ECG',
                'Transthoracic echocardiography',
                'Thyroid function tests',
                'Renal function tests',
                'Complete blood count'
            ];

            if (patient.cha2ds2vaScore >= 2) {
                plan.investigations.push('Consider TEE before cardioversion');
            }

            return plan;
        },

        displayPlan(plan) {
            // Create and display the management plan
            const centerPanel = document.querySelector('.col-span-6');
            const planHTML = `
                <div class="clinical-card">
                    <h3 class="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                        <i class="fas fa-clipboard-list text-blue-600 mr-3"></i>
                        Management Plan
                    </h3>
                    
                    <div class="space-y-6">
                        <div class="abc-pillar rounded-lg p-4">
                            <h4 class="font-semibold text-gray-900 mb-3">Anticoagulation Strategy</h4>
                            <div class="ml-6 space-y-2">
                                <div class="flex items-center">
                                    <i class="fas fa-pills text-blue-500 mr-2"></i>
                                    <span class="font-medium">${plan.anticoagulation.agent}</span>
                                </div>
                                <div class="text-sm text-gray-600">
                                    Duration: ${plan.anticoagulation.duration}
                                </div>
                            </div>
                        </div>

                        <div class="abc-pillar rounded-lg p-4">
                            <h4 class="font-semibold text-gray-900 mb-3">Symptom Control</h4>
                            <div class="ml-6 space-y-2">
                                <div class="font-medium">${plan.symptomControl.strategy}</div>
                                ${plan.symptomControl.target ? `<div class="text-sm text-gray-600">${plan.symptomControl.target}</div>` : ''}
                                ${plan.symptomControl.medications ? `<div class="text-sm text-gray-600">Options: ${plan.symptomControl.medications.join(', ')}</div>` : ''}
                            </div>
                        </div>

                        <div class="abc-pillar rounded-lg p-4">
                            <h4 class="font-semibold text-gray-900 mb-3">Recommended Investigations</h4>
                            <ul class="ml-6 space-y-1">
                                ${plan.investigations.map(inv => `<li class="text-sm text-gray-700">• ${inv}</li>`).join('')}
                            </ul>
                        </div>

                        <div class="flex space-x-4">
                            <button class="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700">
                                <i class="fas fa-print mr-2"></i>Print Plan
                            </button>
                            <button class="flex-1 bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700">
                                <i class="fas fa-save mr-2"></i>Save to EHR
                            </button>
                        </div>
                    </div>
                </div>
            `;

            centerPanel.innerHTML = planHTML;
        }
    },

    // Emergency Protocol Handler
    emergencyProtocol: {
        activate() {
            const emergencyHTML = `
                <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div class="bg-red-600 text-white p-6 rounded-t-xl">
                            <h2 class="text-2xl font-bold flex items-center">
                                <i class="fas fa-exclamation-triangle mr-3"></i>
                                Emergency AF Management
                            </h2>
                            <p class="text-red-100 mt-2">Hemodynamically unstable atrial fibrillation</p>
                        </div>
                        
                        <div class="p-6 space-y-6">
                            <div class="bg-red-50 border-l-4 border-red-500 p-4">
                                <h3 class="font-bold text-red-800 mb-2">IMMEDIATE ACTIONS</h3>
                                <ol class="list-decimal list-inside space-y-2 text-red-700">
                                    <li>Assess airway, breathing, circulation (ABC)</li>
                                    <li>Establish IV access</li>
                                    <li>Continuous cardiac monitoring</li>
                                    <li>12-lead ECG</li>
                                    <li>Blood pressure monitoring</li>
                                </ol>
                            </div>

                            <div class="bg-blue-50 border-l-4 border-blue-500 p-4">
                                <h3 class="font-bold text-blue-800 mb-2">EMERGENCY CARDIOVERSION</h3>
                                <div class="space-y-2 text-blue-700">
                                    <div><strong>Indications:</strong> SBP <90 mmHg, pulmonary edema, ongoing ischemia, syncope</div>
                                    <div><strong>Energy:</strong> 200-360 J biphasic (start with 200 J)</div>
                                    <div><strong>Position:</strong> Anterior-posterior preferred</div>
                                    <div><strong>Sedation:</strong> If time permits</div>
                                </div>
                            </div>

                            <div class="bg-green-50 border-l-4 border-green-500 p-4">
                                <h3 class="font-bold text-green-800 mb-2">ANTICOAGULATION</h3>
                                <div class="space-y-2 text-green-700">
                                    <div><48h onset: Heparin before cardioversion</div>
                                    <div>>48h onset: TEE-guided approach if possible</div>
                                    <div>Continue anticoagulation for 4 weeks post-CV</div>
                                </div>
                            </div>

                            <div class="flex space-x-4">
                                <button onclick="AFDecisionTool.emergencyProtocol.close()" 
                                        class="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700">
                                    Close
                                </button>
                                <button onclick="AFDecisionTool.emergencyProtocol.printProtocol()" 
                                        class="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700">
                                    Print Protocol
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            document.body.insertAdjacentHTML('beforeend', emergencyHTML);
        },

        close() {
            const modal = document.querySelector('.fixed.inset-0');
            if (modal) {
                modal.remove();
            }
        },

        printProtocol() {
            window.print();
        }
    },

    // Clinical Guidance System
    clinicalGuidance: {
        updateContext() {
            const contextDiv = document.getElementById('currentContext');
            if (!contextDiv) return;

            const patient = AFDecisionTool.state.patientData;
            let context = [];

            switch (AFDecisionTool.state.currentStep) {
                case 1:
                    context = [
                        '• Select clinical presentation',
                        '• Assess hemodynamic status',
                        '• Confirm AF diagnosis'
                    ];
                    break;
                case 2:
                    context = [
                        '• Verify ECG criteria for AF',
                        '• Document AF duration',
                        '• Identify diagnostic source'
                    ];
                    break;
                case 3:
                    context = [
                        `• CHA₂DS₂-VA score: ${patient.cha2ds2vaScore}`,
                        `• HAS-BLED score: ${patient.hasbledScore}`,
                        '• Assess stroke vs bleeding risk'
                    ];
                    break;
                case 4:
                    context = [
                        '• Select anticoagulation strategy',
                        '• Choose rate vs rhythm control',
                        '• Address comorbidities'
                    ];
                    break;
                case 5:
                    context = [
                        '• Review management plan',
                        '• Plan investigations',
                        '• Schedule follow-up'
                    ];
                    break;
            }

            contextDiv.innerHTML = context.map(item => `<div>${item}</div>`).join('');
        }
    },

    // Special Scenarios Handler
    specialScenarios: {
        scenarios: {
            heartFailure: {
                title: 'AF with Heart Failure',
                considerations: ['SGLT2 inhibitors recommended', 'Rate control preferred', 'Anticoagulation per CHA₂DS₂-VA']
            },
            pregnancy: {
                title: 'AF in Pregnancy',
                considerations: ['Avoid DOACs', 'LMWH preferred', 'Electrical cardioversion safe']
            },
            postOperative: {
                title: 'Post-operative AF',
                considerations: ['Often self-limiting', 'Address triggers', 'Short-term anticoagulation']
            }
        },

        showScenario(scenarioKey) {
            const scenario = this.scenarios[scenarioKey];
            if (!scenario) return;

            // Implementation for scenario-specific guidance
            console.log(`Displaying scenario: ${scenario.title}`);
        }
    },

    // Initialize Application
    init() {
        console.log('AF Clinical Decision Support Tool Initializing...');
        
        // Initialize all modules
        this.navigation.init();
        this.clinicalPresentation.init();
        this.diagnosisConfirmation.init();
        this.riskCalculators.init();
        this.abcManagement.init();
        
        // Set initial state
        this.state.currentStep = 1;
        this.navigation.updateProgress();
        this.clinicalGuidance.updateContext();
        
        console.log('AF Clinical Decision Support Tool Ready');
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    AFDecisionTool.init();
});

// Export for global access
window.AFDecisionTool = AFDecisionTool;