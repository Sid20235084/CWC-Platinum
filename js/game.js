// ============================================================
// game.js — Core Game Engine
// State management, turn flow, scoring, game loop
// ============================================================

class QuantumApocalypseGame {

  constructor() {
    this.state = {
      currentAct: 0,
      currentDecision: 0,
      budget: GAME_CONFIG.startingBudget,
      timeline: GAME_CONFIG.startingTimeline,
      uptime: GAME_CONFIG.startingUptime,
      totalHarvested: 0,
      hndlDefense: 0,
      decisions: [],       // record of all decisions made
      gamePhase: 'init',   // init | intro | playing | epilogue | done
    };

    // Initialize subsystems
    this.network = new NetworkRenderer('network-canvas');
    this.events = new EventSystem('event-container');

    // Build full node list (including cloud)
    this.allNodes = [...NETWORK_NODES, CLOUD_NODE];

    // HUD elements
    this.hudTimeline = document.getElementById('hud-timeline');
    this.hudTimelineBar = document.getElementById('hud-timeline-bar');
    this.hudBudget = document.getElementById('hud-budget');
    this.hudUptime = document.getElementById('hud-uptime');
    this.hudUptimeBar = document.getElementById('hud-uptime-bar');
    this.hudHarvested = document.getElementById('hud-exposure');
    this.hudHarvestedBar = document.getElementById('hud-exposure-bar');
    this.hudAct = document.getElementById('hud-act');
    this.hudPhase = document.getElementById('hud-phase');

    // Network node click handler
    this.network.onNodeClick = (node) => this._onNodeClick(node);

    // Start background particles
    this._initBackgroundParticles();
  }

  start() {
    // Initialize network map
    this.network.init(this.allNodes, NETWORK_CONNECTIONS);
    this.updateHUD();

    // Glossary event listeners
    const glossaryBtn = document.getElementById('btn-glossary');
    const glossaryModal = document.getElementById('glossary-modal');
    const closeGlossaryBtn = document.getElementById('btn-close-glossary');

    if (glossaryBtn && glossaryModal && closeGlossaryBtn) {
      glossaryBtn.addEventListener('click', () => {
        glossaryModal.style.display = 'flex';
      });
      closeGlossaryBtn.addEventListener('click', () => {
        glossaryModal.style.display = 'none';
      });
    }

    // Show title screen first
    this._showTitleScreen();
  }

  _showTitleScreen() {
    const titleScreen = document.getElementById('title-screen');
    titleScreen.classList.add('active');

    document.getElementById('start-game-btn').addEventListener('click', () => {
      titleScreen.classList.remove('active');
      titleScreen.classList.add('fade-out');
      setTimeout(() => {
        titleScreen.style.display = 'none';
        this.state.gamePhase = 'intro';
        this.events.showIntro(STORY_INTRO, () => {
          this.state.gamePhase = 'playing';
          this._startAct(0);
        });
      }, 600);
    });
  }

  _startAct(actIndex) {
    if (actIndex >= ACTS.length) {
      this._showEpilogue();
      return;
    }

    this.state.currentAct = actIndex;
    this.state.currentDecision = 0;
    const act = ACTS[actIndex];

    this.hudAct.textContent = act.title;
    this.hudPhase.textContent = act.phase;

    // Show act briefing
    this.events.showBriefing(act, () => {
      // Act 1 only: show the full landscape assessment report first
      if (actIndex === 0) {
        this.events.showAssessmentReport(this.allNodes, () => {
          this._showNextDecision();
        });
      } else {
        this._showNextDecision();
      }
    });
  }

