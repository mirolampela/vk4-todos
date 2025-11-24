import React from 'react';
import { StyleSheet, FlatList } from 'react-native';
import { Task } from '../App';
import SingleTask from './SingleTask';

export default function TaskList({ tasks, onToggle }: { tasks: Task[]; onToggle: (id: string) => void }) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <SingleTask task={item} onToggle={onToggle} />
      )}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
});