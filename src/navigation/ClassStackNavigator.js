import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { ROUTES } from '../constants/routes';

import StudentsScreen     from '../screens/StudentsScreen';
import ClassDetailScreen  from '../screens/ClassDetailScreen';
import StudentDetailScreen from '../screens/StudentDetailScreen';
import AddStudentScreen   from '../screens/AddStudentScreen';

const Stack = createStackNavigator();

/**
 * ClassStackNavigator
 *
 * Stack:  Grade Tiles → Class Student List → Student Profile → Add/Edit Student
 */
const ClassStackNavigator = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false, // We use custom headers in each screen
    }}
  >
    <Stack.Screen name={ROUTES.STUDENTS}       component={StudentsScreen}      />
    <Stack.Screen name={ROUTES.CLASS_DETAIL}   component={ClassDetailScreen}   />
    <Stack.Screen name={ROUTES.STUDENT_DETAIL} component={StudentDetailScreen} />
    <Stack.Screen name={ROUTES.ADD_STUDENT}    component={AddStudentScreen}    />
  </Stack.Navigator>
);

export default ClassStackNavigator;
