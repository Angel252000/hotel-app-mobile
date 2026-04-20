import React from 'react';
import {
    TextInput,
    StyleSheet,
    TextInputProps,
    View,
    StyleProp,
    ViewStyle,
} from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';

interface AppInputProps extends TextInputProps {
    containerStyle?: StyleProp<ViewStyle>;
}

export default function AppInput({ containerStyle, style, ...props }: AppInputProps) {
    return (
        <View style={[styles.container, containerStyle]}>
            <TextInput
                placeholderTextColor={colors.textLight}
                style={[styles.input, style]}
                {...props}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.md,
        fontSize: typography.body,
        color: colors.text,
        backgroundColor: colors.surface,
    },
});