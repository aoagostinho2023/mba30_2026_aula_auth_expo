import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { Role } from "../services/role.service";

type Props = {
  role: Role;
  update: (role: Role) => void;
  remove: (role: Role) => void;
};

export default function RoleListItem(props: Props) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>
          {props.role.id} - {props.role.name}
        </Text>
        <Text style={styles.subTitle}>{props.role.description}</Text>
      </View>

      <Ionicons
        name="create-outline"
        color="blue"
        size={22}
        onPress={() => props.update(props.role)}
      />
      <Ionicons
        name="trash"
        color="red"
        size={22}
        onPress={() => props.remove(props.role)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    borderColor: "gray",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 20,
  },
  subTitle: {
    fontSize: 16,
  },
});
