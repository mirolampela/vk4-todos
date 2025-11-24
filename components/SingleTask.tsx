import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { List } from 'react-native-paper';
import { Task } from '../App';

export default function TaskItem({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  return (
    <List.Item
      title={task.text}
      titleStyle={task.done ? styles.completedText : styles.normalText}
      onPress={() => onToggle(task.id)}
    />
  );
}

const styles = StyleSheet.create({
  normalText: {
    fontSize: 16,
  },
  completedText: {
    fontSize: 16,
    textDecorationLine: 'line-through',
    color: '#888',
  },
});