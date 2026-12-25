import 'package:dino_run/game/level.dart';
import 'package:flutter/material.dart';

// Builds the heads-up display for this game.
class HUD extends StatelessWidget {
  // This function will be called when pause button is pressed.
  final Function onPausePressed;

  // A value notifier to update the health bar.
  final ValueNotifier<int> life;

  // A value notifier (0.0 to 1.0) to update the level progress bar.
  final ValueNotifier<double> progress;

  // The level being played.
  final LevelConfig level;

  const HUD({
    Key key,
    @required this.onPausePressed,
    @required this.life,
    @required this.progress,
    @required this.level,
  })  : assert(onPausePressed != null),
        assert(life != null),
        assert(progress != null),
        assert(level != null),
        super(key: key);

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                IconButton(
                  icon: Icon(
                    Icons.pause,
                    color: Colors.white,
                    size: 30.0,
                  ),
                  onPressed: () {
                    onPausePressed.call();
                  },
                ),
                Text(
                  level.isBoss
                      ? 'Level ${level.number}  BOSS'
                      : 'Level ${level.number}',
                  style: TextStyle(
                    fontSize: 18.0,
                    color: level.isBoss ? Colors.amber : Colors.white,
                  ),
                ),
              ],
            ),
            ValueListenableBuilder(
              valueListenable: life,
              builder: (BuildContext context, value, Widget child) {
                final list = <Widget>[];

                // This loop decides how many hearts are filled and how many are empty
                // depending upon the current dino life.
                for (int i = 0; i < 5; ++i) {
                  list.add(
                    Icon(
                      (i < value) ? Icons.favorite : Icons.favorite_border,
                      color: Colors.red,
                    ),
                  );
                }

                return Row(
                  children: list,
                );
              },
            )
          ],
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16.0),
          child: ValueListenableBuilder(
            valueListenable: progress,
            builder: (BuildContext context, double value, Widget child) {
              return LinearProgressIndicator(
                value: value,
                backgroundColor: Colors.white24,
                valueColor: AlwaysStoppedAnimation<Color>(
                  level.isBoss ? Colors.amber : Colors.greenAccent,
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}
