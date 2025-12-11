import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

function AppDescItem({
  id,
  title,
}) {
  const navigation = useNavigation();

  return (
    <View style={styles.appDescItem}>
      <View style={styles.innerContainer}>
        <View>
          <Text style={styles.title}>{title}</Text>
        </View>
      </View>
    </View>
  );
}

export default AppDescItem;

const styles = StyleSheet.create({
  appDescItem: {
    margin: 16,
    borderRadius: 8,
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
    backgroundColor: 'white',
    elevation: 4,
    shadowColor: 'black',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  buttonPressed: {
    opacity: 0.5,
  },
  innerContainer: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
    margin: 8,
  },
});
