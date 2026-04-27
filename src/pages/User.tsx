import React from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import * as userService from "../services/user.service";
import MyInput from "../components/MyInput";
import { User } from "../models";
import * as roleService from "../services/role.service";

export default function UserPage() {
  const navigation = useNavigation<any>();
  const route = useRoute();

  const user = route.params as User;

  const [name, setName] = React.useState(user ? user.name : "");
  const [username, setUsername] = React.useState(user ? user.username : "");

  const [roles, setRoles] = React.useState<string[]>(user?.roles || []);
  const [availableRoles, setAvailableRoles] = React.useState<
    roleService.Role[]
  >([]);

  let password = "";
  let passConfirm = "";

  React.useEffect(() => {
    roleService
      .getList()
      .then((list) => setAvailableRoles(list))
      .catch((error) => navigation.goBack());
  }, []);

  function toggleRole(roleName: string) {
    if (roles.includes(roleName)) {
      setRoles(roles.filter((role) => role !== roleName));
    } else {
      setRoles([...roles, roleName]);
    }
  }

  function save() {
    if (!name || name.trim() === "") {
      Alert.alert("Nome é requerido!");
      return;
    }

    if (user) {
      userService
        .update({ id: user.id, name, username, roles })
        .then((isSaved) => {
          navigation.goBack();
        })
        .catch((error) => {
          navigation.popToTop();
        });
    } else {
      if (!username || username.trim() === "") {
        Alert.alert("Login é requerido!");
        return;
      }
      if (!password || password.trim() === "") {
        Alert.alert("Senha é requerida!");
        return;
      }
      if (password !== passConfirm) {
        Alert.alert("Senha não confere!");
        return;
      }

      userService
        .create({ name, username, password, roles })
        .then((isSaved) => {
          if (isSaved) {
            navigation.goBack();
          } else {
            Alert.alert("Usuário já cadastrado!");
          }
        })
        .catch((error) => {
          navigation.popToTop();
        });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <MyInput label="Name" value={name} onChangeText={setName} />
      <MyInput
        label="Login"
        value={username}
        onChangeText={setUsername}
        readOnly={!!user}
      />

      <View style={styles.rolesContainer}>
        <Text style={styles.rolesTitle}>Roles</Text>

        {availableRoles.map((role) => (
          <TouchableOpacity
            key={role.id}
            style={[
              styles.roleItem,
              roles.includes(role.name) && styles.roleItemSelected,
            ]}
            onPress={() => toggleRole(role.name)}
          >
            <Text style={styles.roleText}>
              {roles.includes(role.name) ? "✓ " : ""}
              {role.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {!user && (
        <>
          <MyInput
            label="Senha"
            onChangeText={(value) => (password = value)}
            secureTextEntry
          />
          <MyInput
            label="Confirmar Senha"
            onChangeText={(value) => (passConfirm = value)}
            secureTextEntry
          />
        </>
      )}

      <View style={styles.viewButton}>
        <Button title="Salvar" onPress={save} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    alignItems: "center",
  },
  viewButton: {
    width: "60%",
    marginTop: 20,
  },
  rolesContainer: {
    width: "90%",
    marginBottom: 20,
  },
  rolesTitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  roleItem: {
    padding: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    marginBottom: 8,
  },
  roleItemSelected: {
    backgroundColor: "#e6f0ff",
  },
  roleText: {
    fontSize: 16,
  },
});
