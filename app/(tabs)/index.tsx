import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FAB from '@/components/FAB';

export default function CounterScreen() {
  const [count, setCount] = useState(10);

  return (
    <View style={styles.container}>
      <Text style={styles.counterText}>{count}</Text>

      <FAB
        label="+1"
        position="right"
        onPress={() => setCount(count + 1)}
        onLongPress={() => setCount(0)}
      />

      <FAB
        label="-1"
        position="left"
        onPress={() => setCount(count - 1)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 120,
    fontWeight: '100',
  },
});
