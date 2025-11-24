import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { TextInput, Button } from 'react-native-paper'

export default function AddTask({ onAddTask }: { onAddTask: (text: string) => void }) {
    const [input, setInput] = useState('');

    const addTask = () => {
        if (input.trim()) {
            onAddTask(input.trim());
            setInput('');
        }
    };

    return (
        <View style={styles.container}>
           <TextInput
            label="Enter task"
            value={input}
            onChangeText={setInput}
            style={styles.input}
            mode="outlined"
            />
            <Button onPress={addTask}>
                Save
            </Button> 
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    input: {
        flex: 1,
        marginBottom: 8,
    },
});