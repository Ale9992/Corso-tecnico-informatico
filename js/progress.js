// Sistema di tracciamento progresso
const progressManager = {
    modules: [
        'concetti-fondamentali', 'bios-uefi-sistemi-operativi',
        'assemblaggio-computer', 'connettori-cavi', 'gpu', 'display', 'notebook',
        'manutenzione-pc', 'problemi-hardware', 'bsod', 'modalita-provvisoria', 'ripristino-avvio', 'tools',
        'reti', 'connessioni-fttc-ftth', 'vpn', 'firewall', 'accesso-remoto-virtuali',
        'server', 'domini-client', 'raid',
        'crittografia', 'virus-antivirus', 'kali-linux',
        'saas-cloud'
    ],
    
    init: function() {
        this.loadProgress();
        this.updateDisplay();
    },
    
    loadProgress: function() {
        const saved = localStorage.getItem('courseProgress');
        if (!saved) {
            // Inizializza progresso
            const initial = {};
            this.modules.forEach(module => {
                initial[module] = {
                    completed: false,
                    progress: 0,
                    quizCompleted: false,
                    quizScore: 0
                };
            });
            localStorage.setItem('courseProgress', JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(saved);
    },
    
    saveProgress: function(progress) {
        localStorage.setItem('courseProgress', JSON.stringify(progress));
    },
    
    markSectionRead: function(module, section) {
        const progress = this.loadProgress();
        if (!progress[module]) {
            progress[module] = { completed: false, progress: 0, sections: [] };
        }
        if (!progress[module].sections) {
            progress[module].sections = [];
        }
        if (!progress[module].sections.includes(section)) {
            progress[module].sections.push(section);
            // Calcola progresso basato su sezioni lette
            // Assumiamo ~6 sezioni per modulo
            const totalSections = 6;
            progress[module].progress = Math.min(100, Math.round((progress[module].sections.length / totalSections) * 100));
            if (progress[module].progress >= 100) {
                progress[module].completed = true;
            }
            this.saveProgress(progress);
            this.updateDisplay();
        }
    },
    
    completeQuiz: function(module, score) {
        const progress = this.loadProgress();
        if (!progress[module]) {
            progress[module] = { completed: false, progress: 0 };
        }
        progress[module].quizCompleted = true;
        progress[module].quizScore = score;
        // Se quiz completato, aumenta progresso
        if (progress[module].progress < 100) {
            progress[module].progress = Math.min(100, progress[module].progress + 20);
        }
        if (progress[module].progress >= 100) {
            progress[module].completed = true;
        }
        this.saveProgress(progress);
        this.updateDisplay();
    },
    
    updateDisplay: function() {
        const progress = this.loadProgress();
        let totalProgress = 0;
        let completedCount = 0;
        
        this.modules.forEach(module => {
            const moduleProgress = progress[module]?.progress || 0;
            totalProgress += moduleProgress;
            if (progress[module]?.completed) {
                completedCount++;
            }
            
            // Aggiorna indicatori modulo
            const progressElement = document.querySelector(`.module-progress[data-module="${module}"]`);
            const badgeElement = document.querySelector(`.module-badge[data-module="${module}"]`);
            
            if (progressElement) {
                progressElement.textContent = `${moduleProgress}%`;
            }
            if (badgeElement && progress[module]?.completed) {
                badgeElement.style.display = 'inline-block';
            }
        });
        
        // Progresso totale: media sui moduli
        const courseProgress = Math.round(totalProgress / this.modules.length);
        const progressBar = document.getElementById('courseProgress');
        const progressText = document.getElementById('progressText');
        const completedModules = document.getElementById('completedModules');
        
        if (progressBar) {
            progressBar.style.width = `${courseProgress}%`;
            progressBar.setAttribute('aria-valuenow', courseProgress);
        }
        if (progressText) {
            progressText.textContent = `${courseProgress}%`;
        }
        if (completedModules) {
            completedModules.textContent = completedCount;
        }
    },
    
    getModuleProgress: function(module) {
        const progress = this.loadProgress();
        return progress[module] || { completed: false, progress: 0 };
    }
};

// Inizializza al caricamento pagina
document.addEventListener('DOMContentLoaded', function() {
    progressManager.init();
});

// Esponi globalmente per uso in altre pagine
window.progressManager = progressManager;
