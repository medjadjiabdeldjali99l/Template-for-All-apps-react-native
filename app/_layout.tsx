import { Stack } from "expo-router";
import { Provider as PaperProvider } from "react-native-paper";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "../src/store";
import GlobalSnackbar from "../src/components/GlobalSnackbar";

// DEBUG : Vérifie les imports
console.log("Stack:", Stack);
console.log("PaperProvider:", PaperProvider);
console.log("ReduxProvider:", ReduxProvider);
console.log("store:", store);

export default function RootLayout() {
  return (
    <ReduxProvider store={store}>
      <PaperProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="login-form"
            options={({ route }: any) => ({
              title:
                route?.params?.userType === "admin"
                  ? "Connexion Admin"
                  : "Connexion Livreur",
              headerBackTitle: "Retour",
            })}
          />
        </Stack>
        <GlobalSnackbar />
      </PaperProvider>
    </ReduxProvider>
  );
}
