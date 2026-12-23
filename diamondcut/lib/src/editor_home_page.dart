import 'package:flutter/material.dart';

class EditorHomePage extends StatelessWidget {
  const EditorHomePage({super.key});

  static const _gold = Color(0xFFD6A542);
  static const _muted = Color(0xFFB7BCD0);

  void _showNotReady(BuildContext context, String feature) {
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          content: Text('$feature is not connected in this preview build yet.'),
          behavior: SnackBarBehavior.floating,
        ),
      );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Row(
          children: [
            Icon(Icons.diamond_outlined, color: _gold),
            SizedBox(width: 10),
            Text('DiamondCut', style: TextStyle(fontWeight: FontWeight.w700)),
          ],
        ),
        actions: [
          IconButton(
            tooltip: 'About this preview',
            onPressed: () => _showNotReady(context, 'Release information'),
            icon: const Icon(Icons.info_outline),
          ),
        ],
      ),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 28),
          children: [
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: _gold.withValues(alpha: 0.12),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: _gold.withValues(alpha: 0.45)),
              ),
              child: const Row(
                children: [
                  Icon(Icons.construction_outlined, color: _gold),
                  SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      'Early app shell — video editing is not connected yet.',
                      style: TextStyle(color: Colors.white, height: 1.35),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 28),
            Text(
              'Make something worth sharing.',
              style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                    fontWeight: FontWeight.w800,
                    height: 1.15,
                  ),
            ),
            const SizedBox(height: 8),
            const Text(
              'A simple editor for everyday creators.',
              style: TextStyle(color: _muted, fontSize: 15),
            ),
            const SizedBox(height: 22),
            InkWell(
              borderRadius: BorderRadius.circular(22),
              onTap: () => _showNotReady(context, 'Video import'),
              child: Container(
                constraints: const BoxConstraints(minHeight: 190),
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: const Color(0xFF1B2140),
                  borderRadius: BorderRadius.circular(22),
                  border: Border.all(color: Colors.white12),
                ),
                child: const Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(Icons.add_circle_outline, size: 46, color: _gold),
                    SizedBox(height: 14),
                    Text(
                      'Select a video',
                      style: TextStyle(fontSize: 20, fontWeight: FontWeight.w700),
                    ),
                    SizedBox(height: 6),
                    Text(
                      'Import and preview will arrive in the next build.',
                      textAlign: TextAlign.center,
                      style: TextStyle(color: _muted),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 28),
            Text(
              'The first five tools',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.w700,
                  ),
            ),
            const SizedBox(height: 14),
            const _FeatureRow(
              icon: Icons.content_cut,
              title: 'Trim video',
              detail: 'Choose the part you want to keep.',
            ),
            const _FeatureRow(
              icon: Icons.title,
              title: 'Add text',
              detail: 'Place a simple title over your video.',
            ),
            const _FeatureRow(
              icon: Icons.music_note,
              title: 'Add music',
              detail: 'Use audio you have permission to use.',
            ),
            const _FeatureRow(
              icon: Icons.ios_share,
              title: 'Export MP4',
              detail: 'Save a shareable video to your device.',
            ),
            const SizedBox(height: 18),
            OutlinedButton.icon(
              onPressed: () => _showNotReady(context, 'Export'),
              icon: const Icon(Icons.movie_creation_outlined),
              label: const Text('Export will be enabled after editing is connected'),
            ),
            const SizedBox(height: 18),
            const Text(
              'Local-first direction · No account · No media upload in the MVP',
              textAlign: TextAlign.center,
              style: TextStyle(color: _muted, fontSize: 12),
            ),
          ],
        ),
      ),
    );
  }
}

class _FeatureRow extends StatelessWidget {
  const _FeatureRow({
    required this.icon,
    required this.title,
    required this.detail,
  });

  final IconData icon;
  final String title;
  final String detail;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 42,
            height: 42,
            decoration: BoxDecoration(
              color: const Color(0xFFD6A542).withValues(alpha: 0.12),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: const Color(0xFFD6A542)),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
                const SizedBox(height: 3),
                Text(
                  detail,
                  style: const TextStyle(color: Color(0xFFB7BCD0), fontSize: 13),
                ),
              ],
            ),
          ),
          const Padding(
            padding: EdgeInsets.only(top: 3),
            child: Text(
              'PLANNED',
              style: TextStyle(
                color: Color(0xFFD6A542),
                fontSize: 10,
                fontWeight: FontWeight.w700,
                letterSpacing: 0.7,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
