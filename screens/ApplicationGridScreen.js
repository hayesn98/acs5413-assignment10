import { FlatList } from 'react-native';
import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import ApplicationGridTile from '../components/ApplicationGridTile';

import { APPLICATIONS } from '../data/appdata';


function ApplicationGridScreen({ navigation }) {

  useEffect(() => {
    async function requestPermissions() {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission for notifications not granted!');
      }
    }

    requestPermissions();
  }, []);

  function renderApplicationItem(itemData) {
    function pressHandler() {
      navigation.navigate('AppDescription', {
        categoryId: itemData.item.id,
      });

      Notifications.scheduleNotificationAsync({
        content: {
          title: "Item Selected!",
          body: `You pressed the ${itemData.item.title} item!`,
          data: { appId: itemData.item.id },
        },
        trigger: null,
      });
    }

    return (
      <ApplicationGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={pressHandler}
        image={itemData.item.image}
      />
    );
  }

  return (
    <FlatList
      data={APPLICATIONS}
      keyExtractor={(item) => item.id}
      renderItem={renderApplicationItem}
      numColumns={2}
    />
  );
}

export default ApplicationGridScreen;
