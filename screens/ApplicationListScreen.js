import { FlatList } from 'react-native';
import ApplicationGridList from '../components/ApplicationGridList';

import { APPLICATIONS } from '../data/appdata';

function ApplicationListScreen({ navigation }) {
  function renderApplicationItem(itemData) {
    function pressHandler() {
      navigation.navigate('AppDescription', {
        categoryId: itemData.item.id,
      });
    }

    return (
      <ApplicationGridList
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
      numColumns={1}
    />
  );
}

export default ApplicationListScreen;
