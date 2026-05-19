import React, {useEffect, useRef} from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';
import {Colors} from '../constants/Colors';
import {SvgImage} from '../components/SvgImage';
import {SvgAssets} from '../assets/images';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const {width} = Dimensions.get('window');
const DOTS = [0, 1, 2, 3];

export const SplashScreen: React.FC<Props> = ({navigation}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => navigation.replace('Onboarding'), 2800);
    return () => clearTimeout(timer);
  }, [fadeAnim, slideAnim, scaleAnim, navigation]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={Colors.splashBackground}
      />

      <LinearGradient
        colors={[
          Colors.splashBackground,
          '#D6EAF8',
          Colors.backgroundLight,
        ]}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.container}
      >
        <View style={styles.circleLarge} />
        <View style={styles.circleSmall} />

        <View style={styles.content}>
          <Animated.View
            style={[
              styles.logoContainer,
              {
                opacity: fadeAnim,
                transform: [
                  {translateY: slideAnim},
                  {scale: scaleAnim},
                ],
              },
            ]}
          >
            <SvgImage
              source={SvgAssets.logo}
              width={width * 0.6}
              height={width * 0.35}
            />
          </Animated.View>

          <Animated.View
            style={[
              styles.dotsRow,
              {opacity: fadeAnim},
            ]}
          >
            {DOTS.map(i => (
              <View
                key={i}
                style={[
                  styles.dot,
                  i === 1 ? styles.dotActive : styles.dotInactive,
                ]}
              />
            ))}
          </Animated.View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.splashBackground,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  circleLarge: {
    position: 'absolute',
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: width * 0.45,
    backgroundColor: 'rgba(33, 150, 243, 0.06)',
    top: -width * 0.2,
    right: -width * 0.2,
  },
  circleSmall: {
    position: 'absolute',
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    backgroundColor: 'rgba(0, 172, 193, 0.07)',
    bottom: -width * 0.1,
    left: -width * 0.1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 18,
  },
  dotsRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  dot: {
    marginHorizontal: 5,
    borderRadius: 5,
  },
  dotActive: {
    width: 24,
    height: 8,
    backgroundColor: Colors.dotActive,
    borderRadius: 4,
  },
  dotInactive: {
    width: 8,
    height: 8,
    backgroundColor: Colors.dotInactive,
  },
});