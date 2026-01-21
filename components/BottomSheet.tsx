import { useEffect, useRef } from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    Animated,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Dimensions,
    TextInput,
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Close icon (X button)
const CloseIcon = () => (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
        <Path
            d="M18 6L6 18M6 6L18 18"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

// Search icon
const SearchIcon = () => (
    <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
        <Circle cx="10" cy="10" r="7" stroke="#979eae" strokeWidth="2" />
        <Path d="M15 15L20 20" stroke="#979eae" strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

type BottomSheetProps = {
    visible: boolean;
    title: string;
    showSearch?: boolean;
    searchPlaceholder?: string;
    searchValue?: string;
    onSearchChange?: (text: string) => void;
    onClose: () => void;
    children: React.ReactNode;
};

export const BottomSheet = ({
    visible,
    title,
    showSearch = false,
    searchPlaceholder = 'Buscar',
    searchValue = '',
    onSearchChange,
    onClose,
    children,
}: BottomSheetProps) => {
    const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            // Slide up and fade in
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            // Slide down and fade out
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: SCREEN_HEIGHT,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible, slideAnim, fadeAnim]);

    if (!visible) return null;

    return (
        <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
            {/* Backdrop */}
            <Animated.View
                className="absolute inset-0 bg-black/40"
                style={{ opacity: fadeAnim }}
            >
                <TouchableOpacity className="flex-1" activeOpacity={1} onPress={onClose} />
            </Animated.View>

            {/* Bottom Sheet Container */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1 justify-end"
                pointerEvents="box-none"
            >
                <Animated.View
                    className="bg-white rounded-t-3xl max-h-[85%]"
                    style={{ transform: [{ translateY: slideAnim }] }}
                >
                    {/* Nav Bar with Pill Indicator and Close Button */}
                    <View className="flex-row items-start justify-between px-2 pt-3 pb-2">
                        {/* Left spacer for centering */}
                        <View className="w-8 h-6" />

                        {/* Center Pill Indicator */}
                        <View className="w-[95px] h-1 rounded-full bg-[#737988]" />

                        {/* Close Button */}
                        <TouchableOpacity
                            onPress={onClose}
                            className="w-8 h-8 rounded-full bg-[#737988] items-center justify-center"
                        >
                            <CloseIcon />
                        </TouchableOpacity>
                    </View>

                    {/* Title */}
                    <View className="px-4 pb-4">
                        <Text className="text-[22px] font-medium text-primary text-center">
                            {title}
                        </Text>
                    </View>

                    {/* Search Field */}
                    {showSearch && (
                        <View className="px-4 pb-4">
                            <View className="flex-row items-center gap-2 px-3 py-3 rounded-lg border border-border bg-white">
                                <SearchIcon />
                                <TextInput
                                    className="flex-1 text-[17px] font-medium text-primary"
                                    placeholder={searchPlaceholder}
                                    placeholderTextColor="#979eae"
                                    value={searchValue}
                                    onChangeText={onSearchChange}
                                />
                            </View>
                        </View>
                    )}

                    {/* Scrollable Content */}
                    <ScrollView
                        className="px-4 pb-8"
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        {children}
                    </ScrollView>
                </Animated.View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

export default BottomSheet;
