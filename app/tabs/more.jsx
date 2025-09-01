import { LinearGradient } from 'expo-linear-gradient';
import { 
  Calendar,
  FileText,
  Users,
  Target,
  Mic,
  Clock,
  Briefcase,
  Newspaper,
  TrendingUp,
  Shield,
  ChevronRight
} from 'lucide-react-native';
import React from 'react';
import { 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  ScrollView 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MoreScreen() {
  const features = [
    {
      category: 'Study Tools',
      items: [
        { icon: Calendar, title: 'Schedule Planner', subtitle: 'Organize your study time', color: '#667eea' },
        { icon: Target, title: 'Exam Mode', subtitle: 'Focus mode for studying', color: '#ef4444' },
        { icon: Mic, title: 'Lecture Recording', subtitle: 'Record and summarize lectures', color: '#10b981' },
        { icon: Clock, title: 'Attendance Tracker', subtitle: 'Monitor your attendance', color: '#f59e0b' },
      ]
    },
    {
      category: 'Collaboration',
      items: [
        { icon: Users, title: 'Study Groups', subtitle: 'Join collaborative sessions', color: '#8b5cf6' },
        { icon: Briefcase, title: 'Group Projects', subtitle: 'Manage team assignments', color: '#06b6d4' },
      ]
    },
    {
      category: 'Career & Growth',
      items: [
        { icon: FileText, title: 'Resume Builder', subtitle: 'Create professional resumes', color: '#059669' },
        { icon: TrendingUp, title: 'Future Predictor', subtitle: 'Career pathway insights', color: '#dc2626' },
        { icon: Newspaper, title: 'Campus News', subtitle: 'Latest events and updates', color: '#7c3aed' },
      ]
    },
    {
      category: 'Emergency',
      items: [
        { icon: Shield, title: 'Emergency Help', subtitle: 'Last-minute study assistance', color: '#ea580c' },
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.header}
        >
          <Text style={styles.headerTitle}>More Features</Text>
          <Text style={styles.headerSubtitle}>Explore all Study Genius AI tools</Text>
        </LinearGradient>

        {/* Features */}
        <View style={styles.content}>
          {features.map((category, categoryIndex) => (
            <View key={categoryIndex} style={styles.categorySection}>
              <Text style={styles.categoryTitle}>{category.category}</Text>
              <View style={styles.categoryItems}>
                {category.items.map((item, itemIndex) => {
                  const IconComponent = item.icon;
                  return (
                    <TouchableOpacity key={itemIndex} style={styles.featureCard}>
                      <View style={styles.featureLeft}>
                        <View style={[styles.featureIcon, { backgroundColor: `${item.color}20` }]}>
                          <IconComponent size={24} color={item.color} />
                        </View>
                        <View style={styles.featureText}>
                          <Text style={styles.featureTitle}>{item.title}</Text>
                          <Text style={styles.featureSubtitle}>{item.subtitle}</Text>
                        </View>
                      </View>
                      <ChevronRight size={20} color="#999" />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}

          {/* Coming Soon */}
          <View style={styles.comingSoonSection}>
            <Text style={styles.comingSoonTitle}>Coming Soon</Text>
            <View style={styles.comingSoonCard}>
              <Text style={styles.comingSoonText}>
                🚀 AI-Powered Study Recommendations
              </Text>
              <Text style={styles.comingSoonDescription}>
                Get personalized study plans based on your performance and goals
              </Text>
            </View>
            <View style={styles.comingSoonCard}>
              <Text style={styles.comingSoonText}>
                📱 Mobile Notifications
              </Text>
              <Text style={styles.comingSoonDescription}>
                Smart reminders for assignments, exams, and study sessions
              </Text>
            </View>
            <View style={styles.comingSoonCard}>
              <Text style={styles.comingSoonText}>
                🌐 Offline Mode
              </Text>
              <Text style={styles.comingSoonDescription}>
                Access your study materials even without internet connection
              </Text>
            </View>
          </View>

          {/* About */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutTitle}>About Study Genius AI</Text>
            <Text style={styles.aboutText}>
              Study Genius AI is your comprehensive study companion, designed to help students 
              excel in their academic journey. Created by PAO Dev, our platform combines 
              artificial intelligence with proven study methodologies to boost your performance.
            </Text>
            <View style={styles.aboutStats}>
              <View style={styles.aboutStat}>
                <Text style={styles.aboutStatValue}>10,000+</Text>
                <Text style={styles.aboutStatLabel}>Students</Text>
              </View>
              <View style={styles.aboutStat}>
                <Text style={styles.aboutStatValue}>95%</Text>
                <Text style={styles.aboutStatLabel}>Success Rate</Text>
              </View>
              <View style={styles.aboutStat}>
                <Text style={styles.aboutStatValue}>4.8★</Text>
                <Text style={styles.aboutStatLabel}>Rating</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  categoryItems: {
    gap: 12,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  featureLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  featureSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  comingSoonSection: {
    marginBottom: 32,
  },
  comingSoonTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  comingSoonCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  comingSoonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  comingSoonDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  aboutSection: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  aboutText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
  },
  aboutStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  aboutStat: {
    alignItems: 'center',
  },
  aboutStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 4,
  },
  aboutStatLabel: {
    fontSize: 14,
    color: '#666',
  },
});