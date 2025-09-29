import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button, Card, Title } from "react-native-paper";
import { router } from "expo-router";

const AccountTypeScreen = () => {
  const handleAdminPress = () => {
    router.push({
      pathname: "/login-form",
      params: { userType: "admin" },
    });
  };

  const handleDriverPress = () => {
    router.push({
      pathname: "/login-form",
      params: { userType: "driver" },
    });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Connexion Staff</Title>
          <Text variant="bodyMedium" style={styles.subtitle}>
            Choisissez votre type de compte
          </Text>

          <Button
            mode="contained"
            onPress={handleAdminPress}
            style={styles.button}
            icon="shield-account"
          >
            Admin / Owner
          </Button>

          <Button
            mode="outlined"
            onPress={handleDriverPress}
            style={styles.button}
            icon="truck-delivery"
          >
            Livreur / Ramasseur
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  card: {
    padding: 10,
    elevation: 4,
    borderRadius: 12,
  },
  title: {
    textAlign: "center",
    marginBottom: 8,
    fontSize: 24,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 30,

    color: "#666",
  },
  button: {
    marginVertical: 8,
  },
  buttonContent: {
    paddingVertical: 6,
  },
});

export default AccountTypeScreen;
