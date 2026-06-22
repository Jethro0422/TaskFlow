import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function HomeScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.log(error.message);
      return;
    }

    setTasks(data || []);
  }

  async function addTask() {
    if (!task.trim()) return;

    const { error } = await supabase.from('tasks').insert([
      {
        title: task,
        completed: false,
      },
    ]);

    if (error) {
      console.log(error.message);
      return;
    }

    setTask('');
    loadTasks();
  }

  async function toggleTask(item: Task) {
    const { error } = await supabase
      .from('tasks')
      .update({
        completed: !item.completed,
      })
      .eq('id', item.id);

    if (error) {
      console.log(error.message);
      return;
    }

    loadTasks();
  }

  async function deleteTask(id: string) {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.log(error.message);
      return;
    }

    loadTasks();
  }

  function confirmDelete(id: string) {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTask(id),
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>TaskFlow</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Task"
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={addTask}
        >
          <MaterialIcons
            name="add"
            size={24}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {tasks.map((item) => (
          <View key={item.id} style={styles.taskRow}>
            <TouchableOpacity
              onPress={() => toggleTask(item)}
            >
              <MaterialIcons
                name={
                  item.completed
                    ? 'check-box'
                    : 'check-box-outline-blank'
                }
                size={24}
                color="#2E5BBA"
              />
            </TouchableOpacity>

            <Text
              style={[
                styles.taskText,
                item.completed && styles.completedTask,
              ]}
            >
              {item.title}
            </Text>

            <TouchableOpacity
              onPress={() => confirmDelete(item.id)}
            >
              <MaterialIcons
                name="delete"
                size={22}
                color="red"
              />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1F2A44',
  },

  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginRight: 10,
  },

  addButton: {
    backgroundColor: '#2E5BBA',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  taskText: {
    flex: 1,
    fontSize: 16,
  },

  completedTask: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});