import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../navigation/types';
import { Colors } from '../constants/Colors';
import { Strings } from '../constants/Strings';
import { CustomButton } from '../components/CustomButton';
import { SvgImage } from '../components/SvgImage';
import { SvgAssets } from '../assets/images';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color={Colors.textDark} />
        </TouchableOpacity>
        <View style={styles.headerContainer}>
          <SvgImage source={SvgAssets.logoImg} width={58} height={58} />

          <Text style={styles.title}>{Strings.CreateYour}</Text>
          <Text style={styles.title}>{Strings.account}</Text>

          <Text style={styles.subtitle}>
            {Strings.signUpSubTitle}
          </Text>
        </View>

        <View style={styles.centerWrapper}>
          <View style={styles.formContainer}>
            <Text style={styles.label}>{Strings.emailOrPhone}</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={Colors.textGray}
                style={styles.leftIcon}
              />

              <TextInput
                value={emailOrPhone}
                onChangeText={setEmailOrPhone}
                placeholder={Strings.emailPlaceholder}
                placeholderTextColor={Colors.textPlaceholder}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <Text style={styles.helperText}>
              {Strings.verificationCode}
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <CustomButton
              title={Strings.loginButton}
              onPress={handleContinue}
              loading={loading}
              variant="gradient"
              style={styles.button}
              showForwardIcon={true}
            />
          </View>
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              {Strings.byContinuing}{' '}
              <Text style={styles.linkText}>{Strings.TermsOfService}</Text> and
            </Text>

            <Text style={styles.footerText}>
              <Text style={styles.linkText}>{Strings.PrivacyPolicy}</Text>
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomFooter}>
        <Text style={styles.footerText}>{Strings.alreadyHaveAccount}</Text>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.linkText}>{Strings.login}</Text>
        </TouchableOpacity>
      </View>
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
  scroll: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  backBtn: {
    marginTop: 12,
    marginLeft: 24,
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  headerContainer: {
    marginTop: 40,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    color: Colors.textDark,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 16,
    color: Colors.textGray,
  },
  centerWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  formContainer: {
    paddingHorizontal: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textDark,
    marginBottom: 8,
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
  rightIcon: {
    marginLeft: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.textDark,
  },
  helperText: {
    marginTop: 8,
    fontSize: 13,
    color: Colors.textGray,
  },
  buttonContainer: {
    marginTop: 30,
    paddingHorizontal: 24,
  },
  button: {
    width: '100%',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 30,
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerContainer: {
    marginTop: 24,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: Colors.textGray,
    fontWeight: '400',
  },
  linkText: {
    marginLeft: 4,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.signUpLink,
  },
});
