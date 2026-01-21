import { Text, TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { forwardRef } from 'react';

type ActionButtonProps = {
    title: string;
    variant?: 'primary' | 'secondary';
} & Omit<TouchableOpacityProps, 'className'>;

export const ActionButton = forwardRef<View, ActionButtonProps>(
    ({ title, variant = 'primary', ...props }, ref) => {
        return (
            <TouchableOpacity
                ref={ref}
                {...props}
                className={`${styles.button} ${variant === 'primary' ? styles.primary : styles.secondary}`}>
                <Text className={`${styles.text} ${variant === 'primary' ? styles.textPrimary : styles.textSecondary}`}>
                    {title}
                </Text>
            </TouchableOpacity>
        );
    }
);

ActionButton.displayName = 'ActionButton';

const styles = {
    button: 'rounded-lg py-4 items-center justify-center',
    primary: 'bg-primary',
    secondary: 'bg-white border-2 border-primary',
    text: 'text-base font-medium',
    textPrimary: 'text-white',
    textSecondary: 'text-primary',
};