  _showNextDecision() {
    const act = ACTS[this.state.currentAct];
    const decIndex = this.state.currentDecision;

    if (decIndex >= act.decisions.length) {
      // All decisions made — trigger attack event
      this._triggerAttack(act.attack);
      return;
    }

    const decision = act.decisions[decIndex];

    this.events.showDecision(decision, this.state.budget, (optionIndex, option) => {
      // Apply effects and clamp to 100 max
      this.state.budget -= option.cost;
      this.state.timeline = Math.min(100, this.state.timeline + option.effects.timeline);
      this.state.uptime = Math.min(100, this.state.uptime + option.effects.uptime);
      this.state.hndlDefense += option.effects.hndlReduction;

      // Record decision
      this.state.decisions.push({
        id: decision.id,
        title: decision.title,
        concept: decision.pqcConcept,
        chosenIndex: optionIndex,
        chosenText: option.text,
        optimal: option.optimal,
        cost: option.cost,
      });

      // Update node statuses based on what was decided
      this._updateNodeStatuses();
      this.updateHUD();

      // Move to next decision
      this.state.currentDecision++;
      setTimeout(() => {
        this._showNextDecision();
      }, 300);
    });
  }

  _triggerAttack(attack) {
    // Calculate actual harvest based on defenses
    const actualHarvest = Math.max(0, attack.dataHarvested - this.state.hndlDefense);
    this.state.totalHarvested += actualHarvest;
    attack.dataHarvested = actualHarvest;

    // Trigger visual attack on network
    this.network.triggerAttack(attack.targets);

    // Show attack event card
    this.events.showAttack(attack, () => {
      this.updateHUD();

      // Move to next act
      setTimeout(() => {
        this._startAct(this.state.currentAct + 1);
      }, 500);
    });
  }

  _updateNodeStatuses() {
    const decisions = this.state.decisions;
    const decisionIds = decisions.map(d => d.id);

    // Check what's been secured based on decisions made
    const hasKeyLengths = decisions.find(d => d.id === 'act2_keylength' && d.optimal);
    const hasMacsecFull = decisions.find(d => d.id === 'act2_macsec' && d.chosenIndex === 0);
    const hasMacsecPartial = decisions.find(d => d.id === 'act2_macsec' && d.chosenIndex === 1);
    const hasSDWANFull = decisions.find(d => d.id === 'act3_sdwan' && d.chosenIndex === 0);
    const hasSDWANPartial = decisions.find(d => d.id === 'act3_sdwan' && d.chosenIndex === 1);
    const hasAnyConnectFull = decisions.find(d => d.id === 'act3_anyconnect' && d.chosenIndex === 0);
    const hasAnyConnectPartial = decisions.find(d => d.id === 'act3_anyconnect' && d.chosenIndex === 1);
    const hasISE = decisions.find(d => d.id === 'act4_ise' && d.chosenIndex === 0);
    const hasSSH = decisions.find(d => d.id === 'act4_ssh' && d.chosenIndex === 0);
    const hasHardware = decisions.find(d => d.id === 'act4_hardware' && d.chosenIndex === 0);

    // Update node statuses
    // HQ
    if (hasISE && hasSSH && hasMacsecFull && hasHardware) {
      this.network.updateNodeStatus('hq', 'secured');
    } else if (hasMacsecFull || hasMacsecPartial || hasISE) {
      this.network.updateNodeStatus('hq', 'partial');
    }

    // Fixed remote sites
    ['aurora', 'meridian', 'helix', 'horizon'].forEach(site => {
      if (hasSDWANFull && hasSSH) {
        this.network.updateNodeStatus(site, 'secured');
        // Also secure the connection
        const conn = NETWORK_CONNECTIONS.find(c => c.to === site);
        if (conn) conn.secured = true;
      } else if (hasSDWANFull || hasSDWANPartial) {
        if (hasSDWANPartial && (site === 'aurora' || site === 'meridian')) {
          this.network.updateNodeStatus(site, 'partial');
          const conn = NETWORK_CONNECTIONS.find(c => c.to === site);
          if (conn) conn.secured = true;
        } else if (hasSDWANFull) {
          this.network.updateNodeStatus(site, 'partial');
          const conn = NETWORK_CONNECTIONS.find(c => c.to === site);
          if (conn) conn.secured = true;
        }
      }
    });

    // Stormline
    if (hasAnyConnectFull) {
      this.network.updateNodeStatus('stormline', 'secured');
      const conn = NETWORK_CONNECTIONS.find(c => c.to === 'stormline');
      if (conn) conn.secured = true;
    } else if (hasAnyConnectPartial) {
      this.network.updateNodeStatus('stormline', 'partial');
      const conn = NETWORK_CONNECTIONS.find(c => c.to === 'stormline');
      if (conn) conn.secured = true;
    }

    // Cloud
    if (hasAnyConnectFull) {
      this.network.updateNodeStatus('cloud', 'secured');
      const conn = NETWORK_CONNECTIONS.find(c => c.to === 'cloud');
      if (conn) conn.secured = true;
    } else if (hasAnyConnectPartial) {
      this.network.updateNodeStatus('cloud', 'partial');
      const conn = NETWORK_CONNECTIONS.find(c => c.to === 'cloud');
      if (conn) conn.secured = true;
    }

    // Sync DOM info panel
    this.updateInfoPanel();
  }

