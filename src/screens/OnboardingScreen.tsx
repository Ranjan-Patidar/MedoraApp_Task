import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { Colors } from '../constants/Colors';
import { Strings } from '../constants/Strings';
import { CustomButton } from '../components/CustomButton';
import { MedoraLogo } from '../components/MedoraLogo';
import { Color } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width, height } = Dimensions.get('window');

export const OnboardingScreen: React.FC<Props> = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <MedoraLogo size="medium" />
        </Animated.View>

        <Animated.View
          style={[
            styles.imageWrapper,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Image
            source={require('../assets/images/gridImage.jpg')}
            style={styles.gridImage}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.textBlock,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.title}>{Strings.onboardingTitle}</Text>

          <Text style={styles.description}>
            {Strings.onboardingDescription}
          </Text>
        </Animated.View>

        <Animated.View style={[styles.buttonBlock, { opacity: fadeAnim }]}>
          <CustomButton
            title={`${Strings.signUp}`}
            onPress={() => navigation.navigate('Login')}
            variant="gradient"
            showForwardIcon={true}
            style={styles.fullWidth}
          />

          <CustomButton
            title={Strings.login}
            onPress={() => navigation.navigate('Login')}
            variant="text"
            style={[styles.fullWidth, styles.loginButton]}
          />
        </Animated.View>

        <Text style={styles.terms}>{Strings.termsText}</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    alignItems: 'center',
  },
  imageWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  gridImage: {
    width: width - 98,
    height: width * 0.95,
    borderRadius: 24,
    resizeMode: 'cover',
  },
  textBlock: {
    paddingHorizontal: 24,
    paddingTop: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: height < 700 ? 24 : 30,
    fontWeight: '800',
    color: Colors.textDark,
    textAlign: 'center',
    lineHeight: height < 700 ? 32 : 40,
    letterSpacing: 0.2,
  },
  description: {
    fontSize: 14,
    color: Colors.textGray,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    paddingHorizontal: 8,
  },
  buttonBlock: {
    paddingHorizontal: 24,
    paddingTop: 30,
    gap: 12,
  },
  fullWidth: {
    width: '100%',
  },
  loginButton: {
    borderRadius: 18,
    borderWidth: 0.08,
    borderColor: '#363636',
    backgroundColor: Colors.white,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.01,
    shadowRadius: 10,
  },
  terms: {
    fontSize: 14,
    color: Colors.textLight,
    textAlign: 'center',
    marginTop: 30,
    paddingHorizontal: 32,
    lineHeight: 16,
  },
});
