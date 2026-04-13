import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import Octicons from '@expo/vector-icons/Octicons';
import { Tabs } from 'expo-router';
import React from 'react';
import CustomTab from './custom-tab';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#202020F2',
          height: 98,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopWidth: 1,
          borderTopColor: '#FFFFFF1A',
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <CustomTab
              focused={focused}
              label="HOME"
              icon={(color) => (
                <Feather name="home" size={28} color={color} />
              )}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="investors"
        options={{
          tabBarIcon: ({ focused }) => (
            <CustomTab
              focused={focused}
              label="INVESTORS"
              icon={(color) => (
                <Octicons name="people" size={28} color={color} />
              )}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="earnings"
        options={{
          tabBarIcon: ({ focused }) => (
            <CustomTab
              focused={focused}
              label="EARNINGS"
              icon={(color) => (
                <Ionicons name="wallet-outline" size={28} color={color} />
              )}
            />
          ),
        }}

      />
      <Tabs.Screen
        name="profiles"
        options={{
          tabBarIcon: ({ focused }) => (
            <CustomTab
              focused={focused}
              label="PROFILE"
              icon={(color) => (
                <Ionicons name="person-outline" size={28} color={color} />
              )}
            />
          ),
        }}
      />
    </Tabs>
  );
}


