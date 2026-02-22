import React from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { EdgeInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

interface Props {
  insets: EdgeInsets;
}

export function PostForm({ insets }: Props) {
  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 10, paddingBottom: insets.bottom + 16 },
      ]}
    >
      <View style={styles.header}>
        <TouchableOpacity>
          <Icon name="close" size={26} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.clock}>
            <Icon name="time-outline" size={22} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.postButton, { backgroundColor: '#E0E0E0' }]}
          >
            <Text style={[styles.postText, { color: 'fff' }]}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.userRow}>
        <Image
          source={{
            uri: 'https://i.pravatar.cc/100',
          }}
          style={styles.avatar}
        />
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>Anyone</Text>
          <Icon name="chevron-down" size={18} />
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Share your thoughts..."
        placeholderTextColor="#888"
        multiline
      />
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.aiButton}>
          <Text style={styles.aiText}>✨ Rewrite with AI</Text>
        </TouchableOpacity>
        <View style={styles.actions}>
          <TouchableOpacity>
            <Icon name="image-outline" size={24} color="#444" />
          </TouchableOpacity>

          <TouchableOpacity style={{ marginLeft: 20 }}>
            <Icon name="add" size={26} color="#444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F2EF',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clock: {
    marginRight: 15,
  },
  postButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  postText: {
    fontWeight: '600',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  dropdownText: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 4,
  },
  input: {
    flex: 1,
    marginTop: 20,
    color: 'black',
    fontSize: 20,
    textAlignVertical: 'top',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  aiButton: {
    backgroundColor: '#EAE6DF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  aiText: {
    fontWeight: '500',
  },
  counter: {
    position: 'absolute',
    right: 16,
    top: 10,
    color: '#666',
  },
  actions: {
    flexDirection: 'row',
  },
});
