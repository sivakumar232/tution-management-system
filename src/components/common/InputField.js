import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';

/**
 * InputField
 *
 * Props:
 *   label       — field label shown above the input
 *   value       — controlled value
 *   onChangeText — change handler
 *   error       — error string shown below input
 *   placeholder
 *   secureTextEntry
 *   keyboardType
 *   multiline
 *   numberOfLines
 *   editable
 *   maxLength   — maximum number of characters
 */
const InputField = ({
  label,
  value,
  onChangeText,
  error,
  placeholder,
  secureTextEntry = false,
  keyboardType    = 'default',
  multiline       = false,
  numberOfLines   = 1,
  editable        = true,
  maxLength,
  style,
}) => {
  // If keyboardType is phone-pad, automatically set maxLength to 10 and filter non-digits
  const isPhone = keyboardType === 'phone-pad';
  const effectiveMaxLength = isPhone ? 10 : maxLength;
  
  const handleChange = (text) => {
    if (isPhone) {
      // Only allow digits for phone numbers
      const digitsOnly = text.replace(/\D/g, '');
      onChangeText(digitsOnly);
    } else {
      onChangeText(text);
    }
  };

  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor={Colors.grey400}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? numberOfLines : undefined}
        editable={editable}
        maxLength={effectiveMaxLength}
        style={[
          styles.input,
          multiline      && styles.multiline,
          !editable      && styles.disabled,
          error          && styles.inputError,
        ]}
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize:     Typography.fontSizeSM,
    fontWeight:   Typography.fontWeightMedium,
    color:        Colors.textSecondary,
    marginBottom: Spacing.xs,
    letterSpacing: 0.3,
  },
  input: {
    height:          48,
    borderWidth:     1,
    borderColor:     Colors.border,
    borderRadius:    Radius.md,
    paddingHorizontal: Spacing.md,
    fontSize:        Typography.fontSizeMD,
    color:           Colors.textPrimary,
    backgroundColor: Colors.white,
  },
  multiline: {
    height:      undefined,
    minHeight:   80,
    paddingTop:  Spacing.md,
    textAlignVertical: 'top',
  },
  disabled: {
    backgroundColor: Colors.grey100,
    color:           Colors.textDisabled,
  },
  inputError: {
    borderColor: Colors.grey800,
    borderWidth: 1.5,
  },
  errorText: {
    marginTop:  Spacing.xs,
    fontSize:   Typography.fontSizeXS,
    color:      Colors.grey800,
  },
});

export default InputField;
