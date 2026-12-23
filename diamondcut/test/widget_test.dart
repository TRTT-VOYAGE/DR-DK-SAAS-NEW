import 'package:diamondcut/main.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('shows DiamondCut shell and honest feature status', (tester) async {
    await tester.pumpWidget(const DiamondCutApp());

    expect(find.text('DiamondCut'), findsOneWidget);
    expect(find.text('Select a video'), findsOneWidget);
    expect(find.text('Trim video'), findsOneWidget);
    expect(find.text('Add text'), findsOneWidget);
    expect(find.text('Add music'), findsOneWidget);
    expect(find.text('Export MP4'), findsOneWidget);
    expect(
      find.text('Early app shell — video editing is not connected yet.'),
      findsOneWidget,
    );
  });

  testWidgets('video import preview explains that it is not connected',
      (tester) async {
    await tester.pumpWidget(const DiamondCutApp());

    await tester.tap(find.text('Select a video'));
    await tester.pump();

    expect(
      find.text('Video import is not connected in this preview build yet.'),
      findsOneWidget,
    );
  });
}
