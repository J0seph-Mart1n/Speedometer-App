import React, { useRef } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Pressable, FlatList } from "react-native";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming,
  Easing
} from 'react-native-reanimated';

const data = ["Tile 1", "Tile 2", "Tile 3", "Tile 4", "Tile 5", "Tile 6"];

const TileItem = ({ item }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const zoomIn = () => {
    scale.value = withTiming(1.15, { 
      duration: 200,
      easing: Easing.inOut(Easing.ease),
    });
  };

  const zoomOut = () => {
    scale.value = withTiming(1, { 
      duration: 200,
      easing: Easing.inOut(Easing.ease),
    });
  };

  return (
    <Pressable
      onPressIn={zoomIn}
      onPressOut={zoomOut}
      style={{ marginVertical: 15 }}
    >
        <Animated.View style={[styles.tile, animatedStyle]}>
          <Text style={styles.tileText}>{item}</Text>
        </Animated.View>
      </Pressable>
    );
  };


const Tiles = () => {

  const renderItem = ({ item }) => <TileItem item={item} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        numColumns={2}
        renderItem={renderItem}
        columnWrapperStyle={{ justifyContent: "space-around" }}
      />
    </View>
  );
};

export default Tiles;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff"
  },
  box: {
    width: 150,
    height: 150,
    backgroundColor: "royalblue",
    borderRadius: 15,
    marginBottom: 30
  },
  btn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "#333",
    borderRadius: 10
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },
  tile: {
    width: 140,
    height: 140,
    borderRadius: 20,
    backgroundColor: "#ff9f1c",
    justifyContent: "center",
    alignItems: "center"
  },
  tileText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff"
  }
});
