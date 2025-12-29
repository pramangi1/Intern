import React, { useState } from 'react';
import { View, Button,  Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AsyncStorageExample = () => {
  const [data, setData] = useState(null);

  const storeData = async () => {
    try {
      const userData = { 
        name: 'Pramangi',
         isAwesome: true, 
         info: { level: 5 } 
        };
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      Alert.alert('Data stored successfully!');
    } catch (error) {
      Alert.alert('Failed to store data');
    }
  };

  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem('userData');
      if (value !== null) {
        setData(JSON.parse(value));
      } else {
        Alert.alert('No data found');
      }
    } catch (error) {
      Alert.alert('Failed to fetch data');
    }
  };

  const removeData = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      setData(null);
      Alert.alert('Data removed successfully!');
    } catch (error) {
      Alert.alert('Failed to remove data');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button title="Store Data" onPress={storeData} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Get Data" onPress={getData} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Remove Data" onPress={removeData} />
      </View>

      {/* {data && (
        <View style={{ marginTop: 20 }}>
          <Text>Name: {data?.name}</Text>
          <Text>Is Awesome: {data?.isAwesome ? 'Yes' : 'No'}</Text>
          <Text>Info Level: {data?.info?.level}</Text>
        </View>
      )} */}
    </View>
  );
};

export default AsyncStorageExample;

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20, 
  },
  buttonContainer: {
    marginVertical: 10,
    width: '60%',       
  },
});
