import 'package:dino_run/game/level.dart';
import 'package:hive/hive.dart';

/// Saves which levels are unlocked and how many stars each one got.
class ProgressManager {
  ProgressManager._internal();

  static final ProgressManager _instance = ProgressManager._internal();

  static ProgressManager get instance => _instance;

  Box _box;

  /// Opens the Hive box. Must be called once after [Hive.init].
  Future<void> init() async {
    _box = await Hive.openBox('progress');
  }

  /// Highest level the player is allowed to play.
  int get unlockedLevel => _box.get('unlocked', defaultValue: 1) as int;

  /// Best star count (0 to 3) for [level].
  int starsOf(int level) => _box.get('stars_$level', defaultValue: 0) as int;

  /// Total stars across all levels.
  int get totalStars {
    var sum = 0;
    for (var i = 1; i <= totalLevels; ++i) {
      sum += starsOf(i);
    }
    return sum;
  }

  bool isUnlocked(int level) => level <= unlockedLevel;

  /// Records that [level] was finished with [stars] stars
  /// and unlocks the next level.
  void completeLevel(int level, int stars) {
    if (stars > starsOf(level)) {
      _box.put('stars_$level', stars);
    }
    final next = level + 1;
    if (next <= totalLevels && next > unlockedLevel) {
      _box.put('unlocked', next);
    }
  }
}
