import { Stack } from 'expo-router'
import '@/index.css'

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        animation: "slide_from_right",
        headerShown: false
      }}
    />
  )
}
