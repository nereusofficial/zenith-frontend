import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingScreen } from '../features/onboarding/view/OnboardingScreen';
import { LoginScreen } from '../features/auth/view/LoginScreen';
import { SurveyNameScreen } from '../features/onboarding/view/SurveyNameScreen';
import { SurveyGoalsScreen } from '../features/onboarding/view/SurveyGoalsScreen';
import { SurveyHabitsScreen } from '../features/onboarding/view/SurveyHabitsScreen';
import { SurveyMealScreen } from '../features/onboarding/view/SurveyMealScreen';
import { SurveyActivityScreen } from '../features/onboarding/view/SurveyActivityScreen';
import { RegisterScreen } from '../features/auth/view/RegisterScreen';

const Stack = createNativeStackNavigator();

export function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding">
        {({ navigation }) => (
          <OnboardingScreen
            onLogin={() => navigation.navigate('Login')}
            onSignup={() => navigation.navigate('SurveyName')}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Login">
        {({ navigation }) => <LoginScreen onBack={() => navigation.goBack()} />}
      </Stack.Screen>
      <Stack.Screen name="SurveyName">
        {({ navigation }) => (
          <SurveyNameScreen onNext={() => navigation.navigate('SurveyGoals')} onBack={() => navigation.goBack()} />
        )}
      </Stack.Screen>
      <Stack.Screen name="SurveyGoals">
        {({ navigation }) => (
          <SurveyGoalsScreen onNext={() => navigation.navigate('SurveyHabits')} onBack={() => navigation.goBack()} />
        )}
      </Stack.Screen>
      <Stack.Screen name="SurveyHabits">
        {({ navigation }) => (
          <SurveyHabitsScreen onNext={() => navigation.navigate('SurveyMeal')} onBack={() => navigation.goBack()} />
        )}
      </Stack.Screen>
      <Stack.Screen name="SurveyMeal">
        {({ navigation }) => (
          <SurveyMealScreen onNext={() => navigation.navigate('SurveyActivity')} onBack={() => navigation.goBack()} />
        )}
      </Stack.Screen>
      <Stack.Screen name="SurveyActivity">
        {({ navigation }) => (
          <SurveyActivityScreen onNext={() => navigation.navigate('Register')} onBack={() => navigation.goBack()} />
        )}
      </Stack.Screen>
      <Stack.Screen name="Register">
        {({ navigation }) => <RegisterScreen onBack={() => navigation.goBack()} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}