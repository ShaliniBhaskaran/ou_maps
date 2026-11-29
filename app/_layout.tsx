import { Stack } from 'expo-router';

// The root layout wraps every screen in a "Stack" navigator.
// The Stack draws the header bar at the top of the screen.
export default function RootLayout() {
  return (
    <Stack>
      {/* "index" refers to the file app/index.tsx (we create it in Step 3).
          title sets the text in the header; headerTitleAlign centers it like in the design. */}
      <Stack.Screen
        name="index"
        options={{ title: 'Home', headerTitleAlign: 'center' }}
      />
    </Stack>
  );
}