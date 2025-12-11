import { useLayoutEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

import AppDescItem from '../components/AppDescItem';
import { APPDESCS, APPLICATIONS } from '../data/appdata';

function AppDescriptionScreen({ route, navigation }) {
  const catId = route.params.categoryId;

  const displayedAppDescs = APPDESCS.filter((appDescItem) => {
    return appDescItem.categoryIds.indexOf(catId) >= 0;
  });

  useLayoutEffect(() => {
    const categoryTitle = APPLICATIONS.find(
      (category) => category.id === catId
    ).title;

    navigation.setOptions({
      title: categoryTitle,
    });
  }, [catId, navigation]);

  function renderAppDescItem(itemData) {
    const item = itemData.item;

    const appDescItemProps = {
      id: item.id,
      title: item.title,
    };
    return <AppDescItem {...appDescItemProps} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedAppDescs}
        keyExtractor={(item) => item.id}
        renderItem={renderAppDescItem}
      />
    </View>
  );
}

export default AppDescriptionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
