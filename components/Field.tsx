import { View, Text, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

export type FieldState = 'default' | 'lleno' | 'seleccionado' | 'seleccionado-con-texto';
export type FieldType = 'texto' | 'lista';

type FieldProps = {
    label?: string;
    helperText?: string;
    errorText?: string;
    placeholder?: string;
    value?: string;
    estado?: FieldState;
    tipo?: FieldType;
    error?: boolean;
    showSearchIcon?: boolean;
    onChangeText?: (text: string) => void;
    onPress?: () => void;
    onFocus?: () => void;
    onBlur?: () => void;
} & Omit<TextInputProps, 'className' | 'onFocus' | 'onBlur' | 'onChangeText' | 'value' | 'placeholder'>;

// Search icon component
const SearchIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
        <Circle cx="10" cy="10" r="7" stroke="#979eae" strokeWidth="2" />
        <Path d="M15 15L20 20" stroke="#979eae" strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

// Chevron down icon for dropdown
const ChevronDownIcon = () => (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M6 9L12 15L18 9" stroke="#979eae" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const Field = ({
    label,
    helperText,
    errorText,
    placeholder,
    value,
    estado = 'default',
    tipo = 'texto',
    error = false,
    showSearchIcon = false,
    onChangeText,
    onPress,
    onFocus,
    onBlur,
    ...textInputProps
}: FieldProps) => {
    // Determine border color based on state and error
    const getBorderStyle = () => {
        if (error) return 'border-error';
        if (estado === 'seleccionado' || estado === 'seleccionado-con-texto') {
            return 'border-primary';
        }
        return 'border-border';
    };

    // Determine text color based on state
    const getTextStyle = () => {
        if (estado === 'default' || estado === 'seleccionado') {
            return 'text-text-tertiary';
        }
        return 'text-primary';
    };

    // Determine if we show placeholder or value
    const displayText = estado === 'lleno' || estado === 'seleccionado-con-texto' ? value : placeholder;
    const hasValue = estado === 'lleno' || estado === 'seleccionado-con-texto';

    const containerStyle = `
    flex-row items-center gap-1 px-3 py-4 rounded-lg border bg-white
    ${getBorderStyle()}
  `;

    const renderInput = () => {
        if (tipo === 'lista') {
            return (
                <TouchableOpacity onPress={onPress} className={containerStyle}>
                    {showSearchIcon && (
                        <View className="mr-1">
                            <SearchIcon />
                        </View>
                    )}
                    <View className="flex-1">
                        {label && hasValue && (
                            <Text className="text-[13px] font-medium text-text-tertiary mb-0.5">{label}</Text>
                        )}
                        <Text className={`text-[17px] font-medium ${getTextStyle()}`}>
                            {displayText}
                        </Text>
                    </View>
                    <ChevronDownIcon />
                </TouchableOpacity>
            );
        }

        // Tipo texto (TextInput)
        return (
            <View className={containerStyle}>
                {showSearchIcon && (
                    <View className="mr-1">
                        <SearchIcon />
                    </View>
                )}
                <View className="flex-1">
                    {label && hasValue && (
                        <Text className="text-[13px] font-medium text-text-tertiary mb-0.5">{label}</Text>
                    )}
                    <TextInput
                        className={`text-[17px] font-medium ${hasValue ? 'text-primary' : 'text-text-tertiary'}`}
                        placeholder={placeholder}
                        placeholderTextColor="#979eae"
                        value={value}
                        onChangeText={onChangeText}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        {...textInputProps}
                    />
                </View>
            </View>
        );
    };

    return (
        <View className="w-full">
            {renderInput()}

            {/* Helper or Error text */}
            {(helperText || (error && errorText)) && (
                <View className="px-1 mt-0.5">
                    {error && errorText ? (
                        <Text className="text-[13px] font-medium text-error">{errorText}</Text>
                    ) : (
                        helperText && <Text className="text-[13px] font-medium text-text-secondary">{helperText}</Text>
                    )}
                </View>
            )}
        </View>
    );
};

export default Field;
