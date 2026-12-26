import { createColorRushScene } from './ColorRushScene.js';

export const colorRushDefinition = {
  id: 'color-rush',
  name: 'Color Rush',
  description: 'Choose the matching color before the 30-second clock runs out.',
  instructions: [
    'Read the color word shown in the center.',
    'Tap or press the matching color button.',
    'Build streaks to earn bonus points.',
    'A wrong choice or timeout costs one streak.'
  ],
  controls: [
    { action: 'Choose a color', keys: '1 / 2 / 3 / 4 or Tap' }
  ],
  achievements: [
    { id: 'first-hit', name: 'First Spark', description: 'Complete one correct round.', icon: '⚡' },
    { id: 'streak-10', name: 'Color Master', description: 'Reach a 10-answer streak.', icon: '🌈' }
  ],
  createScenes({ Phaser }) {
    return [createColorRushScene(Phaser)];
  }
};
