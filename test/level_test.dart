import 'dart:math';

import 'package:dino_run/game/enemy.dart';
import 'package:dino_run/game/level.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('there are 100 levels and every one builds', () {
    expect(totalLevels, 100);
    for (var i = 1; i <= totalLevels; ++i) {
      final level = LevelConfig.of(i);
      expect(level.number, i);
      expect(level.enemyTypes, isNotEmpty);
    }
  });

  test('every 10th level is a boss level', () {
    for (var i = 1; i <= totalLevels; ++i) {
      expect(LevelConfig.of(i).isBoss, i % 10 == 0);
    }
  });

  test('difficulty never decreases between normal levels', () {
    LevelConfig prev;
    for (var i = 1; i <= totalLevels; ++i) {
      final level = LevelConfig.of(i);
      if (level.isBoss) continue;
      if (prev != null) {
        expect(
            level.speedMultiplier, greaterThanOrEqualTo(prev.speedMultiplier));
        expect(level.spawnInterval, lessThanOrEqualTo(prev.spawnInterval));
        expect(level.targetScore, greaterThan(prev.targetScore));
      }
      prev = level;
    }
  });

  test('boss levels are harder than the level before', () {
    for (var i = 10; i <= totalLevels; i += 10) {
      final boss = LevelConfig.of(i);
      final before = LevelConfig.of(i - 1);
      expect(boss.speedMultiplier, greaterThan(before.speedMultiplier));
      expect(boss.spawnInterval, lessThan(before.spawnInterval));
    }
  });

  test('enemy types unlock gradually', () {
    expect(LevelConfig.of(1).enemyTypes, [EnemyType.AngryPig]);
    expect(LevelConfig.of(5).enemyTypes, contains(EnemyType.Bat));
    expect(LevelConfig.of(5).enemyTypes, isNot(contains(EnemyType.Rino)));
    expect(LevelConfig.of(100).enemyTypes.length, EnemyType.values.length);
  });

  test('spawn gap never goes below the jump-safe minimum', () {
    final random = Random(42);
    for (var i = 1; i <= totalLevels; ++i) {
      final level = LevelConfig.of(i);
      for (var k = 0; k < 200; ++k) {
        expect(level.nextSpawnDelay(random),
            greaterThanOrEqualTo(level.minSpawnGap));
      }
    }
  });

  test('only level 100 is the last level', () {
    expect(LevelConfig.of(99).isLast, isFalse);
    expect(LevelConfig.of(100).isLast, isTrue);
  });

  test('stars depend on lives left', () {
    expect(LevelConfig.starsFor(5), 3);
    expect(LevelConfig.starsFor(4), 2);
    expect(LevelConfig.starsFor(3), 2);
    expect(LevelConfig.starsFor(2), 1);
    expect(LevelConfig.starsFor(1), 1);
  });
}
