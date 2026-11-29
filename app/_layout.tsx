import { Stack } from 'expo-router';

// The root layout wraps every screen in a "Stack" navigator.
// The Stack draws the header bar at the top of the screen.
export default function RootLayout() {
  return (
    <Stack>
      {/* "index" is the main screen (app/index.tsx).
          title sets the text in the header; headerTitleAlign centers it.*/}
      <Stack.Screen
        name="index"
        options={{ title: 'Home', headerTitleAlign: 'center' }}
      />
    </Stack>
  );
}