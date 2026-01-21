import { View, Text, TouchableOpacity } from 'react-native';

type AddressItemProps = {
    title: string;
    address: string;
    onPress: () => void;
};

export const AddressItem = ({ title, address, onPress }: AddressItemProps) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="border border-border rounded-xl p-4 mb-3 bg-white"
            activeOpacity={0.7}
        >
            <View className="gap-1">
                <Text className="text-[17px] font-medium text-primary leading-[22px]">{title}</Text>
                <Text className="text-[15px] font-medium text-text-tertiary leading-5">
                    {address}
                </Text>
            </View>
        </TouchableOpacity>
    );
};


export default AddressItem;
