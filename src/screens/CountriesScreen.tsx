import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

import { useLazyQuery } from '@apollo/client/react';
import {
  GET_COUNTRIES_BASIC,
  GET_COUNTRIES_PHONE,
  GET_COUNTRIES_FULL,
} from '../graphql/queries';

import { Country, CountriesResponse } from '../types/CountryTypes';

const CountriesScreen = () => {
  const [data, setData] = useState<Country[]>([]);

  const [fetchBasic, { loading: l1 }] = useLazyQuery<CountriesResponse>(
    GET_COUNTRIES_BASIC,
    {
      fetchPolicy: 'network-only',
    },
  );

  const [fetchPhone, { loading: l2 }] = useLazyQuery<CountriesResponse>(
    GET_COUNTRIES_PHONE,
    {
      fetchPolicy: 'network-only',
    },
  );

  const [fetchFull, { loading: l3 }] = useLazyQuery<CountriesResponse>(
    GET_COUNTRIES_FULL,
    {
      fetchPolicy: 'network-only',
    },
  );

  //  FIX: handle result directly (NO useEffect)
  const handleBasic = async () => {
    const res = await fetchBasic();
    if (res.data) setData([...res.data.countries]);
  };

  const handlePhone = async () => {
    const res = await fetchPhone();
    if (res.data) setData([...res.data.countries]);
  };

  const handleFull = async () => {
    const res = await fetchFull();
    if (res.data) setData([...res.data.countries]);
  };

  const loading = l1 || l2 || l3;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GraphQL POC</Text>

      <TouchableOpacity style={styles.btn} onPress={handleBasic}>
        <Text style={styles.btnText}>Fetch Basic</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handlePhone}>
        <Text style={styles.btnText}>Fetch Phone</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={handleFull}>
        <Text style={styles.btnText}>Fetch Full</Text>
      </TouchableOpacity>

      {loading && <Text>Loading...</Text>}

      <FlatList
        data={data}
        keyExtractor={item => item.code}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {item.emoji && (
                <Text style={{ fontSize: 20, fontWeight: '300' }}>
                  {item.emoji}
                </Text>
              )}
              <Text
                style={{ fontSize: 16, fontWeight: '500', marginStart: 10 }}
              >
                {item.name}
              </Text>
            </View>

            {item.capital && (
              <Text style={{ fontSize: 14, fontWeight: '300' }}>
                Capital: {item.capital}
              </Text>
            )}
            {item.phone && (
              <Text style={{ fontSize: 14, fontWeight: '300' }}>
                Phone: {item.phone}
              </Text>
            )}
            {item.currency && (
              <Text style={{ fontSize: 14, fontWeight: '500' }}>
                Currency: {item.currency}
              </Text>
            )}
          </View>
        )}
      />
    </View>
  );
};

export default CountriesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, marginTop: 50, justifyContent: 'center' },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  btn: {
    padding: 12,
    backgroundColor: '#2d6cdf',
    borderRadius: 10,
    marginVertical: 5,
  },
  btnText: { color: 'white', textAlign: 'center' },
  card: {
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 15,
    elevation: 2,
    marginVertical: 5,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginTop: 5,
  },
});
