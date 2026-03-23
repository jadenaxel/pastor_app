import { Feather } from '@expo/vector-icons';
import { startTransition, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppShell, PageSection, SectionHeading, appText } from '@/components/app-shell';
import { palette } from '@/constants/app-theme';
import { activities, preachers } from '@/constants/mock-data';

const monthNames = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

const dayNames = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];

function pad(value: number) {
  return value.toString().padStart(2, '0');
}

function toKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function sameMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

function buildCalendar(month: Date) {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(firstDay);
  start.setDate(firstDay.getDate() - firstDay.getDay());

  return Array.from({ length: 42 }, (_, index) => {
    const cell = new Date(start);
    cell.setDate(start.getDate() + index);
    return cell;
  });
}

export default function ActivitiesScreen() {
  const now = new Date();
  const [displayMonth, setDisplayMonth] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(toKey(now));

  const calendarDays = buildCalendar(displayMonth);
  const selectedActivity =
    activities.find((activity) => activity.date === selectedDate) ?? null;
  const selectedSpeaker =
    preachers.find((preacher) => preacher.id === selectedActivity?.speakerId) ?? null;
  const visibleMonthActivities = activities.filter((activity) => {
    const activityDate = new Date(`${activity.date}T12:00:00`);
    return sameMonth(activityDate, displayMonth);
  });

  return (
    <AppShell activeRoute="/actividades">
      <PageSection style={styles.pageIntro}>
        <SectionHeading
          title="Actividades"
          description="Calendario mensual para organizar eventos, predicaciones y solicitudes pendientes."
        />
      </PageSection>

      <PageSection style={styles.calendarLayout}>
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            <View style={styles.calendarActions}>
              <Pressable
                onPress={() => {
                  startTransition(() => {
                    setDisplayMonth(
                      new Date(displayMonth.getFullYear(), displayMonth.getMonth() - 1, 1)
                    );
                  });
                }}
                style={styles.calendarArrow}>
                <Feather name="chevron-left" size={22} color={palette.text} />
              </Pressable>

              <Pressable
                onPress={() => {
                  startTransition(() => {
                    setDisplayMonth(
                      new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1, 1)
                    );
                  });
                }}
                style={styles.calendarArrow}>
                <Feather name="chevron-right" size={22} color={palette.text} />
              </Pressable>
            </View>

            <Text style={styles.monthTitle}>
              {monthNames[displayMonth.getMonth()]} de {displayMonth.getFullYear()}
            </Text>
          </View>

          <View style={styles.calendarGrid}>
            {dayNames.map((day) => (
              <View key={day} style={styles.weekdayCell}>
                <Text style={styles.weekdayText}>{day}</Text>
              </View>
            ))}

            {calendarDays.map((day) => {
              const key = toKey(day);
              const inMonth = sameMonth(day, displayMonth);
              const hasActivity = activities.some((activity) => activity.date === key);
              const isSelected = key === selectedDate;
              const isToday = key === toKey(now);

              return (
                <Pressable
                  key={key}
                  onPress={() => setSelectedDate(key)}
                  style={[
                    styles.dayCell,
                    !inMonth && styles.dayCellMuted,
                    isSelected && styles.dayCellSelected,
                    isToday && !isSelected && styles.dayCellToday,
                  ]}>
                  <Text
                    style={[
                      styles.dayText,
                      !inMonth && styles.dayTextMuted,
                      isSelected && styles.dayTextSelected,
                    ]}>
                    {day.getDate()}
                  </Text>

                  {hasActivity ? <View style={[styles.dayDot, isSelected && styles.dayDotSelected]} /> : null}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailTitle}>Selecciona una actividad</Text>

          {selectedActivity ? (
            <View style={styles.detailContent}>
              <View style={styles.detailGroup}>
                <Text style={styles.detailLabel}>Tipo</Text>
                <Text style={styles.detailValue}>{selectedActivity.type}</Text>
              </View>
              <View style={styles.detailGroup}>
                <Text style={styles.detailLabel}>Asociacion</Text>
                <Text style={styles.detailValue}>{selectedActivity.association}</Text>
              </View>
              <View style={styles.detailGroup}>
                <Text style={styles.detailLabel}>Local</Text>
                <Text style={styles.detailValue}>{selectedActivity.place}</Text>
              </View>
              <View style={styles.detailGroup}>
                <Text style={styles.detailLabel}>Predicador</Text>
                <Text style={styles.detailValue}>{selectedSpeaker?.name ?? 'Sin asignar'}</Text>
              </View>
              <View style={styles.detailGroup}>
                <Text style={styles.detailLabel}>Descripcion</Text>
                <Text style={styles.detailDescription}>{selectedActivity.description}</Text>
              </View>

              <View style={styles.detailFooter}>
                <Text style={styles.detailDate}>
                  {selectedActivity.date} · {selectedActivity.time}
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.emptyDetail}>
              <Text style={styles.emptyDetailText}>
                Selecciona un dia con actividad para ver todos los detalles.
              </Text>
            </View>
          )}
        </View>
      </PageSection>

      <PageSection style={styles.upcomingSection}>
        <SectionHeading
          title="Actividades del mes"
          description="Vista rapida de los eventos que ya tienen fecha o predicador asignado."
        />

        <View style={styles.upcomingList}>
          {visibleMonthActivities.map((activity) => (
            <View key={activity.id} style={styles.upcomingCard}>
              <View style={styles.upcomingDate}>
                <Text style={styles.upcomingDay}>
                  {activity.date.split('-')[2]}
                </Text>
                <Text style={styles.upcomingMonth}>mar</Text>
              </View>

              <View style={styles.upcomingText}>
                <Text style={styles.upcomingTitle}>{activity.title}</Text>
                <Text style={styles.upcomingMeta}>
                  {activity.place} · {activity.time}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </PageSection>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  pageIntro: {
    paddingTop: 44,
  },
  calendarLayout: {
    paddingTop: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
  },
  calendarCard: {
    flex: 1.6,
    minWidth: 320,
    padding: 20,
    borderRadius: 30,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  calendarHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  calendarActions: {
    position: 'absolute',
    left: 0,
    top: 0,
    flexDirection: 'row',
    gap: 10,
  },
  calendarArrow: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.surfaceMuted,
  },
  monthTitle: {
    ...appText('700'),
    fontSize: 24,
    color: palette.textSoft,
    textTransform: 'capitalize',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: palette.border,
  },
  weekdayCell: {
    width: '14.2857%',
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#FBFCFF',
  },
  weekdayText: {
    ...appText('700'),
    fontSize: 14,
    color: palette.textSoft,
  },
  dayCell: {
    width: '14.2857%',
    minHeight: 96,
    padding: 10,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    gap: 10,
  },
  dayCellMuted: {
    backgroundColor: '#FCFDFF',
  },
  dayCellSelected: {
    backgroundColor: '#FFF7D7',
  },
  dayCellToday: {
    backgroundColor: '#EEF4FF',
  },
  dayText: {
    ...appText('600'),
    fontSize: 16,
    color: palette.textSoft,
  },
  dayTextMuted: {
    color: '#CAD3E3',
  },
  dayTextSelected: {
    color: palette.text,
  },
  dayDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: palette.primary,
  },
  dayDotSelected: {
    backgroundColor: palette.warning,
  },
  detailCard: {
    flex: 1,
    minWidth: 280,
    padding: 28,
    borderRadius: 30,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    gap: 20,
  },
  detailTitle: {
    ...appText('800'),
    fontSize: 24,
    color: palette.text,
  },
  detailContent: {
    gap: 18,
  },
  detailGroup: {
    gap: 6,
  },
  detailLabel: {
    ...appText('600'),
    fontSize: 15,
    color: palette.textMuted,
  },
  detailValue: {
    ...appText('700'),
    fontSize: 17,
    color: palette.text,
  },
  detailDescription: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 25,
    color: palette.textMuted,
  },
  detailFooter: {
    marginTop: 6,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: palette.border,
  },
  detailDate: {
    ...appText('700'),
    fontSize: 15,
    color: palette.primaryDark,
  },
  emptyDetail: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  emptyDetailText: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 25,
    color: palette.textMuted,
  },
  upcomingSection: {
    paddingTop: 42,
  },
  upcomingList: {
    gap: 14,
  },
  upcomingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 18,
    borderRadius: 22,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  upcomingDate: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.surfaceMuted,
  },
  upcomingDay: {
    ...appText('800'),
    fontSize: 24,
    color: palette.primaryDark,
  },
  upcomingMonth: {
    ...appText('700'),
    fontSize: 13,
    color: palette.textSoft,
    textTransform: 'uppercase',
  },
  upcomingText: {
    flex: 1,
    gap: 4,
  },
  upcomingTitle: {
    ...appText('700'),
    fontSize: 18,
    color: palette.text,
  },
  upcomingMeta: {
    ...appText('500'),
    fontSize: 15,
    color: palette.textMuted,
  },
});
