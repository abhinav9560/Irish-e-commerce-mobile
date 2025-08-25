import {Animated, Button, useAnimatedValue, View} from 'react-native';

export default function AnimatedOne() {
  const animatedValue = useAnimatedValue(0);
  const fadeIn = () => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: true,
    }).start();
  };
  const fadeOut = () => {
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 5000,
      useNativeDriver: true,
    }).start();
  };
  return (
    <View style={{flex: 1}}>
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Animated.View
          style={{
            opacity: 1,
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: 'red',
            transform: [
            //   
              {
                translateY: animatedValue.interpolate({
                  inputRange: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1],
                  outputRange: [200, 190, 180, 170, 160, 150, 0, -100],
                }),
              },
              {
                translateX: animatedValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-150, -10],
                }),
              },
            ],
          }}></Animated.View>
        <Button title="Fade In" onPress={fadeIn} />
        <Button title="Fade Out" onPress={fadeOut} />
      </View>
    </View>
  );
}
