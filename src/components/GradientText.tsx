import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, View } from 'react-native';

type Props = {
    text: string;
    styleProps?: object;
    alignItems?: 'center' | 'flex-start' | 'flex-end';
};

export default function GradientText({ text, styleProps, alignItems = 'center' }: Props) {
    return (
        <View style={{ alignSelf: alignItems }}>
            <MaskedView
                maskElement={
                    <Text style={styleProps}>
                        {text}
                    </Text>
                }
            >
                <LinearGradient
                    colors={['#FDD990', '#FDBD30']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                >
                    <Text style={[styleProps, { opacity: 0 }]}>
                        {text}
                    </Text>
                </LinearGradient>
            </MaskedView>
        </View>
    );
}

