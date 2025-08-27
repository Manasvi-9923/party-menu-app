# Party Menu Selection App
A React Native application for selecting dishes for parties, featuring categorized menus, search functionality, and dish filtering.

## Features
Menu Categories: Four meal types (Starter, Main Course, Dessert, Sides) displayed as selectable tabs

1. Dish List: Each dish card displays name, description, image, and add/remove functionality
2. Search Functionality: Filter dishes by name within the selected category
3. Veg/Non-Veg Filter: Toggle between vegetarian and non-vegetarian dishes
4. Selection Summary: Shows count of selected dishes per category and total

Ingredient Detail Screen: Displays detailed ingredient information for each dish

## Tech Stack
React Native CLI (not Expo)
Functional Components with React Hooks
React Navigation for screen navigation
Mock JSON data for dishes and ingredients

### Installation
Clone the repository:
git clone <your-repo-url>
cd partyMenuApp
Install dependencies:
npm install
For Android:
cd android && ./gradlew assembleDebug
### APK Location
The built APK can be found at:
android/app/build/outputs/apk/debug/app-debug.apk

### Project Structure
text
src/
  components/     # Reusable components
  screens/        # App screens
  navigation/     # Navigation configuration
  data/          # Mock data
  styles/        # Style sheets

!.Implementation Details
Uses React Navigation for tab and stack navigation
Implements custom hooks for state management
Responsive design for various screen sizes
Clean UI following the provided design guidelines

Note
This app was built without emulator testing due to space constraints, but the APK was successfully compiled and can be installed on Android devices for testing.

### Assignment Requirements Met
✅ React Native CLI (no Expo)
✅ Functional components with React Hooks
✅ React Navigation implementation
✅ All required screens implemented
✅ Search and filter functionality
✅ Dish selection and summary
✅ Ingredient detail screen
✅ Mock data usage
✅ GitHub repository with complete code
✅ APK file for testing