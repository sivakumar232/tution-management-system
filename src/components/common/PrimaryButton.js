import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';

/**
 * PrimaryButton
 *
 * Props:
 *   title     — button label
 *   onPress   — callback
 *   loading   — shows spinner when true
 *   disabled  — disables interaction
 *   variant   — 'filled' (default) | 'outline'
 */
const PrimaryButton = ({
  title,
  onPress,
  loading  = false,
  disabled = false,
  variant  = 'filled',
  style,
}) => {
  const isFilled = variant === 'filled';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={[
        styles.base,
        isFilled ? styles.filled : styles.outline,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isFilled ? Colors.white : Colors.black} size="small" />
      ) : (
        <Text style={[styles.label, isFilled ? styles.labelFilled : styles.labelOutline]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    height:         48,
    borderRadius:   Radius.md,
    alignItems:     'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  filled: {
    backgroundColor: Colors.black,
  },
  outline: {
    backgroundColor: Colors.white,
    borderWidth:     1.5,
    borderColor:     Colors.black,
  },
  disabled: {
    opacity: 0.4,
  },
  label: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightSemiBold,
    letterSpacing: 0.3,
  },
  labelFilled: {
    color: Colors.white,
  },
  labelOutline: {
    color: Colors.black,
  },
});

export default PrimaryButton;
