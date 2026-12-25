import 'dart:math';
import 'dart:ui';

import 'package:dino_run/game/enemy.dart';
import 'package:dino_run/game/game.dart';
import 'package:dino_run/game/level.dart';
import 'package:flame/components/component.dart';
import 'package:flame/components/mixins/has_game_ref.dart';

// This class is responsible for spawning random enemies
// based on the current [LevelConfig].
class EnemyManager extends Component with HasGameRef<DinoGame> {
  /// Random generator required for randomly selecting [EnemyType]
  final Random _random = Random();

  /// Difficulty settings of the current level.
  final LevelConfig level;

  // Seconds left until the next enemy spawns.
  double _countdown = 0.0;

  // When false, no new enemies are spawned (e.g. after level is complete).
  bool _active = true;

  EnemyManager(this.level) {
    reset();
  }

  /// This method is responsible for spawning an enemy of random [EnemyType]
  /// from the types allowed in [level].
  void spawnRandomEnemy() {
    final types = level.enemyTypes;
    final randomEnemyType = types[_random.nextInt(types.length)];
    final newEnemy = Enemy(
      randomEnemyType,
      speedMultiplier: level.speedMultiplier,
    );
    gameRef.addLater(newEnemy);
  }

  /// Not needed for [EnemyManager] but [Component] class forces to implement it.
  @override
  void render(Canvas c) {}

  @override
  void update(double t) {
    if (!_active) return;

    _countdown -= t;
    if (_countdown <= 0) {
      spawnRandomEnemy();
      _countdown = level.nextSpawnDelay(_random);
    }
  }

  /// Stops spawning new enemies.
  void stop() {
    _active = false;
  }

  /// Resets spawning to the start of the level.
  void reset() {
    _active = true;
    // Give the player a short breather at the start.
    _countdown = 1.5;
  }
}
