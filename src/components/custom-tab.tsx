import React from 'react';
import { Text, View } from 'react-native';

type CustomTabProps = {
    focused: boolean;
    label: string;
    icon: (color: string) => React.ReactNode;
};

const CustomTab: React.FC<CustomTabProps> = ({ focused, icon, label }) => {
    const color = focused ? '#FEBE2F' : '#717182';

    return (
        <View
            style={{
                backgroundColor: focused ? '#FEBE2F1A' : 'transparent',
                borderRadius: 11.91,
                alignItems: 'center',
                justifyContent: 'center',
                width: 73,
                height: 68,
                top: 15
            }}
        >
            <View style={{ marginBottom: 4 }}>
                {icon(color)}
            </View>
            <Text
                style={{
                    fontSize: 11.91,
                    color,
                    fontWeight: '500',
                }}
            >
                {label}
            </Text>
        </View>
    );
};

export default CustomTab;