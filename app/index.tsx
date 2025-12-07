import React from 'react'
import { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, TextInput, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Stopwatch from '../components/stopwatch';
import * as Location from 'expo-location';

const Home = () => {

  const [speed, setSpeed] = useState(0);
  const [error, setError] = useState(null);
  const [distance, setDistance] = useState(0); // To store calculated distance in meters
  const [isTracking, setIsTracking] = useState(false); // To know if the stopwatch is running
  const speedReadings = useRef([]); // To store speed data while tracking
  const [avgSpeed, setAvgSpeed] = useState(0);

  useEffect(() => {
    let subscription;

    const start = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setError('Permission denied');
        return;
      }

      // High accuracy GPS updates
      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Highest,
          timeInterval: 1000,        // every 0.5 seconds
          distanceInterval: 0,      // update even without movement
        },
        (location) => {
          const mps = location.coords.speed ?? 0; // meters per second
          const kmh = Math.round(mps * 3.6);     // convert to km/h
          setSpeed(kmh);

          if (isTracking) {
            speedReadings.current.push(3);
          }
        }
      );
    };

    start();

    // Cleanup function to prevent memory leaks
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, [isTracking]);

  const handleStartTracking = () => {
    speedReadings.current = []; // Clear previous data
    setIsTracking(true);
  };

  const handleStopTracking = (timeInMillis) => {
    setIsTracking(false);
    calculateDistance(timeInMillis);
  };
  
  const handleResetTracking = () => {
      setIsTracking(false);
      speedReadings.current = [];
      setDistance(0);
  }

  const calculateDistance = (timeInMillis) => {
    if (speedReadings.current.length < 2) {
      setDistance(0); // Not enough data
      return;
    }
    const sumOfSpeeds = speedReadings.current.reduce((a, b) => a + b, 0);
    const averageSpeedKmh = sumOfSpeeds / speedReadings.current.length;
    const averageSpeedMps = averageSpeedKmh / 3.6; // m/s
    const timeInSeconds = timeInMillis / 1000;
    const calculatedDistance = averageSpeedMps * timeInSeconds; // meters
    setDistance(calculatedDistance);
    setAvgSpeed(averageSpeedKmh);
  };

  const formatDistance = () => {
    if (distance > 1000) {
      return (
        <Text>{(distance / 1000).toFixed(2)}<Text style={{fontSize: 18, fontWeight: '600'}}>Km</Text></Text>
      )
    }
    return (
      <Text>{distance.toFixed(0)}<Text style={{fontSize: 18, fontWeight: '600'}}>m</Text></Text>
    ) 
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.heading}>
            <Text style={styles.title}>Speedometer</Text>
            <Text style={styles.speed}>{`${speed < 10 ? '0' + speed : speed}`}<Text style={{fontSize: 22, fontWeight: '500'}}>Km/hr</Text></Text>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.distanceContainer}>
              <Text style={styles.distanceLabel}>Distance</Text>
              <Text style={styles.distanceValue}>{formatDistance()}</Text>
            </View>
            <View style={styles.speedContainer}>
              <Text style={styles.speedLabel}>Avg. Speed</Text>
              <Text style={styles.speedValue}>{avgSpeed}<Text style={{fontSize: 18, fontWeight: '600'}}>Km/hr</Text></Text>
            </View>
          </View>
          
          <Stopwatch 
            onStart={handleStartTracking}
            onStop={handleStopTracking}
            onReset={handleResetTracking}
          />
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',                
    marginBottom: 20,
  },
  distanceContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 10,
  },
  distanceLabel: {
    fontSize: 20,
    color: '#888',
    fontWeight: '600',
  },
  distanceValue: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#333',
  },
  speedContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 10,
  },
  speedLabel: {
    fontSize: 20,
    color: '#888',
    fontWeight: '600',
  },
  speedValue: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#333',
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
