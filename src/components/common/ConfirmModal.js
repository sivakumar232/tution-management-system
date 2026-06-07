import React from 'react';
import {
  Modal, View, Text, TouchableOpacity, StyleSheet,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../constants/theme';

/**
 * ConfirmModal
 *
 * A minimal confirmation dialog with a title, message,
 * and two buttons: confirm and cancel.
 *
 * Props:
 *   visible       — controls modal visibility
 *   title         — bold heading
 *   message       — descriptive text
 *   confirmLabel  — text for the confirm button (default: 'Confirm')
 *   cancelLabel   — text for cancel button (default: 'Cancel')
 *   onConfirm     — callback when confirm is pressed
 *   onCancel      — callback when cancel is pressed or backdrop touched
 *   destructive   — if true, confirm button uses black (danger style)
 */
const ConfirmModal = ({
  visible,
  title         = 'Are you sure?',
  message,
  confirmLabel  = 'Confirm',
  cancelLabel   = 'Cancel',
  onConfirm,
  onCancel,
  destructive   = false,
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onCancel}
  >
    <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onCancel}>
      <View style={styles.card} onStartShouldSetResponder={() => true}>
        <Text style={styles.title}>{title}</Text>
        {message ? <Text style={styles.message}>{message}</Text> : null}

        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelBtn} onPress={onCancel} activeOpacity={0.7}>
            <Text style={styles.cancelLabel}>{cancelLabel}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.confirmBtn, destructive && styles.destructiveBtn]}
            onPress={onConfirm}
            activeOpacity={0.7}
          >
            <Text style={styles.confirmLabel}>{confirmLabel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  </Modal>
);

const styles = StyleSheet.create({
  backdrop: {
    flex:            1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent:  'center',
    alignItems:      'center',
    padding:         Spacing.xl,
  },
  card: {
    width:           '100%',
    backgroundColor: Colors.white,
    borderRadius:    Radius.lg,
    padding:         Spacing.xxl,
    ...Shadows.md,
  },
  title: {
    fontSize:     Typography.fontSizeLG,
    fontWeight:   Typography.fontWeightBold,
    color:        Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  message: {
    fontSize:     Typography.fontSizeMD,
    color:        Colors.textSecondary,
    lineHeight:   22,
    marginBottom: Spacing.xxl,
  },
  actions: {
    flexDirection:  'row',
    justifyContent: 'flex-end',
    gap:            Spacing.md,
  },
  cancelBtn: {
    height:          44,
    paddingHorizontal: Spacing.lg,
    borderRadius:    Radius.md,
    borderWidth:     1,
    borderColor:     Colors.border,
    alignItems:      'center',
    justifyContent:  'center',
  },
  cancelLabel: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textSecondary,
  },
  confirmBtn: {
    height:          44,
    paddingHorizontal: Spacing.lg,
    borderRadius:    Radius.md,
    backgroundColor: Colors.black,
    alignItems:      'center',
    justifyContent:  'center',
  },
  destructiveBtn: {
    backgroundColor: Colors.grey900,
  },
  confirmLabel: {
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightSemiBold,
    color:      Colors.white,
  },
});

export default ConfirmModal;