  updateInfoPanel() {
    const statusEls = document.querySelectorAll('[data-node]');
    statusEls.forEach(el => {
      const nodeId = el.getAttribute('data-node');
      const node = this.network.nodeMap[nodeId];
      if (!node) return;
      const s = node.status;
      el.className = `info-node-status status-${s}`;
      el.textContent = s.toUpperCase();
    });
  }

  _showEpilogue() {
    this.state.gamePhase = 'epilogue';
    this.events.showEpilogue(EPILOGUE_2035, this.state, () => {
      this._showFinalScore();
    });
  }

  _showFinalScore() {
    this.state.gamePhase = 'done';

    // Calculate final composite score
    const composite = (this.state.timeline * 0.5) + (this.state.uptime * 0.2) + ((100 - this.state.totalHarvested) * 0.3);
    const clampedScore = Math.max(0, Math.min(100, composite));

    // Find grade
    let grade = SCORE_GRADES[SCORE_GRADES.length - 1];
    for (const g of SCORE_GRADES) {
      if (clampedScore >= g.minScore) {
        grade = g;
        break;
      }
    }

    this.events.showFinalScore({
      timeline: Math.max(0, Math.min(100, this.state.timeline)),
      uptime: Math.max(0, Math.min(100, this.state.uptime)),
      budget: Math.max(0, this.state.budget),
      totalHarvested: Math.min(100, this.state.totalHarvested),
      grade: grade,
      compositeScore: clampedScore,
      decisions: this.state.decisions,
    });
  }

  updateHUD() {
    const tl = Math.max(0, Math.min(100, this.state.timeline));
    const up = Math.max(0, Math.min(100, this.state.uptime));
    const hv = Math.min(100, this.state.totalHarvested);

    this.hudTimeline.textContent = `${tl}%`;
    this.hudTimelineBar.style.width = `${tl}%`;
    this.hudTimelineBar.style.background = tl > 60 ? '#00ff88' : tl > 30 ? '#ffaa00' : '#ff2d6a';

    this.hudBudget.textContent = `$${Math.max(0, this.state.budget)}M`;

    this.hudUptime.textContent = `${up}%`;
    this.hudUptimeBar.style.width = `${up}%`;
    this.hudUptimeBar.style.background = up > 70 ? '#00ff88' : up > 40 ? '#ffaa00' : '#ff2d6a';

    this.hudHarvested.textContent = `${hv}%`;
    this.hudHarvestedBar.style.width = `${hv}%`;
    this.hudHarvestedBar.style.background = '#ff2d6a';
  }

  _onNodeClick(node) {
    // Node click: flash the node row in the info panel
    const el = document.querySelector(`[data-node="${node.id}"]`);
    if (el) {
      el.style.transition = 'background 0.1s';
      el.style.background = 'rgba(0,240,255,0.25)';
      setTimeout(() => { el.style.background = ''; }, 400);
    }
  }

  _initBackgroundParticles() {
    const container = document.getElementById('bg-particles');
    if (!container) return;

    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'bg-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (4 + Math.random() * 6) + 's';
      particle.style.width = particle.style.height = (1 + Math.random() * 3) + 'px';
      container.appendChild(particle);
    }
  }
}

// ============================================================
// Initialize game on DOM ready
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const game = new QuantumApocalypseGame();
  game.start();
});
