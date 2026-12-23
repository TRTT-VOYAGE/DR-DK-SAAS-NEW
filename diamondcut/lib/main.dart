import 'package:flutter/material.dart';

import 'src/editor_home_page.dart';

void main() {
  runApp(const DiamondCutApp());
}

class DiamondCutApp extends StatelessWidget {
  const DiamondCutApp({super.key});

  static const _gold = Color(0xFFD6A542);
  static const _navy = Color(0xFF11152D);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'DiamondCut',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: _gold,
          brightness: Brightness.dark,
          surface: _navy,
        ),
        scaffoldBackgroundColor: _navy,
        appBarTheme: const AppBarTheme(
          backgroundColor: _navy,
          foregroundColor: Colors.white,
          centerTitle: false,
        ),
      ),
      home: const EditorHomePage(),
    );
  }
}
