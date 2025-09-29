import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import {
  Text,
  Button,
  Card,
  Title,
  ActivityIndicator,
  TextInput,
  HelperText,
} from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { useLocalSearchParams, router } from "expo-router";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../src/store/slices/authSlice";
import { authAPI } from "../src/services/authAPI";
import { RootState } from "../src/store";
import { showNotification } from "../src/store/slices/notificationSlice";

const LoginFormScreen = () => {
  const dispatch = useDispatch();
  const params = useLocalSearchParams();
  const userType = params.userType as "admin" | "driver";

  const isLoading = useSelector((state: RootState) => state.auth.isLoading);
  const error = useSelector((state: RootState) => state.auth.error);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validateForm = () => {
    let isValid = true;

    if (!email) {
      setEmailError("L'email est requis");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Format d'email invalide");
      isValid = false;
    } else {
      setEmailError("");
    }

    if (!password) {
      setPasswordError("Le mot de passe est requis");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Le mot de passe doit contenir au moins 6 caractères");
      isValid = false;
    } else {
      setPasswordError("");
    }

    return isValid;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      dispatch(loginStart());

      let response;

      if (userType === "admin") {
        response = await authAPI.loginAdmin(email, password);
      } else {
        response = await authAPI.loginDriver(email, password);
      }

      dispatch(
        loginSuccess({
          user: response.user,
          token: response.token,
          userType: userType,
        })
      );
      dispatch(
        showNotification({
          message: "Connexion réussie !",
          type: "success",
          duration: 3000,
        })
      );

      // Redirection vers le dashboard (à créer plus tard)
      console.log("Connexion réussie !");
    } catch (err: any) {
      dispatch(
        loginFailure(err.response?.data?.message || "Erreur de connexion")
      );

      dispatch(
        showNotification({
          message: err.response?.data?.message || "Erreur de connexion",
          type: "error",
          duration: 5000,
        })
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>
            {userType === "admin"
              ? "Connexion Admin/Owner"
              : "Connexion Livreur"}
          </Title>
          <Text variant="bodyMedium" style={styles.subtitle}>
            {userType === "admin"
              ? "Connectez-vous à votre espace gestion"
              : "Accédez à votre interface de livraison"}
          </Text>

          {error && (
            <Text style={styles.error} variant="bodyMedium">
              {error}
            </Text>
          )}

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            error={!!emailError}
            disabled={isLoading}
          />
          <HelperText type="error" visible={!!emailError}>
            {emailError}
          </HelperText>

          <TextInput
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            style={styles.input}
            secureTextEntry
            autoCapitalize="none"
            error={!!passwordError}
            disabled={isLoading}
          />
          <HelperText type="error" visible={!!passwordError}>
            {passwordError}
          </HelperText>

          <Button
            mode="contained"
            onPress={handleLogin}
            style={styles.loginButton}
            disabled={isLoading}
            icon="login"
          >
            {isLoading ? <ActivityIndicator color="#FFF" /> : "Se connecter"}
          </Button>

          <Button
            mode="text"
            onPress={() => router.back()}
            style={styles.backButton}
            disabled={isLoading}
          >
            Retour
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  card: {
    padding: 10,
    elevation: 4,
  },
  title: {
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 30,
    color: "#666",
  },
  input: {
    marginBottom: 5,
  },
  loginButton: {
    marginVertical: 15,
    paddingVertical: 8,
  },
  backButton: {
    marginTop: 10,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 15,
    backgroundColor: "#ffe6e6",
    padding: 10,
    borderRadius: 5,
  },
});

export default LoginFormScreen;
