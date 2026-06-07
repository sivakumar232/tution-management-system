import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  Dimensions,
  Alert
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function App() {
  // Mock State for interactivity
  const [markedClasses, setMarkedClasses] = useState({});
  const [notificationsCount, setNotificationsCount] = useState(3);

  // Today's classes mock data
  const initialClasses = [
    { id: '1', subject: 'Mathematics', grade: 'Grade 10', time: '04:00 PM - 05:00 PM', students: 8, room: 'Room A' },
    { id: '2', subject: 'Physics', grade: 'Grade 12', time: '05:30 PM - 06:30 PM', students: 5, room: 'Room B' },
    { id: '3', subject: 'Chemistry', grade: 'Grade 11', time: '07:00 PM - 08:00 PM', students: 6, room: 'Room A' },
  ];

  const handleMarkAttendance = (classId, subject) => {
    setMarkedClasses(prev => ({
      ...prev,
      [classId]: !prev[classId]
    }));
    
    const isMarked = !markedClasses[classId];
    Alert.alert(
      isMarked ? "Attendance Started" : "Attendance Cancelled",
      isMarked 
        ? `You can now mark attendance for the ${subject} class.` 
        : `Attendance session for ${subject} has been closed.`,
      [{ text: "OK" }]
    );
  };

  const handleQuickAction = (actionName) => {
    Alert.alert("Quick Action Triggered", `You tapped on "${actionName}". This feature will open the ${actionName} form.`, [{ text: "Awesome" }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      
      {/* HEADER SECTION */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SK</Text>
          </View>
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userNameText}>Sivakumar</Text>
          </View>
        </View>
        
        <TouchableOpacity 
          style={styles.notificationButton} 
          onPress={() => {
            setNotificationsCount(0);
            Alert.alert("Notifications Cleared", "You have read all current notifications.", [{ text: "OK" }]);
          }}
        >
          <Feather name="bell" size={22} color="#F8FAFC" />
          {notificationsCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationsCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* MONTHLY SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>June Overview</Text>
            <MaterialCommunityIcons name="calendar-month-outline" size={20} color="#94A3B8" />
          </View>
          
          <View style={styles.earningsContainer}>
            <View>
              <Text style={styles.earningsLabel}>Collected Fees</Text>
              <Text style={styles.earningsValue}>₹45,200</Text>
            </View>
            <View style={styles.divider} />
            <View>
              <Text style={styles.pendingLabel}>Pending Fees</Text>
              <Text style={styles.pendingValue}>₹12,800</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '78%' }]} />
            </View>
            <Text style={styles.progressText}>78% target achieved</Text>
          </View>
        </View>

        {/* QUICK STATS GRID */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: 'rgba(99, 102, 241, 0.15)' }]}>
              <Ionicons name="people" size={20} color="#6366F1" />
            </View>
            <Text style={styles.statNumber}>38</Text>
            <Text style={styles.statLabel}>Total Students</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <MaterialCommunityIcons name="book-open-variant" size={20} color="#10B981" />
            </View>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Active Batches</Text>
          </View>
        </View>

        {/* QUICK ACTIONS SECTION */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionItem} onPress={() => handleQuickAction("Add Student")}>
            <View style={[styles.actionIconContainer, { backgroundColor: '#4F46E5' }]}>
              <Feather name="user-plus" size={20} color="#FFF" />
            </View>
            <Text style={styles.actionLabel}>Add Student</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={() => handleQuickAction("Collect Fee")}>
            <View style={[styles.actionIconContainer, { backgroundColor: '#10B981' }]}>
              <MaterialCommunityIcons name="cash-register" size={20} color="#FFF" />
            </View>
            <Text style={styles.actionLabel}>Collect Fee</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={() => handleQuickAction("Schedule Class")}>
            <View style={[styles.actionIconContainer, { backgroundColor: '#F59E0B' }]}>
              <Feather name="calendar" size={20} color="#FFF" />
            </View>
            <Text style={styles.actionLabel}>New Class</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem} onPress={() => handleQuickAction("Reports")}>
            <View style={[styles.actionIconContainer, { backgroundColor: '#EC4899' }]}>
              <Feather name="bar-chart-2" size={20} color="#FFF" />
            </View>
            <Text style={styles.actionLabel}>Reports</Text>
          </TouchableOpacity>
        </View>

        {/* TODAY'S SCHEDULE SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          <Text style={styles.sectionSubtitle}>{initialClasses.length} Classes</Text>
        </View>

        {initialClasses.map((item) => {
          const isMarked = markedClasses[item.id];
          return (
            <View key={item.id} style={styles.classCard}>
              <View style={styles.classCardHeader}>
                <View>
                  <Text style={styles.classSubject}>{item.subject}</Text>
                  <Text style={styles.classGrade}>{item.grade} • {item.room}</Text>
                </View>
                <TouchableOpacity 
                  style={[
                    styles.attendanceButton,
                    isMarked && styles.attendanceButtonActive
                  ]}
                  onPress={() => handleMarkAttendance(item.id, item.subject)}
                >
                  <Text style={[
                    styles.attendanceButtonText,
                    isMarked && styles.attendanceButtonTextActive
                  ]}>
                    {isMarked ? 'Started' : 'Mark Attendance'}
                  </Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.classCardFooter}>
                <View style={styles.footerInfoItem}>
                  <Feather name="clock" size={14} color="#94A3B8" />
                  <Text style={styles.footerInfoText}>{item.time}</Text>
                </View>
                <View style={styles.footerInfoItem}>
                  <Feather name="users" size={14} color="#94A3B8" />
                  <Text style={styles.footerInfoText}>{item.students} Students</Text>
                </View>
              </View>
            </View>
          );
        })}

        {/* BOTTOM DECORATIVE SPACING */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A', // Slate 900
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6366F1', // Indigo 500
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#4F46E5',
  },
  avatarText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  welcomeContainer: {
    marginLeft: 12,
  },
  welcomeText: {
    color: '#94A3B8', // Slate 400
    fontSize: 12,
  },
  userNameText: {
    color: '#F8FAFC', // Slate 50
    fontSize: 16,
    fontWeight: '700',
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E293B', // Slate 800
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#EF4444', // Red 500
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#1E293B',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  scrollContainer: {
    padding: 20,
  },
  summaryCard: {
    backgroundColor: '#1E293B', // Slate 800
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '600',
  },
  earningsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#334155',
  },
  earningsLabel: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 4,
  },
  earningsValue: {
    color: '#10B981', // Emerald 500
    fontSize: 22,
    fontWeight: '800',
  },
  pendingLabel: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 4,
  },
  pendingValue: {
    color: '#F59E0B', // Amber 500
    fontSize: 22,
    fontWeight: '800',
  },
  progressContainer: {
    marginTop: 4,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#334155',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6366F1', // Indigo 500
    borderRadius: 3,
  },
  progressText: {
    color: '#94A3B8',
    fontSize: 11,
    textAlign: 'right',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    width: (width - 52) / 2,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statNumber: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 12,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  actionItem: {
    alignItems: 'center',
    width: (width - 40) / 4,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  actionLabel: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionSubtitle: {
    color: '#6366F1',
    fontSize: 12,
    fontWeight: '600',
  },
  classCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  classCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingBottom: 12,
    marginBottom: 12,
  },
  classSubject: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
  },
  classGrade: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  attendanceButton: {
    backgroundColor: '#334155',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  attendanceButtonActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderWidth: 1,
    borderColor: '#10B981',
  },
  attendanceButtonText: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '600',
  },
  attendanceButtonTextActive: {
    color: '#10B981',
  },
  classCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerInfoText: {
    color: '#94A3B8',
    fontSize: 11,
    marginLeft: 6,
  },
});
