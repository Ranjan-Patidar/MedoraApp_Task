import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Platform,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {RootStackParamList} from '../navigation/types';
import {Colors} from '../constants/Colors';
import {Strings} from '../constants/Strings';
import {CustomButton} from '../components/CustomButton';
import BgImg from '../assets/svg/bgImg.svg';
import {SvgImage} from '../components/SvgImage';
import {SvgAssets} from '../assets/images';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const {width, height} = Dimensions.get('window');

export const LoginScreen: React.FC<Props> = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={Colors.white}
      />

      <View style={styles.bgContainer} pointerEvents="none">
        <BgImg
          width={width}
          height={height * 0.82}
          preserveAspectRatio="xMidYMax slice"
        />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Ionicons
            name="arrow-back"
            size={22}
            color={Colors.textDark}
          />
        </TouchableOpacity>

        <View style={styles.headingBlock}>
          <View style={styles.headingRow}>
            <SvgImage
              source={SvgAssets.logoImg}
              width={54}
              height={54}
            />

            <View style={styles.headingTextContainer}>
              <Text style={styles.welcomeText}>
                {Strings.welcomeBack}
              </Text>

              <Text style={styles.subText}>
                {Strings.signInToContinue}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>
            {Strings.emailOrPhone}
          </Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={20}
              color={Colors.textGray}
              style={styles.leftIcon}
            />

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder={Strings.emailPlaceholder}
              placeholderTextColor={Colors.textPlaceholder}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />
          </View>

          <Text style={[styles.label, styles.passwordLabel]}>
            {Strings.password}
          </Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={Colors.textGray}
              style={styles.leftIcon}
            />

            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder={Strings.passwordPlaceholder}
              placeholderTextColor={Colors.textPlaceholder}
              secureTextEntry={secureText}
              autoCapitalize="none"
              style={styles.input}
            />

            <TouchableOpacity
              onPress={() => setSecureText(!secureText)}>
              <Ionicons
                name={
                  secureText
                    ? 'eye-off-outline'
                    : 'eye-outline'
                }
                size={20}
                color={Colors.textGray}
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotRow}>
            <Text style={styles.forgotText}>
              {Strings.forgotPassword}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.loginBtnWrapper}>
          <CustomButton
            title={Strings.loginButton}
            onPress={handleLogin}
            loading={loading}
            variant="gradient"
            style={styles.loginBtn}
          />
        </View>

        <View style={styles.signUpRow}>
          <Text style={styles.noAccountText}>
            {Strings.noAccount}
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signUpLinkText}>
              {Strings.signUpLink}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
  },
  bgContainer: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: height,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  backBtn: {
    marginTop: 12,
    marginLeft: 24,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  headingBlock: {
    marginTop: 30,
    paddingHorizontal: 24,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headingTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textDark,
  },
  subText: {
    marginTop: 4,
    fontSize: 14,
    color: Colors.textGray,
  },
  form: {
    paddingHorizontal: 24,
    marginTop: 52,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textDark,
    marginBottom: 8,
  },
  passwordLabel: {
    marginTop: 18,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    borderWidth: 1.5,
    borderRadius: 14,
    borderColor: Colors.inputBorder,
    backgroundColor: Colors.inputBackground,
    paddingHorizontal: 14,
  },
  leftIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: Colors.textDark,
    paddingVertical: Platform.OS === 'ios' ? 14 : 8,
  },
  forgotRow: {
    alignSelf: 'flex-end',
    marginTop: 16,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.forgotPassword,
  },
  loginBtnWrapper: {
    paddingHorizontal: 24,
    marginTop: 28,
  },
  loginBtn: {
    width: '100%',
  },
  signUpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  noAccountText: {
    fontSize: 14,
    color: Colors.textGray,
    fontWeight: '400',
  },
  signUpLinkText: {
    marginLeft: 4,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.signUpLink,
  },
});