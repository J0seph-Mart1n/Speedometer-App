import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import Foundation from '@expo/vector-icons/Foundation';

const StackLayout = () => {
    return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'blue',
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="lists"
        options={{
          title: 'Stats',
          tabBarIcon: ({ color }) => <Foundation name="clipboard-notes" size={28} color={color} />,
        }}
      />
    </Tabs>
    )
}

export default StackLayout;