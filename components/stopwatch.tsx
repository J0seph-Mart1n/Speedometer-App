import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';


export default function Stopwatch({ onStart = () => {}, onStop = () => {}, onReset = () => {} }) {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);

  const start = () => {
    if (isRunning) return;
    setIsRunning(true);
    onStart();
    // Store the time when the timer was started.
    // Subtract the current `time` so that it resumes from where it was paused.
    startTimeRef.current = Date.now() - time;
      
    // The interval's only job is to re-render the component and update the time display.
    intervalRef.current = setInterval(() => {
      // Calculate elapsed time by comparing the current time to the start time.
      setTime(Date.now() - startTimeRef.current);
    }, 10); // Update the UI every 10ms for a smooth display
  };

  const pause = () => {
    if(!isRunning) return;
    setIsRunning(false);
    clearInterval(intervalRef.current);
    onStop(time);
  };

  const reset = () => {
    if (isRunning) {
      onStop(time);
    }
    // *** Tell the parent that the timer has been reset ***
    onReset();
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
  };

  const formatTime = (ms) => {
    const hour = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms / 60000) % 60);
    const seconds = Math.floor((ms / 1000) % 60);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return (
      `${minutes < 10 ? '0' + minutes : minutes}:` +
      `${seconds < 10 ? '0' + seconds : seconds}.` +
      `${milliseconds < 10 ? '0' + milliseconds : milliseconds}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{formatTime(time)}</Text>

      <View style={styles.buttons}>
        {!isRunning ? (
          <TouchableOpacity style={styles.btn} onPress={start}>
            <Text style={styles.btnText}>Start</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.btn} onPress={pause}>
            <Text style={styles.btnText}>Pause</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.btn, styles.resetBtn]} onPress={reset}>
          <Text style={styles.btnText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timer: {
    fontSize: 60,
    color: 'black',
    fontWeight: 'bold',
    marginBottom: 40
  },
  buttons: {
    flexDirection: 'row',
    gap: 20
  },
  btn: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: '#2196F3',
    borderRadius: 8
  },
  resetBtn: {
    backgroundColor: '#E53935'
  },
  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff'
  }
});
