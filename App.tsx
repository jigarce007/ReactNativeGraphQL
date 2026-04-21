import React from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { client } from './src/apollo/apolloClient';
import CountriesScreen from './src/screens/CountriesScreen';

export default function App() {
  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <CountriesScreen />
      </SafeAreaProvider>
    </ApolloProvider>
  );
}
