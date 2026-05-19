import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {SvgImage} from './SvgImage';
import {SvgAssets} from '../assets/images';

interface MedoraLogoProps {
  size?: 'small' | 'medium' | 'large';
  containerStyle?: ViewStyle;
}

const sizeConfig = {
  small:  {width: 110, height: 36},
  medium: {width: 150, height: 50},
  large:  {width: 220, height: 72},
};

export const MedoraLogo: React.FC<MedoraLogoProps> = ({
  size = 'medium',
  containerStyle,
}) => {
  const {width, height} = sizeConfig[size];
  return (
    <View style={[styles.container, containerStyle]}>
      <SvgImage
        source={SvgAssets.logo}
        width={width}
        height={height}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
