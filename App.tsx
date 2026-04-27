import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginPage from "./src/pages/Login";
import HomePage from "./src/pages/Home";
import UserPage from "./src/pages/User";
import RolesPage from "./src/pages/Roles";
import RolePage from "./src/pages/Role";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
        <Stack.Screen
          name="login"
          component={LoginPage}
          options={{ title: "Página de Acesso" }}
        />
        <Stack.Screen
          name="home"
          component={HomePage}
          options={{ title: "Lista de Usuários" }}
        />
        <Stack.Screen
          name="user"
          component={UserPage}
          options={{ title: "Cadastro de Usuário" }}
        />
        <Stack.Screen
          name="roles"
          component={RolesPage}
          options={{ title: "Lista de Roles" }}
        />
        <Stack.Screen
          name="role"
          component={RolePage}
          options={{ title: "Cadastro de Role" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
