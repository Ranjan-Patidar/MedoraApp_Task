import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {SvgProps} from 'react-native-svg';

interface SvgImageProps extends SvgProps {
  source: React.FC<SvgProps>;
  width?: number | string;
  height?: number | string;
  containerStyle?: ViewStyle;
}

export const SvgImage: React.FC<SvgImageProps> = ({
  source: SvgComponent,
  width = '100%',
  height = '100%',
  containerStyle,
  ...svgProps
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <SvgComponent width={width} height={height} {...svgProps} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
