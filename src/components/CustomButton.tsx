import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../constants/Colors';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'gradient' | 'outline' | 'text';
  loading?: boolean;
  disabled?: boolean;
  style?: any;
  textStyle?: TextStyle;
  showForwardIcon?: boolean;
}

export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  variant = 'gradient',
  loading = false,
  disabled = false,
  style,
  textStyle,
  showForwardIcon = false,
}) => {
  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.85}
        style={[styles.touchable, style]}>

        <LinearGradient
          colors={[
            Colors.gradientStart,
            Colors.gradientMid,
            Colors.gradientEnd,
          ]}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradient}>

          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <View style={styles.contentContainer}>
              
              <Text style={[styles.gradientText, textStyle]}>
                {title}
              </Text>

              {showForwardIcon && (
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color={Colors.white}
                  style={styles.icon}
                />
              )}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[styles.outline, style]}>

        <View style={styles.contentContainer}>
          <Text style={[styles.outlineText, textStyle]}>
            {title}
          </Text>

          {showForwardIcon && (
            <Ionicons
              name="arrow-forward"
              size={20}
              color={Colors.primary}
              style={styles.icon}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.6}
      style={[styles.textBtn, style]}>

      <View style={styles.contentContainer}>
        <Text style={[styles.textBtnLabel, textStyle]}>
          {title}
        </Text>

        {showForwardIcon && (
          <Ionicons
            name="arrow-forward"
            size={20}
            color={Colors.primary}
            style={styles.icon}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    borderRadius: 18,
    overflow: 'hidden',
    height: 56,
    elevation: 4,
    shadowColor: Colors.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderRadius: 18,
  },
  gradientText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  outline: {
    height: 56,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  outlineText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  textBtn: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
  },
  textBtnLabel: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginLeft: 8,
  },
});