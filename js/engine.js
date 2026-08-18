/* ============================================
   THE TAPPER'S APPRENTICE — Visual Novel Engine
   ============================================ */

class VisualNovelEngine {
  constructor(script) {
    this.script = script;
    this.currentScene = null;
    this.currentNodeIndex = 0;
    this.currentNode = null;
    this.dialogueHistory = [];
    this.isTyping = false;
    this.typeTimer = null;
    this.autoMode = false;

    // DOM Elements
    this.bgLayer = document.getElementById('background-layer');
    this.charLayer = document.getElementById('character-layer');
    this.nameBox = document.getElementById('name-box');
    this.speakerName = document.getElementById('speaker-name');
    this.dialogueBox = document.getElementById('dialogue-box');
    this.dialogueText = document.getElementById('dialogue-text');
    this.continueIndicator = document.getElementById('continue-indicator');
    this.continueHint = document.getElementById('continue-hint');
    this.choicesPanel = document.getElementById('choices-panel');
    this.titleScreen = document.getElementById('title-screen');
    this.startBtn = document.getElementById('start-btn');

    this._bindEvents();
  }

  _bindEvents() {
    this.startBtn.addEventListener('click', () => this.start());
    this.dialogueBox.addEventListener('click', () => this.advance());
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Enter') this.advance();
    });
  }

  start() {
    this.titleScreen.classList.add('hidden');
    this._showTutorial();
  }

  _showTutorial() {
    const overlay = document.createElement('div');
    overlay.id = 'tutorial-overlay';
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(10, 10, 10, 0.92);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 200;
      animation: fadeInUp 0.5s ease;
    `;
    overlay.innerHTML = `
      <div style="text-align:center; max-width: 400px;">
        <h2 style="font-family: 'Lora', serif; color: #c8972b; font-size: 1.6rem; margin-bottom: 28px; letter-spacing: 0.05em;">How to Play</h2>
        <div style="display: flex; flex-direction: column; gap: 16px; text-align: left;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <span style="background: #c8972b; color: #2a1a0e; font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.8rem; padding: 6px 12px; border-radius: 4px; min-width: 70px; text-align: center;">Click</span>
            <span style="font-family: 'Nunito', sans-serif; color: #f5e8d0; font-size: 1rem;">or press <strong style="color:#c8972b">Space</strong> to advance dialogue</span>
          </div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <span style="background: #c8972b; color: #2a1a0e; font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.8rem; padding: 6px 12px; border-radius: 4px; min-width: 70px; text-align: center;">Choice</span>
            <span style="font-family: 'Nunito', sans-serif; color: #f5e8d0; font-size: 1rem;">Click options when they appear</span>
          </div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <span style="background: #c8972b; color: #2a1a0e; font-family: 'Nunito', sans-serif; font-weight: 700; font-size: 0.8rem; padding: 6px 12px; border-radius: 4px; min-width: 70px; text-align: center;">Skip</span>
            <span style="font-family: 'Nunito', sans-serif; color: #f5e8d0; font-size: 1rem;">Click while text is typing to skip ahead</span>
          </div>
        </div>
        <button id="tutorial-start" style="
          margin-top: 36px;
          font-family: 'Nunito', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #2a1a0e;
          background: #c8972b;
          border: none;
          border-radius: 6px;
          padding: 14px 48px;
          cursor: pointer;
          letter-spacing: 0.08em;
          transition: all 0.2s ease;
        ">Begin Story</button>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById('tutorial-start').addEventListener('click', () => {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.4s ease';
      setTimeout(() => {
        overlay.remove();
        this.showScene(this.script.startScene);
      }, 400);
    });
  }

  /* ─── SCENE MANAGEMENT ─── */
  showScene(sceneId) {
    const scene = this.script.scenes[sceneId];
    if (!scene) {
      console.error(`Scene not found: ${sceneId}`);
      return;
    }
    this.currentScene = sceneId;
    this.currentNodeIndex = 0;
    this._runNode(scene.nodes[0]);
  }

  _runNode(node) {
    // Hide previous UI
    this._hideChoices();

    this.currentNode = node;
    const type = node.type;

    if (type === 'background') {
      this._setBackground(node.value, node.fade !== false);
      this._next();

    } else if (type === 'dialogue') {
      this._showDialogue(node);

    } else if (type === 'character') {
      this._setCharacter(node.name, node.expression, node.position);

    } else if (type === 'choice') {
      this._showChoices(node.options);

    } else if (type === 'jump') {
      this.showScene(node.target);

    } else if (type === 'end') {
      this._showEnding();
    }
  }

  _next() {
    this.currentNodeIndex++;
    const scene = this.script.scenes[this.currentScene];
    if (!scene) return;
    if (this.currentNodeIndex < scene.nodes.length) {
      this._runNode(scene.nodes[this.currentNodeIndex]);
    }
  }

  /* ─── DIALOGUE ─── */
  _showDialogue(node) {
    const speaker = node.speaker;
    const text = node.text;

    // Speaker name
    if (speaker) {
      this.speakerName.textContent = speaker;
      this.nameBox.classList.remove('hidden');
    } else {
      this.nameBox.classList.add('hidden');
    }

    // Show dialogue box
    this.dialogueBox.classList.remove('hidden');
    this.continueIndicator.style.display = 'none';
    this.continueHint.style.display = 'block';

    // Typewriter effect
    this._typeText(text, () => {
      // Done typing
    });
  }

  _typeText(text, callback) {
    this.isTyping = true;
    this.dialogueText.textContent = '';
    let i = 0;
    const speed = this.currentNode?.speed || 28; // ms per character

    clearInterval(this.typeTimer);

    this.typeTimer = setInterval(() => {
      if (i < text.length) {
        this.dialogueText.textContent += text[i];
        i++;
      } else {
        clearInterval(this.typeTimer);
        this.isTyping = false;
        this.continueIndicator.style.display = 'block';
        this.continueHint.style.display = 'none';
        if (callback) callback();
      }
    }, speed);
  }

  _skipTypewriter(text) {
    clearInterval(this.typeTimer);
    this.dialogueText.textContent = text;
    this.isTyping = false;
    this.continueIndicator.style.display = 'block';
    this.continueHint.style.display = 'none';
  }

  advance() {
    if (this.isTyping) {
      // Skip to end of current text
      const scene = this.script.scenes[this.currentScene];
      const node = scene.nodes[this.currentNodeIndex];
      if (node && node.type === 'dialogue') {
        this._skipTypewriter(node.text);
      }
      return;
    }

    // Advance to next node
    this.currentNodeIndex++;
    const scene = this.script.scenes[this.currentScene];

    if (this.currentNodeIndex < scene.nodes.length) {
      this._runNode(scene.nodes[this.currentNodeIndex]);
    }
  }

  /* ─── BACKGROUNDS ─── */
  _setBackground(bgClass, fade = true) {
    if (fade) {
      this.bgLayer.classList.add('fade-out');
      setTimeout(() => {
        this.bgLayer.className = `bg-${bgClass}`;
        this.bgLayer.classList.remove('fade-out');
      }, 400);
    } else {
      this.bgLayer.className = `bg-${bgClass}`;
    }
  }

  /* ─── CHARACTERS ─── */
  _setCharacter(name, expression, position) {
    // Hide all characters first
    this._hideAllCharacters();

    if (!name) {
      this._next();
      return;
    }

    const sprite = document.getElementById(`char-${name}`);
    if (!sprite) {
      this._next();
      return;
    }

    // Apply position
    const pos = position || 'center';
    sprite.style.left = pos === 'left' ? '2%' : (pos === 'right' ? 'auto' : '50%');
    sprite.style.right = pos === 'right' ? '2%' : 'auto';
    sprite.style.transform = pos === 'center' ? 'translateX(-50%)' : 'translateX(0)';

    // Show portrait
    sprite.style.display = 'block';
    sprite.style.opacity = '1';

    this._next();
  }

  _hideAllCharacters() {
    const chars = ['nkechi', 'papa-obiora', 'emeka', 'ngozi'];
    chars.forEach(c => {
      const el = document.getElementById(`char-${c}`);
      if (el) {
        el.style.opacity = '0';
        el.style.display = 'none';
      }
    });
  }

  /* ─── CHOICES ─── */
  _showChoices(options) {
    this.dialogueBox.classList.add('hidden');
    this.nameBox.classList.add('hidden');
    this.choicesPanel.innerHTML = '';

    options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => this._selectChoice(opt));
      this.choicesPanel.appendChild(btn);
    });

    this.choicesPanel.classList.remove('hidden');
  }

  _selectChoice(option) {
    this._hideChoices();
    this.dialogueBox.classList.remove('hidden');

    if (option.jump) {
      this.showScene(option.jump);
    } else {
      this._next();
    }
  }

  _hideChoices() {
    this.choicesPanel.classList.add('hidden');
    this.choicesPanel.innerHTML = '';
  }

  /* ─── ENDING ─── */
  _showEnding() {
    this.dialogueBox.classList.add('hidden');
    this.nameBox.classList.add('hidden');
    this.bgLayer.style.background = 'linear-gradient(135deg, #0d1a0d 0%, #1a3a0d 50%, #0d1a0d 100%)';
    this.charLayer.innerHTML = '';

    const ending = document.createElement('div');
    ending.style.cssText = `
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #f5e8d0;
      font-family: 'Lora', serif;
      text-align: center;
      z-index: 50;
    `;
    ending.innerHTML = `
      <h2 style="font-size: 2.5rem; color: #c8972b; margin-bottom: 16px;">To Be Continued...</h2>
      <p style="font-size: 1.1rem; opacity: 0.7; margin-bottom: 40px;">Chapter 1 Complete</p>
      <p style="font-size: 1rem; opacity: 0.5; max-width: 400px; line-height: 1.7;">
        The story continues in the next chapter.<br>
        Nkechi's journey is just beginning.
      </p>
      <button onclick="location.reload()" style="
        margin-top: 40px;
        font-family: Nunito, sans-serif;
        font-size: 1rem;
        font-weight: 700;
        color: #2a1a0e;
        background: #c8972b;
        border: none;
        border-radius: 6px;
        padding: 12px 40px;
        cursor: pointer;
        letter-spacing: 0.08em;
      ">Play Again</button>
    `;
    document.getElementById('game-container').appendChild(ending);
  }
}

// Boot the engine
const engine = new VisualNovelEngine(GAME_SCRIPT);
