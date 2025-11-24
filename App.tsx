import React, { useState, useEffect } from 'react';
import { PaperProvider } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppBarComponent from './components/AppBarComponent';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';

export interface Task {
  id: string;
  text: string;
  done: boolean;
}

const STORAGE_KEY = '@tasks';

export default function App() {

  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Error while loading tasks', error);
    }
  };

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error while saving tasks', error);
    }
  };

  const addTask = (text: string) => {
    setTasks(prev => [
      ...prev,
      { id: Date.now().toString(), text, done: false },
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <AppBarComponent />

        <View style={styles.content}>
          <AddTask onAddTask={addTask} />
          <TaskList tasks={tasks} onToggle={toggleTask} />
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 16,
  },
});
