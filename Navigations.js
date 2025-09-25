import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import WelcomeScreen from './screens/WelcomeScreen';
import QuizScreen from './screens/QuizScreen';
import ResultScreen from './screens/ResultScreen';
import CreateQuiz from './screens/CreateQuiz';
import CreateFormScreen from './screens/CreateFormScreen';

const Navigations = () => {
    const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name='Welcome' component={WelcomeScreen}/>
            <Stack.Screen name='Quiz' component={QuizScreen}/>
            <Stack.Screen name='Result' component={ResultScreen}/>
            <Stack.Screen name='CreateQuiz' component={CreateQuiz}/>
            <Stack.Screen name='FormScreen' component={CreateFormScreen}/>
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default Navigations
