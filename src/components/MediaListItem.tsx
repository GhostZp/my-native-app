import {MediaItemWithOwner} from 'hybrid-types';
import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const MediaListItem = ({item}: {item: MediaItemWithOwner}) => {
  return (
    <View style={styles.card}>
      <Image
        style={styles.image}
        source={{uri: item.thumbnail}}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.description} numberOfLines={1}>
          {item.description}
        </Text>

        <View style={styles.metaBox}>
          <Text>
            Created at:{'\n'}
            {new Date(item.created_at).toLocaleString('fi-FI')}
          </Text>
          <Text>
            Filesize: {(item.filesize / 1024 / 1024).toFixed(2)} MB
          </Text>
          <Text>Mime-type: {item.media_type}</Text>
          <Text>Owner: {item.username}</Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>View</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 8,
    backgroundColor: '#57534e', // stone-600
    overflow: 'hidden',
    marginBottom: 16,
  },
  image: {
    height: 288, // h-72
    width: '100%',
  },
  content: {
    padding: 16,
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    marginBottom: 8,
  },
  description: {
    fontWeight: 'bold',
    color: '#d6d3d1', // stone-300
  },
  metaBox: {
    marginVertical: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#a8a29e', // stone-400
    borderRadius: 6,
  },
  button: {
    backgroundColor: '#78716c', // stone-500
    padding: 8,
    marginTop: 8,
    borderRadius: 6,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
  },
});

export default MediaListItem;
