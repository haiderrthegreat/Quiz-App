import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import Navigations from './Navigations';
import store from './redux/store';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <StatusBar style="auto" />
        <Navigations />
      </Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({});
