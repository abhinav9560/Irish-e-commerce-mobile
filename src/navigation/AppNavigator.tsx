import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {useAuth} from '../context/authContext';
import AuthNavigator from './AuthNavigator';
import LoadingScreen from '../components/common/LoadingScreen';
import BottomTabNavigator from './BottomTabNavigator';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const {user, loading, isAuthenticated} = useAuth();

  // Show loading screen while checking authentication status
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {isAuthenticated && user ? (
        <Stack.Screen name="Main" component={BottomTabNavigator} />
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;