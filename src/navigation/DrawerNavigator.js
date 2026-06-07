import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { ROUTES } from '../constants/routes';

import DrawerContent          from '../components/layout/DrawerContent';
import HomeScreen             from '../screens/HomeScreen';
import ClassStackNavigator    from './ClassStackNavigator';
import SchoolsScreen          from '../screens/SchoolsScreen';
import FeeScreen              from '../screens/FeeScreen';
import ReportsScreen          from '../screens/ReportsScreen';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => (
  <Drawer.Navigator
    drawerContent={(props) => <DrawerContent {...props} />}
    screenOptions={{
      headerShown:   false,
      drawerStyle: {
        width: 270,
      },
    }}
  >
    <Drawer.Screen name={ROUTES.HOME}           component={HomeScreen}          />
    <Drawer.Screen name={ROUTES.STUDENTS}       component={ClassStackNavigator} />
    <Drawer.Screen name={ROUTES.SCHOOLS}        component={SchoolsScreen}       />
    <Drawer.Screen name={ROUTES.FEE_MANAGEMENT} component={FeeScreen}           />
    <Drawer.Screen name={ROUTES.REPORTS}        component={ReportsScreen}       />
  </Drawer.Navigator>
);

export default DrawerNavigator;
