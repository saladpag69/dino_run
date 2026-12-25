import 'package:dino_run/game/level.dart';
import 'package:dino_run/screens/game_play.dart';
import 'package:dino_run/screens/level_select.dart';
import 'package:dino_run/widgets/stars.dart';
import 'package:flutter/material.dart';

// Shown when the player reaches the target score of a level.
class LevelCompleteMenu extends StatelessWidget {
  final LevelConfig level;

  // Stars earned in this run (1 to 3).
  final int stars;

  // This function will be called when retry button is pressed.
  final Function onRetryPressed;

  const LevelCompleteMenu({
    Key key,
    @required this.level,
    @required this.stars,
    @required this.onRetryPressed,
  })  : assert(level != null),
        assert(stars != null),
        assert(onRetryPressed != null),
        super(key: key);

  @override
  Widget build(BuildContext context) {
    final buttons = <Widget>[
      RaisedButton(
        child: Text('Retry', style: TextStyle(fontSize: 24.0)),
        onPressed: () => onRetryPressed.call(),
      ),
      RaisedButton(
        child: Text('Levels', style: TextStyle(fontSize: 24.0)),
        onPressed: () {
          Navigator.of(context).pushReplacement(
            MaterialPageRoute(builder: (context) => LevelSelect()),
          );
        },
      ),
    ];

    if (!level.isLast) {
      buttons.add(
        RaisedButton(
          child: Text('Next', style: TextStyle(fontSize: 24.0)),
          onPressed: () {
            Navigator.of(context).pushReplacement(
              MaterialPageRoute(
                builder: (context) => GamePlay(levelNumber: level.number + 1),
              ),
            );
          },
        ),
      );
    }

    return Center(
      child: Card(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20.0),
        ),
        color: Colors.black.withOpacity(0.5),
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: 60.0, vertical: 30.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                level.isLast
                    ? 'You beat all $totalLevels levels!'
                    : 'Level ${level.number} Complete',
                style: TextStyle(fontSize: 30.0, color: Colors.white),
              ),
              Stars(count: stars, size: 40.0),
              SizedBox(height: 10.0),
              Wrap(spacing: 8.0, children: buttons),
            ],
          ),
        ),
      ),
    );
  }
}
