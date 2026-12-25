import 'dart:math';

import 'package:dino_run/game/enemy.dart';
import 'package:flutter/foundation.dart';

/// Total number of levels in the game.
const int totalLevels = 100;

/// Every [bossEvery]-th level is a boss level.
const int bossEvery = 10;

/// Describes the difficulty of a single level.
///
/// All 100 levels are generated from a formula, so difficulty
/// rises smoothly from level 1 to level 100 and every 10th
/// level is a harder boss level.
class LevelConfig {
  /// Level number from 1 to [totalLevels].
  final int number;

  /// Score the player has to reach to finish this level.
  /// Score increases by 60 every second.
  final int targetScore;

  /// Multiplier applied to every enemy's base speed.
  final double speedMultiplier;

  /// Average seconds between two enemy spawns.
  final double spawnInterval;

  /// Spawn gap never goes below this, so every level stays beatable.
  final double minSpawnGap;

  /// Enemy types that may appear in this level.
  final List<EnemyType> enemyTypes;

  /// True for every [bossEvery]-th level.
  final bool isBoss;

  const LevelConfig({
    @required this.number,
    @required this.targetScore,
    @required this.speedMultiplier,
    @required this.spawnInterval,
    @required this.minSpawnGap,
    @required this.enemyTypes,
    @required this.isBoss,
  });

  /// Builds the config for level [number] (1 to [totalLevels]).
  factory LevelConfig.of(int number) {
    assert(number >= 1 && number <= totalLevels);

    // 0.0 at level 1, 1.0 at level 100.
    final t = (number - 1) / (totalLevels - 1);
    final isBoss = number % bossEvery == 0;

    // 10 seconds at level 1, up to ~50 seconds at level 100.
    var target = 600 + (number - 1) * 25;

    // Enemies get up to 80% faster by level 100.
    var speed = 1.0 + 0.8 * t;

    // From one enemy every 2.6s down to one every 1.3s.
    var interval = 2.6 - 1.3 * t;

    if (isBoss) {
      target = (target * 1.5).round();
      speed += 0.1;
      interval *= 0.85;
    }

    List<EnemyType> types;
    if (number < 5) {
      types = const [EnemyType.AngryPig];
    } else if (number < 15) {
      types = const [EnemyType.AngryPig, EnemyType.Bat];
    } else {
      types = EnemyType.values;
    }

    return LevelConfig(
      number: number,
      targetScore: target,
      speedMultiplier: speed,
      spawnInterval: interval,
      // Dino stays in the air for about 1 second per jump.
      minSpawnGap: 1.1,
      enemyTypes: types,
      isBoss: isBoss,
    );
  }

  /// True if this is the last level.
  bool get isLast => number >= totalLevels;

  /// Returns a random wait time before the next spawn
  /// (interval ±25%, but never below [minSpawnGap]).
  double nextSpawnDelay(Random random) {
    final jitter = 0.75 + random.nextDouble() * 0.5;
    return max(minSpawnGap, spawnInterval * jitter);
  }

  /// Stars earned for finishing with [livesLeft] out of 5 lives.
  static int starsFor(int livesLeft) {
    if (livesLeft >= 5) return 3;
    if (livesLeft >= 3) return 2;
    if (livesLeft >= 1) return 1;
    return 0;
  }
}
