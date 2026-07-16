// ============================================================
// events.js — Event Card / Decision Card UI System
// Renders decision cards, attack events, tooltips, dialogue
// ============================================================

class EventSystem {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.onDecision = null; // callback(decisionId, optionIndex)
  }

  // Show intro story sequence
  showIntro(storyData, onComplete) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay intro-overlay';

    const card = document.createElement('div');
    card.className = 'event-card intro-card';

    // Transmission header
    const header = document.createElement('div');
    header.className = 'event-header';
    header.innerHTML = `
      <div class="event-scanline"></div>
      <div class="event-label transmission">⚡ ${storyData.title}</div>
      <div class="event-subtitle">${storyData.subtitle}</div>
    `;
    card.appendChild(header);

    // Dialogue lines container
    const body = document.createElement('div');
    body.className = 'event-body intro-body';

    const linesContainer = document.createElement('div');
    linesContainer.className = 'dialogue-lines';
    body.appendChild(linesContainer);
    card.appendChild(body);

    // Begin mission button (hidden initially)
    const btnContainer = document.createElement('div');
    btnContainer.className = 'event-actions';
    const beginBtn = document.createElement('button');
    beginBtn.className = 'btn-primary btn-glow';
    beginBtn.textContent = 'BEGIN MISSION';
    beginBtn.style.display = 'none';
    beginBtn.addEventListener('click', () => {
      this.hide();
      if (onComplete) onComplete();
    });
    btnContainer.appendChild(beginBtn);
    card.appendChild(btnContainer);

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    // Typewriter effect for dialogue
    this._typewriterSequence(linesContainer, storyData.lines, () => {
      beginBtn.style.display = '';
      beginBtn.classList.add('fade-in');
    });
  }

  // Show act briefing
  showBriefing(act, onComplete) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay';

    const card = document.createElement('div');
    card.className = 'event-card briefing-card';

    card.innerHTML = `
      <div class="event-header">
        <div class="event-label act-label">${act.title}</div>
        <div class="event-phase">${act.phase}</div>
        <div class="event-layer">Integrity Layer: ${act.integrityLayer}</div>
      </div>
      <div class="event-body">
        <div class="briefing-speaker">
          <span class="speaker-icon">📡</span>
          <span class="speaker-name">${act.briefing.speaker}</span>
        </div>
        <p class="briefing-text">"${act.briefing.text}"</p>
      </div>
      <div class="event-actions">
        <button class="btn-primary btn-glow" id="briefing-continue">PROCEED TO DECISIONS</button>
      </div>
    `;

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    document.getElementById('briefing-continue').addEventListener('click', () => {
      this.hide();
      if (onComplete) onComplete();
    });
  }

  // Show the full KGRN Landscape Assessment Report (Act 1 only)
  showAssessmentReport(nodes, onComplete) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay';

    const card = document.createElement('div');
    card.className = 'event-card assessment-card';

    // Severity badge helper
    const sev = (label, color) =>
      `<span class="assess-badge" style="background:${color}22;color:${color};border-color:${color}44">${label}</span>`;

    // Build node rows
    const nodeRows = nodes.map(n => `
      <div class="assess-node-row">
        <div class="assess-node-header">
          <span class="assess-node-name">${n.name}</span>
          <span class="assess-node-loc">📍 ${n.location}</span>
          ${sev('VULNERABLE', '#ff2d6a')}
        </div>
        <div class="assess-node-details">
          <div class="assess-col">
            <div class="assess-col-label">Equipment</div>
            <div class="assess-col-items">${n.equipment.map(e => `<span class="assess-chip">${e}</span>`).join('')}</div>
          </div>
          <div class="assess-col">
            <div class="assess-col-label">Legacy Protocols</div>
            <div class="assess-col-items">${n.protocols.map(p => `<span class="assess-chip vuln">${p}</span>`).join('')}</div>
          </div>
        </div>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="event-header">
        <div class="event-label" style="color:#ff2d6a">🔍 KGRN LANDSCAPE ASSESSMENT REPORT</div>
        <div class="event-subtitle" style="color:#a0aec0">Commissioned by Director Mira Voss — Project TimeLock-Q // 2026</div>
      </div>
      <div class="event-body assess-body">

        <div class="assess-summary-bar">
          <div class="assess-summary-item">
            <span class="assess-summary-num" style="color:#ff2d6a">7</span>
            <span class="assess-summary-label">Sites Scanned</span>
          </div>
          <div class="assess-summary-item">
            <span class="assess-summary-num" style="color:#ff2d6a">7 / 7</span>
            <span class="assess-summary-label">Vulnerable Nodes</span>
          </div>
          <div class="assess-summary-item">
            <span class="assess-summary-num" style="color:#ffaa00">RSA / ECC</span>
            <span class="assess-summary-label">Crypto in Use</span>
          </div>
          <div class="assess-summary-item">
            <span class="assess-summary-num" style="color:#ff2d6a">CRITICAL</span>
            <span class="assess-summary-label">Overall Risk</span>
          </div>
        </div>

        <div class="assess-finding-box">
          <div class="assess-finding-title">⚠️ Key Finding</div>
          <p class="assess-finding-text">
            The entire KGRN network was designed in 2015 and relies exclusively on classical public-key cryptography
            (RSA-2048, ECC P-256, and classical Diffie-Hellman). Every site-to-site WAN tunnel, remote VPN session,
            cloud interconnect, and internal certificate is vulnerable to decryption by a sufficiently powerful
            quantum computer. <strong>The Clockbreakers' HNDL strategy is actively exploiting this right now.</strong>
          </p>
        </div>

        <!-- SECTION 1: Core Hub and Connected Centers -->
        <div class="assess-section-title">🏛️ Core Hub &amp; Connected Centers</div>
        <div class="assess-nodes-list">
          ${nodeRows}
        </div>

        <!-- SECTION 2: Network Segments, Traffic Flow & Protocols -->
        <div class="assess-section-title">🔗 Network Segments, Traffic Flow &amp; Protocols</div>
        <div class="assess-segments">

          <div class="assess-segment-row">
            <div class="assess-segment-icon">🌐</div>
            <div class="assess-segment-body">
              <div class="assess-segment-name">WAN &amp; Site-to-Site</div>
              <div class="assess-segment-desc">HQ connects to all 4 fixed remote sites over MPLS circuits with Internet backup links. All WAN traffic is encrypted using <span class="assess-inline-vuln">IPSec VPN tunnels</span> — fully vulnerable to HNDL passive harvesting.</div>
            </div>
          </div>

          <div class="assess-segment-row">
            <div class="assess-segment-icon">📱</div>
            <div class="assess-segment-body">
              <div class="assess-segment-name">Remote Access (AnyConnect VPN)</div>
              <div class="assess-segment-desc">Traveling executives, field teams, and remote scientists connect globally via <span class="assess-inline-vuln">Cisco AnyConnect VPN</span>. The Stormline Mobile Command Center also uses AnyConnect over the public internet. All sessions use classical <span class="assess-inline-vuln">TLS</span> — harvestable.</div>
            </div>
          </div>

          <div class="assess-segment-row">
            <div class="assess-segment-icon">🏢</div>
            <div class="assess-segment-body">
              <div class="assess-segment-name">Campus / Local Access</div>
              <div class="assess-segment-desc">On-premises users connect through wired and wireless local networks via Catalyst campus switches and Nexus data center switches. Internal traffic is <span class="assess-inline-vuln">unencrypted at Layer 2</span> — susceptible to physical wiretapping inside the Keystone Citadel.</div>
            </div>
          </div>

          <div class="assess-segment-row">
            <div class="assess-segment-icon">☁️</div>
            <div class="assess-segment-body">
              <div class="assess-segment-name">Cloud &amp; Application Transit</div>
              <div class="assess-segment-desc">Research data dynamically syncs between on-premises data centers and cloud environments (<strong>AWS</strong> and <strong>Microsoft Azure</strong>) via <span class="assess-inline-vuln">TLS 1.2/1.3</span>. Critical voice and video communications are hosted on-premises at HQ via <strong>Cisco CUCM</strong> and <strong>WebEx</strong>.</div>
            </div>
          </div>

        </div>

        <!-- SECTION 3: Security Features Positioning -->
        <div class="assess-section-title">🛡️ Security Features &amp; Positioning</div>
        <div class="assess-security-features">

          <div class="assess-sec-row">
            <div class="assess-sec-device">Cisco ASA Firewalls w/ FirePOWER</div>
            <div class="assess-sec-position">📍 Network Perimeter / Edge</div>
            <div class="assess-sec-purpose">Inspects all inbound and outbound traffic to block threats and intrusions. First line of defense at every site boundary.</div>
          </div>

          <div class="assess-sec-row">
            <div class="assess-sec-device">ISR / ASR WAN Routers</div>
            <div class="assess-sec-position">📍 WAN Edge</div>
            <div class="assess-sec-purpose">Handles MPLS routing and terminates the encrypted IPSec VPN tunnels that secure data in transit between HQ and all remote sites.</div>
          </div>

          <div class="assess-sec-row">
            <div class="assess-sec-device">Cisco ISE (Identity Services Engine)</div>
            <div class="assess-sec-position">📍 Core Identity Layer (HQ)</div>
            <div class="assess-sec-purpose">Central security brain. Enforces access control policies and authenticates all internal devices using <strong>802.1X</strong> and <strong>RADIUS</strong> protocols.</div>
          </div>

          <div class="assess-sec-row">
            <div class="assess-sec-device">Catalyst &amp; Nexus Switches</div>
            <div class="assess-sec-position">📍 Campus Wiring Closets &amp; Data Centers</div>
            <div class="assess-sec-purpose">Manages, switches, and isolates internal local data traffic. Currently operates without Layer 2 encryption — no MACsec deployed.</div>
          </div>

        </div>

        <div class="assess-footer-note">
          📄 Full network architecture documented in <strong>Gold Flag Answer 1</strong> — Network Map &amp; Protocol Reference.
          This assessment is the starting condition for Project TimeLock-Q migration.
        </div>
      </div>
      <div class="event-actions">
        <button class="btn-primary btn-glow" id="assess-continue-btn">ASSESSMENT COMPLETE — PROCEED</button>
      </div>
    `;

    overlay.appendChild(card);
    this.container.appendChild(overlay);



    document.getElementById('assess-continue-btn').addEventListener('click', () => {
      this.hide();
      if (onComplete) onComplete();
    });
  }

  // Show a decision card
  showDecision(decision, budget, onSelect) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay';

    const card = document.createElement('div');
    card.className = 'event-card decision-card';

    // Header
    const header = document.createElement('div');
    header.className = 'event-header';
    header.innerHTML = `
      <div class="event-label decision-label">⚙️ DECISION REQUIRED</div>
      <div class="event-title">${decision.title}</div>
    `;
    card.appendChild(header);

    // Body
    const body = document.createElement('div');
    body.className = 'event-body';

    body.innerHTML = `
      <p class="decision-description">${decision.description}</p>
      <div class="learn-more-section">
        <button class="btn-learn-more" id="toggle-learn-more">📚 Learn: ${decision.pqcConcept}</button>
        <div class="learn-more-content" id="learn-more-content" style="display:none;">
          <p>${decision.learnMore}</p>
        </div>
      </div>
    `;
    card.appendChild(body);

    // Options
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'decision-options';

    decision.options.forEach((opt, idx) => {
      const optBtn = document.createElement('button');
      optBtn.className = 'decision-option';
      if (opt.cost > budget) {
        optBtn.classList.add('disabled');
        optBtn.title = 'Insufficient budget';
      }

      const costClass = opt.cost === 0 ? 'cost-free' : opt.cost > 10 ? 'cost-high' : 'cost-medium';

      optBtn.innerHTML = `
        <div class="option-text">${opt.text}</div>
        <div class="option-meta">
          <span class="option-cost ${costClass}">${opt.cost > 0 ? `$${opt.cost}M` : 'FREE'}</span>
        </div>
      `;

      if (opt.cost <= budget) {
        optBtn.addEventListener('click', () => {
          this._showFeedback(opt, decision.pqcConcept, () => {
            if (onSelect) onSelect(idx, opt);
          });
        });
      }

      optionsContainer.appendChild(optBtn);
    });

    card.appendChild(optionsContainer);

    // Budget display
    const budgetDisplay = document.createElement('div');
    budgetDisplay.className = 'budget-display';
    budgetDisplay.innerHTML = `<span class="budget-icon">💰</span> Available Budget: <strong>$${budget}M</strong>`;
    card.appendChild(budgetDisplay);

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    // Toggle learn more
    document.getElementById('toggle-learn-more').addEventListener('click', () => {
      const content = document.getElementById('learn-more-content');
      content.style.display = content.style.display === 'none' ? 'block' : 'none';
    });
  }

  // Show feedback after decision
  _showFeedback(option, concept, onDone) {
    this.container.innerHTML = '';

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay';

    const card = document.createElement('div');
    card.className = `event-card feedback-card ${option.optimal ? 'feedback-optimal' : 'feedback-suboptimal'}`;

    const effectsHtml = this._renderEffects(option.effects, option.cost);

    card.innerHTML = `
      <div class="event-header">
        <div class="event-label ${option.optimal ? 'label-optimal' : 'label-suboptimal'}">
          ${option.optimal ? '✅ OPTIMAL DECISION' : '⚠️ SUBOPTIMAL DECISION'}
        </div>
      </div>
      <div class="event-body">
        <p class="feedback-text">${option.feedback}</p>
        <div class="feedback-effects">
          ${effectsHtml}
        </div>
      </div>
      <div class="event-actions">
        <button class="btn-primary btn-glow" id="feedback-continue">CONTINUE</button>
      </div>
    `;

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    document.getElementById('feedback-continue').addEventListener('click', () => {
      this.hide();
      if (onDone) onDone();
    });
  }

  _renderEffects(effects, cost) {
    let html = '<div class="effects-grid">';

    if (effects.timeline !== 0) {
      const cls = effects.timeline > 0 ? 'effect-positive' : 'effect-negative';
      html += `<div class="effect-item ${cls}">
        <span class="effect-label">Timeline</span>
        <span class="effect-value">${effects.timeline > 0 ? '+' : ''}${effects.timeline}%</span>
      </div>`;
    }
    if (effects.uptime !== 0) {
      const cls = effects.uptime > 0 ? 'effect-positive' : 'effect-negative';
      html += `<div class="effect-item ${cls}">
        <span class="effect-label">Uptime</span>
        <span class="effect-value">${effects.uptime > 0 ? '+' : ''}${effects.uptime}%</span>
      </div>`;
    }
    if (effects.hndlReduction > 0) {
      html += `<div class="effect-item effect-positive">
        <span class="effect-label">HNDL Defense</span>
        <span class="effect-value">+${effects.hndlReduction}</span>
      </div>`;
    }
    if (cost > 0) {
      html += `<div class="effect-item effect-negative">
        <span class="effect-label">Budget</span>
        <span class="effect-value">-$${cost}M</span>
      </div>`;
    }

    html += '</div>';
    return html;
  }

  // Show attack event
  showAttack(attack, onComplete) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay attack-overlay';

    const card = document.createElement('div');
    card.className = 'event-card attack-card';

    const typeLabel = attack.type === 'hndl' ? '🔓 HARVEST-NOW-DECRYPT-LATER' : '⚔️ ACTIVE QUANTUM INTRUSION';

    card.innerHTML = `
      <div class="event-header attack-header">
        <div class="event-scanline attack-scanline"></div>
        <div class="event-label attack-label">⚠️ ${attack.title}</div>
        <div class="attack-type">${typeLabel}</div>
      </div>
      <div class="event-body">
        <p class="attack-description">${attack.description}</p>
        <div class="attack-targets">
          <span class="targets-label">Targeted Nodes:</span>
          ${attack.targets.map(t => `<span class="target-tag">${t.toUpperCase()}</span>`).join('')}
        </div>
        <div class="data-harvested">
          <span class="harvest-icon">📦</span>
          <span class="harvest-text">Data Exposure: +${attack.dataHarvested}% harvested</span>
        </div>
      </div>
      <div class="event-actions">
        <button class="btn-primary btn-danger" id="attack-acknowledge">ACKNOWLEDGE THREAT</button>
      </div>
    `;

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    document.getElementById('attack-acknowledge').addEventListener('click', () => {
      this.hide();
      if (onComplete) onComplete();
    });
  }

  // Show epilogue
  showEpilogue(epilogueData, score, onComplete) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay';

    const card = document.createElement('div');
    card.className = 'event-card epilogue-card';

    let sectionsHtml = epilogueData.sections.map(s => `
      <div class="epilogue-section">
        <div class="epilogue-icon">${s.icon}</div>
        <div class="epilogue-section-content">
          <h4>${s.title}</h4>
          <p>${s.text}</p>
        </div>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="event-header epilogue-header">
        <div class="event-label epilogue-label">🔮 ${epilogueData.title}</div>
        <div class="event-subtitle">${epilogueData.subtitle}</div>
      </div>
      <div class="event-body epilogue-body">
        ${sectionsHtml}
        <p class="epilogue-footer">${epilogueData.footer}</p>
      </div>
      <div class="event-actions">
        <button class="btn-primary btn-glow" id="epilogue-done">VIEW FINAL SCORE</button>
      </div>
    `;

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    document.getElementById('epilogue-done').addEventListener('click', () => {
      this.hide();
      if (onComplete) onComplete();
    });
  }

  // Show final score screen
  showFinalScore(scoreData) {
    this.container.innerHTML = '';
    this.container.classList.add('active');

    const overlay = document.createElement('div');
    overlay.className = 'event-overlay';

    const card = document.createElement('div');
    card.className = 'event-card score-card';

    const grade = scoreData.grade;

    // Build decisions summary
    let decisionsHtml = scoreData.decisions.map(d => {
      const icon = d.optimal ? '✅' : '⚠️';
      return `<div class="score-decision ${d.optimal ? 'decision-good' : 'decision-bad'}">${icon} ${d.title}: ${d.chosenText}</div>`;
    }).join('');

    card.innerHTML = `
      <div class="event-header score-header">
        <div class="event-label">📊 MISSION COMPLETE</div>
      </div>
      <div class="event-body score-body">
        <div class="grade-display" style="color: ${grade.color}">
          <div class="grade-letter">${grade.grade}</div>
          <div class="grade-label">${grade.label}</div>
        </div>
        <div class="score-metrics">
          <div class="score-metric">
            <div class="metric-label">Timeline Integrity</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: ${Math.max(0, scoreData.timeline)}%; background: ${scoreData.timeline > 60 ? '#00ff88' : scoreData.timeline > 30 ? '#ffaa00' : '#ff2d6a'}"></div>
            </div>
            <div class="metric-value">${Math.max(0, scoreData.timeline)}%</div>
          </div>
          <div class="score-metric">
            <div class="metric-label">Network Uptime</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: ${Math.max(0, scoreData.uptime)}%; background: ${scoreData.uptime > 70 ? '#00ff88' : scoreData.uptime > 40 ? '#ffaa00' : '#ff2d6a'}"></div>
            </div>
            <div class="metric-value">${Math.max(0, scoreData.uptime)}%</div>
          </div>
          <div class="score-metric">
            <div class="metric-label">Budget Remaining</div>
            <div class="metric-bar">
              <div class="metric-fill" style="width: ${Math.max(0, (scoreData.budget / GAME_CONFIG.startingBudget) * 100)}%; background: #00d4ff"></div>
            </div>
            <div class="metric-value">$${scoreData.budget}M</div>
          </div>
          <div class="score-metric">
            <div class="metric-label">Data Harvested by Clockbreakers</div>
            <div class="metric-bar">
              <div class="metric-fill metric-fill-danger" style="width: ${Math.min(100, scoreData.totalHarvested)}%; background: #ff2d6a"></div>
            </div>
            <div class="metric-value">${scoreData.totalHarvested}%</div>
          </div>
        </div>
        <div class="grade-description">
          <p>${grade.description}</p>
        </div>
        <div class="score-decisions-summary">
          <h4>Your Decisions:</h4>
          ${decisionsHtml}
        </div>
      </div>
      <div class="event-actions">
        <button class="btn-primary btn-glow" id="play-again">PLAY AGAIN</button>
      </div>
    `;

    overlay.appendChild(card);
    this.container.appendChild(overlay);

    document.getElementById('play-again').addEventListener('click', () => {
      location.reload();
    });
  }

  // Typewriter effect
  _typewriterSequence(container, lines, onComplete, lineIndex = 0) {
    if (lineIndex >= lines.length) {
      if (onComplete) setTimeout(onComplete, 400);
      return;
    }

    const lineEl = document.createElement('p');
    lineEl.className = 'dialogue-line';
    container.appendChild(lineEl);

    const text = lines[lineIndex];
    let charIndex = 0;

    const typeChar = () => {
      if (charIndex < text.length) {
        lineEl.textContent += text[charIndex];
        charIndex++;
        setTimeout(typeChar, 18);
      } else {
        setTimeout(() => {
          this._typewriterSequence(container, lines, onComplete, lineIndex + 1);
        }, 300);
      }
    };

    typeChar();
  }

  hide() {
    this.container.innerHTML = '';
    this.container.classList.remove('active');
  }
}
