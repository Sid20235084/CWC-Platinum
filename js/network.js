// ============================================================
// network.js — Canvas-based KGRN Network Map Renderer
// Draws animated nodes, connections, data flow particles, attacks
// ============================================================

class NetworkRenderer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.connections = [];
    this.particles = [];
    this.attackParticles = [];
    this.animFrame = null;
    this.time = 0;
    this.activeAttackTargets = [];
    this.hoveredNode = null;

    // Build node lookup
    this.nodeMap = {};

    this._resize();
    window.addEventListener('resize', () => this._resize());
    this.canvas.addEventListener('mousemove', (e) => this._onMouseMove(e));
    this.canvas.addEventListener('click', (e) => this._onClick(e));
  }

  _resize() {
    const container = this.canvas.parentElement;
    this.canvas.width = container.clientWidth;
    this.canvas.height = container.clientHeight;
    this.w = this.canvas.width;
    this.h = this.canvas.height;
  }

  init(nodes, connections) {
    this.nodes = nodes.map(n => ({
      ...n,
      px: n.x * this.w,
      py: n.y * this.h,
      radius: n.type === 'headquarters' ? 28 : n.type === 'cloud' ? 22 : 20,
      pulsePhase: Math.random() * Math.PI * 2,
    }));
    this.connections = connections;
    this.nodeMap = {};
    this.nodes.forEach(n => this.nodeMap[n.id] = n);

    // Initialize data flow particles
    this.particles = [];
    this.connections.forEach((conn, i) => {
      for (let j = 0; j < 3; j++) {
        this.particles.push({
          connIndex: i,
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.003,
          size: 2 + Math.random() * 2,
        });
      }
    });

    this.start();
  }

  start() {
    if (this.animFrame) return;
    const loop = () => {
      this.time += 0.016;
      this._update();
      this._draw();
      this.animFrame = requestAnimationFrame(loop);
    };
    loop();
  }

  stop() {
    if (this.animFrame) {
      cancelAnimationFrame(this.animFrame);
      this.animFrame = null;
    }
  }

  updateNodeStatus(nodeId, status) {
    if (this.nodeMap[nodeId]) {
      this.nodeMap[nodeId].status = status;
    }
  }

  triggerAttack(targetIds) {
    this.activeAttackTargets = targetIds;
    this.attackParticles = [];
    // Create attack particles heading toward targets
    targetIds.forEach(tid => {
      const target = this.nodeMap[tid];
      if (!target) return;
      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 200 + Math.random() * 150;
        this.attackParticles.push({
          x: target.px + Math.cos(angle) * dist,
          y: target.py + Math.sin(angle) * dist,
          tx: target.px,
          ty: target.py,
          speed: 1 + Math.random() * 2,
          life: 1.0,
          size: 3 + Math.random() * 3,
        });
      }
    });

    // Clear attack after 4 seconds
    setTimeout(() => {
      this.activeAttackTargets = [];
      this.attackParticles = [];
    }, 4000);
  }

  _getStatusColor(status) {
    switch (status) {
      case 'secured': return '#00ff88';
      case 'partial': return '#ffaa00';
      case 'vulnerable': default: return '#ff2d6a';
    }
  }

  _getConnectionColor(conn) {
    return conn.secured ? '#00ff8866' : '#00f0ff33';
  }

  _onMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    this.hoveredNode = null;
    for (const node of this.nodes) {
      const dx = mx - node.px;
      const dy = my - node.py;
      if (Math.sqrt(dx * dx + dy * dy) < node.radius + 10) {
        this.hoveredNode = node;
        this.canvas.style.cursor = 'pointer';
        return;
      }
    }
    this.canvas.style.cursor = 'default';
  }

  _onClick(e) {
    if (this.hoveredNode && this.onNodeClick) {
      this.onNodeClick(this.hoveredNode);
    }
  }

  _update() {
    // Update positions on resize
    this.nodes.forEach(n => {
      n.px = n.x * this.w;
      n.py = n.y * this.h;
    });

    // Update data flow particles
    this.particles.forEach(p => {
      p.progress += p.speed;
      if (p.progress > 1) p.progress -= 1;
    });

    // Update attack particles
    this.attackParticles.forEach(p => {
      const dx = p.tx - p.x;
      const dy = p.ty - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 2) {
        p.x += (dx / dist) * p.speed;
        p.y += (dy / dist) * p.speed;
      }
      p.life -= 0.003;
    });
    this.attackParticles = this.attackParticles.filter(p => p.life > 0);
  }

  _draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    // Draw connections
    this.connections.forEach((conn, i) => {
      const fromNode = this.nodeMap[conn.from];
      const toNode = this.nodeMap[conn.to];
      if (!fromNode || !toNode) return;

      // Connection line
      ctx.beginPath();
      ctx.strokeStyle = this._getConnectionColor(conn);
      ctx.lineWidth = conn.secured ? 2.5 : 1.5;

      if (conn.type === 'vpn') {
        // Dashed line for VPN
        ctx.setLineDash([8, 6]);
      } else {
        ctx.setLineDash([]);
      }

      ctx.moveTo(fromNode.px, fromNode.py);
      ctx.lineTo(toNode.px, toNode.py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Connection label at midpoint
      const mx = (fromNode.px + toNode.px) / 2;
      const my = (fromNode.py + toNode.py) / 2;
      ctx.font = '10px Rajdhani, sans-serif';
      ctx.fillStyle = '#ffffff44';
      ctx.textAlign = 'center';
      ctx.fillText(conn.label, mx, my - 8);
    });

    // Draw data flow particles
    this.particles.forEach(p => {
      const conn = this.connections[p.connIndex];
      if (!conn) return;
      const fromNode = this.nodeMap[conn.from];
      const toNode = this.nodeMap[conn.to];
      if (!fromNode || !toNode) return;

      const x = fromNode.px + (toNode.px - fromNode.px) * p.progress;
      const y = fromNode.py + (toNode.py - fromNode.py) * p.progress;

      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = conn.secured ? '#00ff8855' : '#00f0ff44';
      ctx.fill();
    });

    // Draw attack particles
    this.attackParticles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      const alpha = Math.floor(p.life * 200);
      ctx.fillStyle = `rgba(255, 45, 106, ${p.life * 0.8})`;
      ctx.fill();

      // Trail
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 45, 106, ${p.life * 0.2})`;
      ctx.fill();
    });

    // Draw nodes
    this.nodes.forEach(node => {
      const isHovered = this.hoveredNode === node;
      const isAttacked = this.activeAttackTargets.includes(node.id);
      const pulse = Math.sin(this.time * 2 + node.pulsePhase) * 0.3 + 0.7;
      const statusColor = this._getStatusColor(node.status);

      // Outer glow
      const glowRadius = node.radius + 12 + (isHovered ? 6 : 0);
      const gradient = ctx.createRadialGradient(node.px, node.py, node.radius * 0.5, node.px, node.py, glowRadius);
      gradient.addColorStop(0, isAttacked ? 'rgba(255, 45, 106, 0.3)' : statusColor.slice(0, 7) + '33');
      gradient.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(node.px, node.py, glowRadius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Attack ring
      if (isAttacked) {
        const attackPulse = Math.sin(this.time * 6) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(node.px, node.py, node.radius + 18 + attackPulse * 8, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 45, 106, ${attackPulse * 0.6})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(node.px, node.py, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = isAttacked ? '#1a0510' : '#0d1225';
      ctx.fill();
      ctx.strokeStyle = isHovered ? '#ffffff' : statusColor;
      ctx.lineWidth = isHovered ? 2.5 : 2;
      ctx.globalAlpha = 0.5 + pulse * 0.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Node icon/type indicator
      let icon = '🏢';
      if (node.type === 'headquarters') icon = '🏛️';
      else if (node.type === 'mobile') icon = '📡';
      else if (node.type === 'cloud') icon = '☁️';
      else icon = '🔬';

      ctx.font = `${node.radius * 0.8}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(icon, node.px, node.py);

      // Node label
      ctx.font = `bold 12px Rajdhani, sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(node.shortName, node.px, node.py + node.radius + 6);

      // Status indicator dot
      ctx.beginPath();
      ctx.arc(node.px + node.radius - 2, node.py - node.radius + 2, 5, 0, Math.PI * 2);
      ctx.fillStyle = statusColor;
      ctx.fill();
    });

    // Draw tooltip for hovered node
    if (this.hoveredNode) {
      this._drawTooltip(this.hoveredNode);
    }
  }

  _drawTooltip(node) {
    const ctx = this.ctx;
    const tooltipW = 260;
    const lineH = 18;
    const lines = [
      node.name,
      `Location: ${node.location}`,
      `Status: ${node.status.toUpperCase()}`,
      `Protocols: ${node.protocols.join(', ')}`,
    ];
    const tooltipH = lines.length * lineH + 20;

    let tx = node.px + node.radius + 15;
    let ty = node.py - tooltipH / 2;

    // Keep tooltip on screen
    if (tx + tooltipW > this.w) tx = node.px - node.radius - 15 - tooltipW;
    if (ty < 10) ty = 10;
    if (ty + tooltipH > this.h - 10) ty = this.h - 10 - tooltipH;

    // Background
    ctx.fillStyle = 'rgba(10, 14, 30, 0.92)';
    ctx.strokeStyle = '#00f0ff44';
    ctx.lineWidth = 1;
    this._roundRect(ctx, tx, ty, tooltipW, tooltipH, 8);
    ctx.fill();
    ctx.stroke();

    // Text
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    lines.forEach((line, i) => {
      ctx.font = i === 0 ? 'bold 13px Rajdhani, sans-serif' : '12px Rajdhani, sans-serif';
      ctx.fillStyle = i === 0 ? '#00f0ff' : '#ffffffaa';
      ctx.fillText(line, tx + 12, ty + 10 + i * lineH);
    });
  }

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}
