import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";

import * as roleService from "../services/role.service";
import RoleListItem from "../components/RoleListItem";

export default function RolesPage() {
  const navigation = useNavigation<NavigationProp<any>>();

  const [roles, setRoles] = React.useState<roleService.Role[]>([]);

  function fetchRoles() {
    roleService
      .getList()
      .then((list) => setRoles(list))
      .catch((error) => navigation.goBack());
  }

  React.useEffect(() => {
    fetchRoles();

    navigation.setOptions({
      headerRight: () => (
        <Ionicons
          name="add-circle-outline"
          size={32}
          onPress={() => navigation.navigate("role")}
        />
      ),
    });

    navigation.addListener("focus", fetchRoles);
  }, []);

  function goToEditRole(role: roleService.Role) {
    navigation.navigate("role", role);
  }

  async function removeRole(role: roleService.Role) {
    try {
      await roleService.remove(role.id!);
      fetchRoles();
    } catch (error) {
      navigation.goBack();
    }
  }

  return (
    <View>
      <FlatList
        data={roles}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <RoleListItem role={item} update={goToEditRole} remove={removeRole} />
        )}
      />

      <Text style={styles.footer}>Temos {roles.length} roles cadastradas.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    padding: 20,
    textAlign: "center",
  },
});
