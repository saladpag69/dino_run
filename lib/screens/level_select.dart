import 'package:dino_run/game/level.dart';
import 'package:dino_run/game/progress_manager.dart';
import 'package:dino_run/screens/game_play.dart';
import 'package:dino_run/screens/main_menu.dart';
import 'package:dino_run/widgets/stars.dart';
import 'package:flutter/material.dart';

/// Grid of all 100 levels. Locked levels can't be tapped.
class LevelSelect extends StatelessWidget {
  const LevelSelect({Key key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final progress = ProgressManager.instance;

    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          image: DecorationImage(
            image: AssetImage('assets/images/background.png'),
            fit: BoxFit.cover,
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              Row(
                children: [
                  IconButton(
                    icon: Icon(
                      Icons.arrow_back_ios_rounded,
                      color: Colors.white,
                      size: 30.0,
                    ),
                    onPressed: () {
                      Navigator.of(context).pushReplacement(
                        MaterialPageRoute(builder: (context) => MainMenu()),
                      );
                    },
                  ),
                  Expanded(
                    child: Text(
                      'Select Level',
                      style: TextStyle(fontSize: 30.0, color: Colors.white),
                    ),
                  ),
                  Icon(Icons.star, color: Colors.amber),
                  Padding(
                    padding: const EdgeInsets.only(right: 16.0, left: 4.0),
                    child: Text(
                      '${progress.totalStars} / ${totalLevels * 3}',
                      style: TextStyle(fontSize: 20.0, color: Colors.white),
                    ),
                  ),
                ],
              ),
              Expanded(
                child: GridView.builder(
                  padding: const EdgeInsets.all(12.0),
                  gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 10,
                    mainAxisSpacing: 8.0,
                    crossAxisSpacing: 8.0,
                  ),
                  itemCount: totalLevels,
                  itemBuilder: (context, index) {
                    final number = index + 1;
                    return _LevelTile(
                      number: number,
                      unlocked: progress.isUnlocked(number),
                      stars: progress.starsOf(number),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _LevelTile extends StatelessWidget {
  final int number;
  final bool unlocked;
  final int stars;

  const _LevelTile({
    Key key,
    @required this.number,
    @required this.unlocked,
    @required this.stars,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final isBoss = number % bossEvery == 0;
    final color =
        !unlocked ? Colors.black45 : (isBoss ? Colors.deepOrange : Colors.blue);

    return Material(
      color: color,
      borderRadius: BorderRadius.circular(10.0),
      child: InkWell(
        borderRadius: BorderRadius.circular(10.0),
        onTap: !unlocked
            ? null
            : () {
                Navigator.of(context).pushReplacement(
                  MaterialPageRoute(
                    builder: (context) => GamePlay(levelNumber: number),
                  ),
                );
              },
        child: FittedBox(
          child: Padding(
            padding: const EdgeInsets.all(4.0),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                unlocked
                    ? Text(
                        '$number',
                        style: TextStyle(fontSize: 20.0, color: Colors.white),
                      )
                    : Icon(Icons.lock, color: Colors.white54),
                Stars(count: stars, size: 10.0),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
