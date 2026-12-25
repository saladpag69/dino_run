import 'package:flutter/material.dart';

/// Shows [count] filled stars out of 3.
class Stars extends StatelessWidget {
  final int count;
  final double size;

  const Stars({Key key, @required this.count, this.size = 24.0})
      : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: List.generate(
        3,
        (i) => Icon(
          i < count ? Icons.star : Icons.star_border,
          color: Colors.amber,
          size: size,
        ),
      ),
    );
  }
}
