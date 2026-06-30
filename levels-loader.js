/**
 * LEVEL LOADER SYSTEM
 * Loads levels from external JSON files instead of embedding them in game.js
 * Keeps the main game file manageable as you scale to 100+ levels
 */

const LevelLoader = {
  levels: [],
  loaded: false,
  
  async loadAllLevels() {
    if (this.loaded) return this.levels;
    
    const levelFiles = [
      'levels/level-00-lobby.json',
      'levels/level-01-power-plant.json',
      'levels/level-02-pool-rooms.json',
      'levels/level-03-electrical.json',
      'levels/level-04-threshold.json',
      'levels/level-05-mail-room.json',
      'levels/level-06-crawlspaces.json',
      'levels/level-07-reception-loop.json',
      'levels/level-08-substation.json',
      'levels/level-09-deep-end.json',
      'levels/level-10-raqqa.json',
      'levels/level-11-archive.json',
      'levels/level-12-greenhouse.json',
      'levels/level-13-corridor.json',
      'levels/level-14-stairwell.json',
      'levels/level-15-break-room.json',
      'levels/level-16-nova-scotia.json',
      'levels/level-17-void-expanse.json',
      'levels/level-18-fractured-museum.json',
      'levels/level-19-infinite-library.json',
      'levels/level-20-godspace.json',
    ];
    
    for (const file of levelFiles) {
      try {
        const response = await fetch(file);
        if (!response.ok) {
          console.warn(`⚠ Level file not found: ${file}`);
          continue;
        }
        const levelData = await response.json();
        this.levels.push(levelData);
      } catch (error) {
        console.error(`❌ Error loading ${file}:`, error);
      }
    }
    
    this.loaded = true;
    console.log(`✓ Loaded ${this.levels.length} levels`);
    return this.levels;
  },
  
  getLevel(idx) {
    return this.levels[idx] || null;
  },
  
  getLevelCount() {
    return this.levels.length;
  },
};
