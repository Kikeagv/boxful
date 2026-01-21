import { Text, TouchableOpacity, Image, ImageSourcePropType } from 'react-native';

type DeliveryOptionProps = {
    icon: ImageSourcePropType;
    label: string;
    selected?: boolean;
    onPress?: () => void;
};

export const DeliveryOption = ({ icon, label, selected = false, onPress }: DeliveryOptionProps) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            className={`${styles.container} ${selected ? styles.selected : styles.unselected}`}
            style={selected ? {
                shadowColor: '#181C2B',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.24,
                shadowRadius: 8,
                elevation: 4,
            } : undefined}
        >
            <Image source={icon} className={styles.icon} resizeMode="contain" />
            <Text className={styles.label}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = {
    container: 'flex-row items-center p-4 rounded-lg border-2',
    selected: 'border-[#ff6139] bg-white',
    unselected: 'border-border bg-white',
    icon: 'w-12 h-12 mr-3',
    label: 'text-primary text-[17px] font-bold',
};
