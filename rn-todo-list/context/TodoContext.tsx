import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Todo } from "@/types";
import {
  getTodos,
  addTodo as apiAddTodo,
  toggleTodo as apiToggleTodo,
  updateTodoText as apiUpdateTodoText,
  deleteTodo as apiDeleteTodo,
} from "@/services/api";

const TODOS_STORAGE_KEY = "@todo_items_cache";

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  fetchTodos: (isRefresh?: boolean) => Promise<void>;
  addTodo: (text: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  clearAll: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const persistTodos = async (items: Todo[]) => {
    try {
      await AsyncStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTodos = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const data = await getTodos();
      setTodos(data);
      await persistTodos(data);
    } catch (err) {
      setError("Немає з'єднання з json-server. Працює локальний режим.");
      try {
        const cached = await AsyncStorage.getItem(TODOS_STORAGE_KEY);
        if (cached) {
          setTodos(JSON.parse(cached));
        }
      } catch (storageErr) {
        console.error(storageErr);
      }
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (text: string) => {
    try {
      const created = await apiAddTodo(text);
      const updated = [...todos, created];
      setTodos(updated);
      await persistTodos(updated);
    } catch {
      const localTodo: Todo = {
        id: Date.now().toString(),
        text,
        completed: false,
        createdAt: Date.now(),
      };
      const updated = [...todos, localTodo];
      setTodos(updated);
      await persistTodos(updated);
    }
  };

  const toggleTodo = async (id: string) => {
    const target = todos.find((t) => t.id === id);
    if (!target) return;

    const nextCompleted = !target.completed;
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: nextCompleted } : t,
    );
    setTodos(updated);
    await persistTodos(updated);

    try {
      await apiToggleTodo(id, nextCompleted);
    } catch (err) {
      console.error(err);
    }
  };

  const editTodo = async (id: string, text: string) => {
    const updated = todos.map((t) => (t.id === id ? { ...t, text } : t));
    setTodos(updated);
    await persistTodos(updated);

    try {
      await apiUpdateTodoText(id, text);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id: string) => {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    await persistTodos(updated);

    try {
      await apiDeleteTodo(id);
    } catch (err) {
      console.error(err);
    }
  };

  const clearCompleted = async () => {
    const completedItems = todos.filter((t) => t.completed);
    const remaining = todos.filter((t) => !t.completed);
    setTodos(remaining);
    await persistTodos(remaining);

    try {
      await Promise.all(completedItems.map((item) => apiDeleteTodo(item.id)));
    } catch (err) {
      console.error(err);
    }
  };

  const clearAll = async () => {
    const currentItems = [...todos];
    setTodos([]);
    await persistTodos([]);

    try {
      await Promise.all(currentItems.map((item) => apiDeleteTodo(item.id)));
    } catch (err) {
      console.error(err);
      Alert.alert("Інфо", "Локальний список очищено.");
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        refreshing,
        error,
        fetchTodos,
        addTodo,
        toggleTodo,
        editTodo,
        deleteTodo,
        clearCompleted,
        clearAll,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within TodoProvider");
  }
  return context;
}
