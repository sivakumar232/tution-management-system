import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Feather } from '@expo/vector-icons';
import { Colors, Typography, Spacing } from '../../constants/theme';
import { ROUTES } from '../../constants/routes';

const NAV_ITEMS = [
  { label: 'Home',           route: ROUTES.HOME,           icon: 'home'       },
  { label: 'Students',       route: ROUTES.STUDENTS,        icon: 'users'      },
  { label: 'Schools',        route: ROUTES.SCHOOLS,         icon: 'book'       },
  { label: 'Fee Management', route: ROUTES.FEE_MANAGEMENT,  icon: 'credit-card'},
  { label: 'Reports',        route: ROUTES.REPORTS,         icon: 'bar-chart-2'},
];

const DrawerContent = (props) => {
  const { state, navigation } = props;
  const activeRouteName = state.routes[state.index]?.name;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* App Title */}
      <View style={styles.header}>
        <Text style={styles.appName}>Tuition Manager</Text>
        <Text style={styles.appSub}>Management System</Text>
      </View>

      <View style={styles.divider} />

      {/* Nav Items */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeRouteName === item.route;
          return (
            <TouchableOpacity
              key={item.route}
              style={[styles.navItem, isActive && styles.navItemActive]}
              onPress={() => navigation.navigate(item.route)}
              activeOpacity={0.7}
            >
              <Feather
                name={item.icon}
                size={18}
                color={isActive ? Colors.white : Colors.grey600}
              />
              <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.divider} />
        <Text style={styles.footerText}>v1.0.0</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex:            1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop:        Spacing.xl,
    paddingBottom:     Spacing.lg,
  },
  appName: {
    fontSize:   Typography.fontSizeXL,
    fontWeight: Typography.fontWeightBold,
    color:      Colors.textPrimary,
  },
  appSub: {
    fontSize:  Typography.fontSizeXS,
    color:     Colors.textDisabled,
    marginTop: 2,
    letterSpacing: 0.5,
  },
  divider: {
    height:          1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.xl,
  },
  scrollContent: {
    paddingTop:        Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  navItem: {
    flexDirection:     'row',
    alignItems:        'center',
    paddingVertical:   Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius:      8,
    marginBottom:      Spacing.xs,
  },
  navItemActive: {
    backgroundColor: Colors.black,
  },
  navLabel: {
    marginLeft: Spacing.md,
    fontSize:   Typography.fontSizeMD,
    fontWeight: Typography.fontWeightMedium,
    color:      Colors.textSecondary,
  },
  navLabelActive: {
    color: Colors.white,
  },
  footer: {
    paddingBottom:     Spacing.xl,
  },
  footerText: {
    textAlign:  'center',
    marginTop:  Spacing.md,
    fontSize:   Typography.fontSizeXS,
    color:      Colors.textDisabled,
  },
});

export default DrawerContent;
