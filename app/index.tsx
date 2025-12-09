import { Stack } from "expo-router";
import {
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
  AppState,
  Button,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ExtensionStorage } from "@bacons/apple-targets";

// Initialize storage with your group ID
const storage = new ExtensionStorage("group.codewithbeto.todo");
const STORAGE_KEY = "widget_todos";
interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

const initialTodos: Todo[] = [
  {
    id: "1",
    title: "Buy groceries",
    completed: false,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Buy groceries",
    completed: true,
    createdAt: new Date(),
  },
];

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    // use background
    AppState.addEventListener("change", (status) => {
      if (status === "background") {
        ExtensionStorage.reloadWidget();
        console.log("reload widget");
      }
    });
  }, []);

  const handleAddTodo = (title: string) => {
    const newTodos = [
      ...todos,
      {
        id: Math.random().toString(36).substring(2, 15),
        title,
        completed: false,
        createdAt: new Date(),
      },
    ];
    setTodos(newTodos);
    storage.set(STORAGE_KEY, newTodos);
  };

  const handleDeleteTodo = (id: string) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
    storage.set(STORAGE_KEY, newTodos);
  };

  const handleToggleTodo = (id: string) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
    storage.set(STORAGE_KEY, newTodos);
  };

  const cleanWidgetData = () => {
    storage.set(STORAGE_KEY, []);
    setTodos([]);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Your To Do",
          headerLargeTitle: true,
          headerStyle: { backgroundColor: "transparent" },
        }}
      />
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, gap: 10 }}
        contentInsetAdjustmentBehavior="automatic"
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onDelete={handleDeleteTodo}
            onToggle={handleToggleTodo}
          />
        )}
        ListHeaderComponent={<TodoInput onAddTodo={handleAddTodo} />}
        ListFooterComponent={<TodoFooter todos={todos} />}
      />
      <Button title="Clean widget data" onPress={cleanWidgetData} />
    </>
  );
}

function TodoInput({ onAddTodo }: { onAddTodo: (title: string) => void }) {
  const [text, setText] = useState("");
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 10,
      }}
    >
      <TextInput
        placeholder="Add a new todo"
        style={{
          flexGrow: 1,
          borderBottomWidth: 2,
          borderBottomColor: "gray",
          padding: 10,
          fontSize: 16,
          fontWeight: "semibold",
        }}
        onSubmitEditing={() => {
          if (text.trim() === "") return;
          onAddTodo(text);
          setText("");
        }}
        value={text}
        onChangeText={setText}
      />
      <Pressable
        style={{ backgroundColor: "black", padding: 10, borderRadius: 10 }}
        onPress={() => {
          if (text.trim() === "") return;
          onAddTodo(text);
          setText("");
        }}
      >
        <Ionicons name="add" size={20} color="white" />
      </Pressable>
    </View>
  );
}

function TodoFooter({ todos }: { todos: Todo[] }) {
  return (
    <View style={{ gap: 10, paddingTop: 20 }}>
      <Text style={{ fontSize: 16, fontWeight: "semibold" }}>
        Your remaining todos: {todos.filter((todo) => !todo.completed).length}
      </Text>
      <Text style={{ fontStyle: "italic", color: "gray", fontSize: 16 }}>
        {`"Doing what you love is the cornerstone of having abundance in your life." - Wayne Dyer`}
      </Text>
    </View>
  );
}

function TodoItem({
  item,
  onDelete,
  onToggle,
}: {
  item: Todo;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  return (
    <Pressable
      onPress={() => {
        onToggle(item.id);
      }}
      style={{
        padding: 10,
        borderWidth: 1,
        borderColor: "lightgray",
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View
          style={{
            width: 20,
            height: 20,
            borderWidth: 1,
            borderColor: "lightgray",
            backgroundColor: item.completed ? "gray" : undefined,
          }}
        >
          {item.completed && (
            <Ionicons name="checkmark-sharp" size={20} color="white" />
          )}
        </View>
      </View>
      <Text
        style={{
          fontSize: 16,
          fontWeight: "semibold",
          textDecorationLine: item.completed ? "line-through" : "none",
          opacity: item.completed ? 0.5 : 1,
        }}
      >
        {item.title}
      </Text>

      <Pressable
        onPress={() => {
          onDelete(item.id);
        }}
        style={{ marginLeft: "auto" }}
      >
        <Ionicons name="trash" size={20} color="gray" />
      </Pressable>
    </Pressable>
  );
}
