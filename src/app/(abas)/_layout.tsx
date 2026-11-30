import { Tabs } from "expo-router";
import { Gamepad2, Heart, Plus } from 'lucide-react-native';

export default function AbasLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Meus Jogos',
          tabBarLabel: 'Jogos',
          tabBarIcon: ({ color, size }) => (
            <Gamepad2 size={size} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="cadastrar"
        options={{
          title: 'Cadastrar jogo',
          tabBarLabel: 'Cadastrar',
          tabBarIcon: ({ color, size }) => (
            <Plus size={size} color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{
          title: 'Favoritos',
          tabBarLabel: 'Favoritos',
          tabBarIcon: ({ color, size }) => (
            <Heart size={size} color={color} />
          )
        }}
      />
    </Tabs>
  );
}
