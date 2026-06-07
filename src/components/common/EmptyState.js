import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../../constants/theme';

/**
 * EmptyState
 *
 * Props:
 *   icon     — Feather icon name (default: 'inbox')
 *   title    — main heading
 *   subtitle — secondary description
 */
const EmptyState = ({
  icon     = 'inbox',
  title    = 'Nothing here yet',
  subtitle,
}) => (
  <View style={styles.container}>
    <Feather name={icon} size={40} color={Colors.grey300} />
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex:           1,
    alignItems:     'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.xxl,
  },
  title: {
    marginTop:  Spacing.lg,
    fontSize:   Typography.fontSizeLG,
    fontWeight: Typography.fontWeightSemiBold,
    color:      Colors.textSecondary,
    textAlign:  'center',
  },
  subtitle: {
    marginTop: Spacing.sm,
    fontSize:  Typography.fontSizeSM,
    color:     Colors.textDisabled,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EmptyState;
