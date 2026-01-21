import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { BackIcon, LogoIcon, Step1Icon, Step2Icon, Step3Icon, Step4Icon } from './Icons';

type HeaderProps = {
    showBack?: boolean;
    title?: string;
    currentStep?: number;
};

// Step icon components
const stepIcons = [Step1Icon, Step2Icon, Step3Icon, Step4Icon];

export const Header = ({ showBack = true, title, currentStep = 1 }: HeaderProps) => {
    const router = useRouter();

    return (
        <View className={styles.container}>
            {/* Top row: Back button + Logo */}
            <View className={styles.topRow}>
                {showBack && (
                    <TouchableOpacity onPress={() => router.back()} className={styles.backButton}>
                        <BackIcon size={32} />
                    </TouchableOpacity>
                )}
                <View className={styles.logoContainer}>
                    <LogoIcon />
                </View>
            </View>

            {/* Title */}
            {title && <Text className={styles.title}>{title}</Text>}

            {/* Step Indicator with icons */}
            <View className={styles.stepContainer}>
                {stepIcons.map((IconComponent, index) => (
                    <View key={index} className={index < stepIcons.length - 1 ? styles.stepItem : styles.stepItemLast}>
                        {/* Step circle */}
                        <View
                            className={`${styles.stepCircle} ${index < currentStep ? styles.stepActive : styles.stepInactive}`}>
                            <IconComponent size={20} color="white" />
                        </View>
                        {/* Connector line (not for last item) */}
                        {index < stepIcons.length - 1 && <View className={styles.stepLine} />}
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = {
    container: 'gap-2',
    topRow: 'flex-row items-center gap-2',
    backButton: 'w-8 h-8 items-center justify-center',
    logoContainer: 'flex-row items-center',
    logo: 'w-32 h-8',
    title: 'text-[28px] font-medium text-primary leading-[34px]',
    stepContainer: 'flex-row items-center w-full',
    stepItem: 'flex-row items-center flex-1',
    stepItemLast: 'flex-row items-center',
    stepCircle: 'w-9 h-9 rounded-full items-center justify-center',
    stepActive: 'bg-accent',
    stepInactive: 'bg-gray-400',
    stepLine: 'flex-1 h-[1px] bg-border',
};
