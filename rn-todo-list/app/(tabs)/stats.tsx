import { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/context/ThemeContext";
import { useTodos } from "@/context/TodoContext";

export default function StatsScreen() {
  const { colors } = useTheme();
  const { todos } = useTodos();

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, active, completed, progress };
  }, [todos]);

  const cards = [
    {
      id: "total",
      label: "Всього завдань",
      value: stats.total.toString(),
      icon: "list-circle-outline" as const,
      accent: colors.primary,
    },
    {
      id: "active",
      label: "Активні",
      value: stats.active.toString(),
      icon: "time-outline" as const,
      accent: "#f59e0b",
    },
    {
      id: "completed",
      label: "Виконані",
      value: stats.completed.toString(),
      icon: "checkmark-circle-outline" as const,
      accent: colors.success,
    },
    {
      id: "progress",
      label: "Прогрес",
      value: `${stats.progress}%`,
      icon: "trending-up-outline" as const,
      accent: colors.primary,
    },
  ];

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Статистика продуктивності
          </Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Аналітика виконання ваших завдань
          </Text>
        </View>

        <View style={styles.grid}>
          {cards.map((item) => (
            <View
              key={item.id}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.iconBadge,
                  { backgroundColor: `${item.accent}20` },
                ]}
              >
                <Ionicons name={item.icon} size={26} color={item.accent} />
              </View>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {item.value}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>
                {item.label}
              </Text>
            </View>
          ))}
        </View>

        <View
          style={[
            styles.progressCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle, { color: colors.text }]}>
              Загальний прогрес
            </Text>
            <Text style={[styles.progressPercent, { color: colors.primary }]}>
              {stats.progress}%
            </Text>
          </View>
          <View
            style={[
              styles.progressTrack,
              { backgroundColor: colors.surfaceSecondary },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.success,
                  width: `${stats.progress}%`,
                },
              ]}
            />
          </View>
          <Text style={[styles.progressHint, { color: colors.textMuted }]}>
            {stats.total === 0
              ? "Додайте завдання на головній вкладці"
              : `Виконано ${stats.completed} із ${stats.total} запланованих справ`}
          </Text>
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
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: "48%",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    alignItems: "flex-start",
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statValue: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: "500",
  },
  progressCard: {
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: "700",
  },
  progressTrack: {
    height: 10,
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 10,
  },
  progressFill: {
    height: "100%",
    borderRadius: 6,
  },
  progressHint: {
    fontSize: 13,
  },
});
