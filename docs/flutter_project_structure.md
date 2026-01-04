# CardPerks Flutter Mobile App Architecture

The following structure follows **Clean Architecture** principles to ensure scalability and testability.

## Directory Tree
```text
lib/
├── core/
│   ├── constants/         # API endpoints, design tokens
│   ├── theme/             # App colors, typography
│   ├── util/              # Helpers (Location, Currency)
│   └── widgets/           # Global UI components (Buttons, Inputs)
├── data/
│   ├── models/            # JSON Serialization (OfferModel, BankModel)
│   ├── repositories/      # Implementation of Domain Repos
│   └── datasources/       # Remote (API) & Local (Hive/SQLite)
├── domain/
│   ├── entities/          # Pure Dart objects (Offer, Card)
│   ├── repositories/      # Abstract definitions
│   └── usecases/          # Business logic (GetOffersForWallet)
└── presentation/
    ├── bloc/              # State management (using Flutter_Bloc)
    ├── pages/             # Full screen views
    │   ├── home/
    │   ├── wallet/
    │   └── offer_details/
    └── widgets/           # Page-specific small components
```

## Sample `main.dart`
```dart
import 'package:flutter/material.dart';
import 'package:cardperks/presentation/pages/onboarding/bank_selection_page.dart';

void main() {
  runApp(const CardPerksApp());
}

class CardPerksApp extends StatelessWidget {
  const CardPerksApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CardPerks',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
        useMaterial3: true,
        fontFamily: 'Inter',
      ),
      // Entry point: User selects their banks first
      home: const BankSelectionPage(),
    );
  }
}
```
