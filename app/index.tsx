import React from 'react'
import { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Stopwatch from '../components/stopwatch';
import * as Location from 'expo-location';

const Home = () => {

  const [speed, setSpeed] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    const start = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setError('Permission denied');
        return;
      }

      // High accuracy GPS updates
      await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Highest,
          timeInterval: 500,        // every 0.5 seconds
          distanceInterval: 0,      // update even without movement
        },
        (location) => {
          const mps = location.coords.speed ?? 0; // meters per second
          const kmh = Math.round(mps * 3.6);     // convert to km/h
          setSpeed(kmh);
        }
      );
    };

    start();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.heading}>
            <Text style={styles.title}>Speedometer</Text>
            <Text style={styles.speed}>{`${speed < 10 ? '0' + speed : speed}`}<Text style={{fontSize: 22, fontWeight: '500'}}>Km/hr</Text></Text>
          </View>
          <Stopwatch />
          <Pressable
            style={({ pressed }) => [
              styles.button,
              { opacity: pressed ? 0.6 : 1 }
            ]}
            onPress={() => console.log("Pressed")}
          >
            <Text style={styles.buttonText}>Save Record</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  scrollViewContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    marginTop: 20,
    alignContent: 'center',
    justifyContent: 'center',
  },
  speed:{
    fontSize: 70,
    fontWeight: 'bold',
    marginTop: 30,
  },
  textInput:{
    borderBottomWidth: 0.3,
    borderBottomColor: 'black',
    height: 40,
    fontSize: 16,
    marginVertical: 50,
    marginHorizontal: 20,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    width: '70%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  }
});

export default Home
