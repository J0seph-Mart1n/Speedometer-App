import React from 'react'
import { useState } from 'react';
import { StyleSheet, Text, TextInput, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// import Tiles from '../components/tileAnimation';
import Tiles from '../components/tile';

const Lists = () => {
  return (
    <Tiles />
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
    textAlign: 'left',
    marginBottom: 40,
  },
  title: {  
    fontSize: 40,
    fontWeight: '600',
    marginTop: 20,
    textAlign: 'left',
  },
});

export default Lists