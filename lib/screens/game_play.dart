import 'package:dino_run/game/game.dart';
import 'package:dino_run/game/level.dart';
import 'package:flutter/material.dart';

/// This class is responsible for creating an instance of [DinoGame]
/// for the given level and returning its widget.
class GamePlay extends StatelessWidget {
  final DinoGame _dinoGame;

  GamePlay({Key key, int levelNumber = 1})
      : _dinoGame = DinoGame(LevelConfig.of(levelNumber)),
        super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _dinoGame.widget,
    );
  }
}
