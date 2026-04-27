import React from "react";
import { Alert, Button, StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import * as roleService from "../services/role.service";
import MyInput from "../components/MyInput";

export default function RolePage() {
  const navigation = useNavigation<any>();
  const route = useRoute();

  const role = route.params as roleService.Role;

  const [name, setName] = React.useState(role ? role.name : "");
  const [description, setDescription] = React.useState(
    role ? role.description : "",
  );

  function save() {
    if (!name || name.trim() === "") {
      Alert.alert("Nome é requerido!");
      return;
    }

    if (role) {
      roleService
        .update({ id: role.id, name, description })
        .then((isSaved) => {
          navigation.goBack();
        })
        .catch((error) => {
          navigation.popToTop();
        });
    } else {
      roleService
        .create({ name, description })
        .then((isSaved) => {
          if (isSaved) {
            navigation.goBack();
          } else {
            Alert.alert("Role já cadastrada!");
          }
        })
        .catch((error) => {
          navigation.popToTop();
        });
    }
  }

  return (
    <View style={styles.container}>
      <MyInput label="Nome" value={name} onChangeText={setName} />
      <MyInput
        label="Descrição"
        value={description}
        onChangeText={setDescription}
      />

      <View style={styles.viewButton}>
        <Button title="Salvar" onPress={save} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    alignItems: "center",
  },
  viewButton: {
    width: "60%",
    marginTop: 20,
  },
});
