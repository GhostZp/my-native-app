import type {MediaItemWithOwner} from 'hybrid-types/DBTypes';
import {useState} from 'react';
import {useMedia} from '../hooks/apiHooks';
import {FlatList, Text, View, StyleSheet} from 'react-native';
import MediaListItem from '../components/MediaListItem';

const Home = () => {
  const [selectedItem, setSelectedItem] = useState<
    MediaItemWithOwner | undefined
  >(undefined);

  const {mediaArray} = useMedia();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Home view</Text>

      <FlatList
        data={mediaArray}
        renderItem={({item}) => <MediaListItem item={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // 🔥 REQUIRED to fill entire screen
    backgroundColor: '#292524', // change this to any color you want
  },
  header: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
    marginVertical: 10,
  },
});

export default Home;
