import { createBaseGameScene } from '../../scenes/BaseGameScene.js';

const COLORS = [
  { name: 'Red', hex: '#ef4444', value: 0xef4444, key: 'ONE' },
  { name: 'Blue', hex: '#3b82f6', value: 0x3b82f6, key: 'TWO' },
  { name: 'Green', hex: '#22c55e', value: 0x22c55e, key: 'THREE' },
  { name: 'Gold', hex: '#eab308', value: 0xeab308, key: 'FOUR' },
];

export function createColorRushScene(Phaser) {
  return class ColorRushScene extends createBaseGameScene(Phaser, 'ColorRushScene') {
    constructor() {
      super();
      this.score = 0;
      this.streak = 0;
      this.timeLeft = 30;
      this.answer = null;
      this.started = false;
      this.finished = false;
      this.choiceObjects = [];
    }

    create() {
      this.cameras.main.setBackgroundColor('#09090b');
      this.add.rectangle(400, 220, 760, 400, 0x111113, 0.92);

      this.scoreText = this.add.text(400, 54, 'Score 0', {
        fontFamily: 'Arial',
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#fafafa',
      }).setOrigin(0.5);

      this.timerText = this.add.text(650, 54, '30.0', {
        fontFamily: 'Arial',
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#22d3ee',
      }).setOrigin(0.5);

      this.streakText = this.add.text(150, 54, 'Streak 0', {
        fontFamily: 'Arial',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#f59e0b',
      }).setOrigin(0.5);

      this.prompt = this.add.text(400, 150, 'GET READY', {
        fontFamily: 'Arial',
        fontSize: '44px',
        fontStyle: 'bold',
        color: '#fafafa',
      }).setOrigin(0.5);

      this.hint = this.add.text(400, 198, 'Choose the matching color', {
        fontFamily: 'Arial',
        fontSize: '16px',
        color: '#a1a1aa',
      }).setOrigin(0.5);

      this.createChoices();
      this.startKeyboard();
      this.time.delayedCall(700, () => {
        this.started = true;
        this.nextRound();
      });
    }

    createChoices() {
      const positions = [
        [220, 300],
        [360, 300],
        [500, 300],
        [640, 300],
      ];

      COLORS.forEach((color, index) => {
        const [x, y] = positions[index];
        const button = this.add.rectangle(x, y, 118, 118, color.value)
          .setStrokeStyle(4, 0xffffff, 0.16)
          .setInteractive({ useHandCursor: true });
        const label = this.add.text(x, y + 78, color.name, {
          fontFamily: 'Arial',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#fafafa',
        }).setOrigin(0.5);

        button.on('pointerdown', () => this.choose(index));
        this.choiceObjects.push({ button, label });
      });
    }

    startKeyboard() {
      const keys = [
        this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ONE),
        this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.TWO),
        this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.THREE),
        this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.FOUR),
      ];
      keys.forEach((key, index) => key.on('down', () => this.choose(index)));
    }

    nextRound() {
      if (this.finished) return;
      if (this.answer !== null) {
        this.choiceObjects[this.answer]?.button.setStrokeStyle(4, 0xffffff, 0.16);
      }

      const targetIndex = Phaser.Math.Between(0, COLORS.length - 1);
      this.answer = targetIndex;
      const target = COLORS[targetIndex];
      this.prompt.setText(target.name).setColor(target.hex);
      this.hint.setText(`Round ${this.streak + 1} — find ${target.name}`);
      this.choiceObjects[targetIndex]?.button.setStrokeStyle(4, 0xffffff, 0.16);
    }

    choose(index) {
      if (!this.started || this.finished) return;
      const selected = this.choiceObjects[index];
      if (!selected) return;

      if (index === this.answer) {
        this.streak += 1;
        this.score += 100 + Math.min(200, this.streak * 10);
        selected.button.setStrokeStyle(5, 0xfafafa, 1);

        if (this.streak === 1) this.unlockAchievement('first-hit');
        if (this.streak === 10) this.unlockAchievement('streak-10');

        this.scoreText.setText(`Score ${this.score}`);
        this.streakText.setText(`Streak ${this.streak}`);
        this.reportScore(this.score);
        this.nextRound();
      } else {
        this.streak = 0;
        selected.button.setStrokeStyle(5, 0xff0000, 1);
        this.streakText.setText('Streak 0');
        this.time.delayedCall(180, () => selected.button.setStrokeStyle(4, 0xffffff, 0.16));
      }
    }

    update(time, delta) {
      if (!this.started || this.finished) return;

      this.timeLeft -= delta / 1000;
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.finish();
      }
      this.timerText.setText(this.timeLeft.toFixed(1));
    }

    finish() {
      if (this.finished) return;
      this.finished = true;
      this.choiceObjects.forEach(({ button }) => button.disableInteractive());
      this.prompt.setText('TIME!').setColor('#22d3ee');
      this.hint.setText(`Final score: ${this.score}`);
      this.reportScore(this.score);

      const replay = this.add.text(400, 390, 'Tap here to play again', {
        fontFamily: 'Arial',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fafafa',
        backgroundColor: '#7c3aed',
        padding: { x: 16, y: 10 },
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      replay.on('pointerdown', () => this.scene.restart());
    }
  };
}
