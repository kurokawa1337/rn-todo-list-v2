import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { useTodos } from "@/context/TodoContext";

export default function SettingsScreen() {
  const { isDarkMode, colors, toggleTheme } = useTheme();
  const { todos, clearCompleted, clearAll } = useTodos();

  const completedCount = todos.filter((t) => t.completed).length;

  const handleClearCompleted = () => {
    if (completedCount === 0) {
      Alert.alert("Інформація", "Немає виконаних завдань для очищення.");
      return;
    }

    Alert.alert(
      "Очистити виконані",
      `Видалити всі виконані завдання (${completedCount} шт.)?`,
      [
        { text: "Скасувати", style: "cancel" },
        {
          text: "Видалити",
          style: "destructive",
          onPress: () => clearCompleted(),
        },
      ],
    );
  };

  const handleClearAll = () => {
    if (todos.length === 0) {
      Alert.alert("Інформація", "Список завдань вже порожній.");
      return;
    }

    Alert.alert(
      "Видалити всі завдання",
      "Ви впевнені, що хочете повністю очистити список завдань?",
      [
        { text: "Скасувати", style: "cancel" },
        {
          text: "Очистити все",
          style: "destructive",
          onPress: () => clearAll(),
        },
      ],
    );
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Налаштування
          </Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Зовнішній вигляд та керування даними
          </Text>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            ОФОРМЛЕННЯ
          </Text>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons
                name={isDarkMode ? "moon" : "sunny"}
                size={22}
                color={colors.primary}
              />
              <Text style={[styles.rowLabel, { color: colors.text }]}>
                {isDarkMode ? "Темна тема" : "Світла тема"}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: "#cbd5e1", true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            КЕРУВАННЯ ЗАВДАННЯМИ
          </Text>

          <TouchableOpacity
            style={[
              styles.actionButton,
              {
                backgroundColor: colors.surfaceSecondary,
                borderColor: colors.border,
              },
            ]}
            onPress={handleClearCompleted}
            activeOpacity={0.75}
          >
            <Ionicons
              name="checkmark-done-outline"
              size={20}
              color={colors.primary}
            />
            <Text style={[styles.actionText, { color: colors.text }]}>
              Очистити виконані завдання ({completedCount})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionButton,
              styles.dangerButton,
              {
                backgroundColor: colors.dangerBg,
                borderColor: colors.danger,
              },
            ]}
            onPress={handleClearAll}
            activeOpacity={0.75}
          >
            <Ionicons name="trash-outline" size={20} color={colors.danger} />
            <Text style={[styles.actionText, { color: colors.danger }]}>
              Видалити всі завдання ({todos.length})
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            ПРО ДОДАТОК
          </Text>
          <View style={styles.aboutRow}>
            <Text style={[styles.aboutLabel, { color: colors.text }]}>
              Todo App (Expo Router + AsyncStorage)
            </Text>
            <Text style={[styles.aboutVersion, { color: colors.textMuted }]}>
              v2.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  sectionCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  dangerButton: {
    marginBottom: 0,
  },
  actionText: {
    fontSize: 15,
    fontWeight: "600",
  },
  aboutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  aboutLabel: {
    fontSize: 15,
    fontWeight: "500",
  },
  aboutVersion: {
    fontSize: 14,
    fontWeight: "600",
  },
});
