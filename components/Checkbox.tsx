import { View, Text, TouchableOpacity } from 'react-native';
import { SvgXml } from 'react-native-svg';

const checkmarkSvg = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3.33333 8.66667L6 11.3333L12.6667 4.66667" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

type CheckboxProps = {
    label?: string;
    checked?: boolean;
    onToggle?: () => void;
    hasLabel?: boolean;
};

export const Checkbox = ({
    label = 'Hola soy un checkbox',
    checked = false,
    onToggle,
    hasLabel = true,
}: CheckboxProps) => {
    return (
        <TouchableOpacity
            onPress={onToggle}
            className={styles.container}
            activeOpacity={0.7}
        >
            <View
                className={`${styles.checkbox} ${checked ? styles.checked : styles.unchecked}`}
            >
                {checked && (
                    <SvgXml xml={checkmarkSvg} width={16} height={16} />
                )}
            </View>
            {hasLabel && <Text className={styles.label}>{label}</Text>}
        </TouchableOpacity>
    );
};

const styles = {
    container: 'flex-row items-center gap-2',
    checkbox: 'w-5 h-5 rounded items-center justify-center',
    unchecked: 'border border-border',
    checked: 'bg-primary',
    label: 'text-primary text-[15px] font-medium leading-5',
};
