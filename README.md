# Boxful - Delivery Management App

I built **Boxful** to demonstrate that the gap between Figma and production code doesn't have to exist.
I believe that **Design Systems** are the shared language between designers and developers. By implementing my own designs in React Native, I ensure:
- **Interaction Fidelity**: Animations and micro-interactions feel exactly as imagined.
- **Component Reusability**: Building a UI kit (Buttons, Inputs, Cards) that mirrors Figma symbols.
- **Visual Consistency**: Strict adherence to spacing, typography, and color tokens.

## Key Features

This app handles complex delivery logistics flows with a polished UI:

- **Custom Design System**:
  - Implemented a scalable component library (`Field`, `ActionButton`, `Checkbox`).
  - Consistent typography and spacing grid using TailWind primitives.
- **Advanced UI Patterns**:
  - **Custom Bottom Sheets**: Smooth, native-feeling sheets for selecting addresses and clients.
  - **Integrated Header Stepper**: A custom-built progress indicator integrated directly into the navigation header.
  - **Selector Components**: Visual, icon-based selection for delivery types (Home, Agency, Locker).
- **Responsive Layouts**:
  - Built with **NativeWind** to handle different screen sizes gracefully.
  - SafeArea context awareness for modern devices.


## 🛠️ Tech Stack

- **Framework**: React Native with [Expo](https://expo.dev) (SDK 50+)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (TailwindCSS for React Native)
- **Language**: TypeScript
- **Icons**: Expo Vector Icons

## Getting Started

To run this project locally and see the design in action:

1. **Clone the repository**
   ```bash
   git clone https://github.com/kikeagv/boxful.git
   cd boxful
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the app**
   ```bash
   npx expo start
   ```

4. **View**
   - Press `i` to open in iOS Simulator
   - Press `a` to open in Android Emulator
   - Or scan the QR code with the Expo Go app on your phone.

## 📂 Project Structure

```
boxful/
├── app/                  # Expo Router pages
│   └── index.tsx         # Main shipment creation flow
├── components/           # Reusable UI Design System
│   ├── ActionButton.tsx  # Primary call-to-action buttons
│   ├── BottomSheet.tsx   # Custom modal implementation
│   ├── Checkbox.tsx      # Custom selection controls
│   ├── Field.tsx         # Smart input fields with variants
│   ├── Header.tsx        # Navigation header with stepper
│   └── ...
└── assets/               # Images and fonts
```
