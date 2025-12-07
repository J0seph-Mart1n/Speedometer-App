import React, { useState, useRef } from 'react';
import { View, Text, Pressable, Dimensions, StyleSheet } from 'react-native';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const tiles = [
    { id: 1, title: 'Tile 1', description: 'This is tile 1 content' },
    { id: 2, title: 'Tile 2', description: 'This is tile 2 content' },
    { id: 3, title: 'Tile 3', description: 'This is tile 3 content' },
    { id: 4, title: 'Tile 4', description: 'This is tile 4 content' },
];

export default function Tiles() {
    const [activeTile, setActiveTile] = useState<number | null>(null);
    const tilePositions = useRef([]);

    const gridContainerLayout = useRef(null);
    const scale = useSharedValue(1);
    const radius = useSharedValue(20);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const textOpacity = useSharedValue(0);
    const titleOpacity = useSharedValue(1);
    
    const expandTile = (index: number) => {
        const layout = tilePositions.current[index];

        if (!layout || !gridContainerLayout.current) return;

        const gridOffsetX = gridContainerLayout.current.x;
        const gridOffsetY = gridContainerLayout.current.y;

        // Calculate the tile's ABSOLUTE center position
        const tileCenterX = layout.x + layout.width / 2 + gridOffsetX;
        const tileCenterY = layout.y + layout.height / 2 + gridOffsetY;

        // Calculate the screen's center position
        const screenCenterX = width / 2;
        const screenCenterY = height / 2;

        // Calculate the distance the tile needs to travel to be centered
        const targetTranslateX = screenCenterX - tileCenterX;
        const targetTranslateY = screenCenterY - tileCenterY;

        // Calculate the scale factor needed to make the tile fill the screen's width
        const targetScale = (width / layout.width) - 0.1;

        setActiveTile(index);

        titleOpacity.value = withTiming(0, { duration: 100 });

        // Make sure text is hidden before starting
        textOpacity.value = 0;

        scale.value = withTiming(targetScale, { duration: 400 }, (finished) => {
        // This function runs AFTER the scale animation completes
        if (finished) {
            textOpacity.value = withTiming(1, { duration: 300 });
        }
        });

        // Animate everything in one go
        translateX.value = withTiming(targetTranslateX, { duration: 200 });
        translateY.value = withTiming(targetTranslateY, { duration: 200 });
        radius.value = withTiming(10, { duration: 200 });
    };

    const closeTile = () => {
        textOpacity.value = withTiming(0, { duration: 200 });
        titleOpacity.value = withTiming(1, { duration: 100 });
        scale.value = withTiming(1, { duration: 200 });
        radius.value = withTiming(20, { duration: 200 });
        translateX.value = withTiming(0, { duration: 200 });
        translateY.value = withTiming(0, { duration: 200 });

        setTimeout(() => setActiveTile(null), 200);
    };

    const tileAnimatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: activeTile !== null ? translateX.value : 0 },
            { translateY: activeTile !== null ? translateY.value : 0 },
            { scale: activeTile !== null ? scale.value : 1 },
        ],
        borderRadius: activeTile !== null ? radius.value : 20,
    }));

    const textAnimatedStyle = useAnimatedStyle(() => ({
        opacity: textOpacity.value,
    }));

    const titleAnimatedStyle = useAnimatedStyle(() => ({
        opacity: titleOpacity.value,
    }));

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.pageContainer}>
                <Text style={styles.pageTitle}>Your Stats</Text>
                <View 
                    style={styles.gridContainer}
                    onLayout={(event) => {
                        gridContainerLayout.current = event.nativeEvent.layout;
                    }}
                >
                    {tiles.map((item, index) => {
                        const wrapperAnimatedStyle = useAnimatedStyle(() => {
                            return {
                                // Apply zIndex only when this tile is active.
                                zIndex: withTiming(activeTile === index ? 1 : 0, { duration: 100})
                            };
                        });
                    return (
                        <Animated.View
                            key={item.id}
                            style={wrapperAnimatedStyle}
                            onLayout={(event) => {
                                // We store the layout measurements in our ref array
                                tilePositions.current[index] = event.nativeEvent.layout;
                            }}
                        >
                            <Pressable onPress={() => expandTile(index)}>
                                <Animated.View style={[styles.tile, activeTile === index && tileAnimatedStyle]}>
                                    <Animated.Text style={[styles.title, activeTile === index && titleAnimatedStyle]}>{item.title}</Animated.Text>
                                </Animated.View>
                            </Pressable>
                        </Animated.View>
                        )
                    })} 
                    
                </View>
                {activeTile !== null && (
                        <Pressable style={styles.overlay} onPress={closeTile}>
                            <Animated.View style={[styles.contentContainer, textAnimatedStyle, { zIndex: 50 }]}>
                                <Text style={styles.contentText}>{tiles[activeTile].description}</Text>
                                <Text style={styles.closeLabel}>Tap to Close</Text>
                            </Animated.View>
                        </Pressable>
                )}
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 15,
        gap: 15,
        justifyContent: 'center'
    },
    pageTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        marginVertical: 10,
        marginHorizontal: 20,
    },
    tile: {
        width: width * 0.42,
        height: height * 0.22,
        backgroundColor: '#3A7AFE',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
      contentContainer: {
        alignItems: 'center',
    },
    overlay: {
        position: 'absolute',
        width,
        height,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        zIndex: 2,
    },
    title: {
        fontSize: 20,
        color: '#fff',
        fontWeight: '600'
    },
    contentText: {
        zIndex: 10,
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10
    },
    closeLabel: {
        fontSize: 16,
        color: '#ddd'
    }
});