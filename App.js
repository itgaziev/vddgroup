import 'react-native-gesture-handler'
import React from 'react';

import { SafeAreaView } from 'react-native-safe-area-context';
import NavigationApp from './src/navigation';
import { AppProvider } from './src/store';
import { GlobalStyle } from './src/themes';

const App = () => {
  return (
    <AppProvider>
      <SafeAreaView style={ GlobalStyle.droidSafeArea }>
        <NavigationApp />
      </SafeAreaView>
    </AppProvider>
  )
}

export default App