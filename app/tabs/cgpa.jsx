import { LinearGradient } from 'expo-linear-gradient';
import { Plus, TrendingUp, Target, Calendar } from 'lucide-react-native';
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View, 
  ScrollView, 
  Dimensions,
  Modal,
  TextInput,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function CGPAScreen() {
  const [semesters, setSemesters] = useState([
    {
      id: '1',
      name: 'Semester 1',
      gpa: 3.8,
      credits: 18,
      subjects: [
        { id: '1', name: 'Mathematics I', grade: 'A', credits: 4, points: 4.0 },
        { id: '2', name: 'Physics', grade: 'A-', credits: 3, points: 3.7 },
        { id: '3', name: 'Programming', grade: 'A+', credits: 4, points: 4.0 },
      ]
    },
    {
      id: '2',
      name: 'Semester 2',
      gpa: 3.6,
      credits: 16,
      subjects: [
        { id: '4', name: 'Mathematics II', grade: 'B+', credits: 4, points: 3.3 },
        { id: '5', name: 'Data Structures', grade: 'A', credits: 4, points: 4.0 },
        { id: '6', name: 'Digital Logic', grade: 'A-', credits: 3, points: 3.7 },
      ]
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSemesterName, setNewSemesterName] = useState('');

  const calculateOverallCGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    
    semesters.forEach(semester => {
      semester.subjects.forEach(subject => {
        totalPoints += subject.points * subject.credits;
        totalCredits += subject.credits;
      });
    });
    
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  const addSemester = () => {
    if (!newSemesterName.trim()) {
      Alert.alert('Error', 'Please enter a semester name');
      return;
    }

    const newSemester = {
      id: Date.now().toString(),
      name: newSemesterName,
      gpa: 0,
      credits: 0,
      subjects: []
    };

    setSemesters([...semesters, newSemester]);
    setNewSemesterName('');
    setShowAddModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.header}
        >
          <Text style={styles.headerTitle}>CGPA Tracker</Text>
          <Text style={styles.headerSubtitle}>Monitor your academic progress</Text>
        </LinearGradient>

        {/* Overall Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.mainStatCard}>
            <Text style={styles.cgpaValue}>{calculateOverallCGPA()}</Text>
            <Text style={styles.cgpaLabel}>Overall CGPA</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <TrendingUp size={16} color="#10b981" />
                <Text style={styles.statText}>Trending Up</Text>
              </View>
              <View style={styles.statItem}>
                <Target size={16} color="#667eea" />
                <Text style={styles.statText}>Target: 3.8</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.quickStatsContainer}>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatValue}>{semesters.length}</Text>
            <Text style={styles.quickStatLabel}>Semesters</Text>
          </View>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatValue}>
              {semesters.reduce((total, sem) => total + sem.credits, 0)}
            </Text>
            <Text style={styles.quickStatLabel}>Total Credits</Text>
          </View>
          <View style={styles.quickStatCard}>
            <Text style={styles.quickStatValue}>
              {semesters.reduce((total, sem) => total + sem.subjects.length, 0)}
            </Text>
            <Text style={styles.quickStatLabel}>Subjects</Text>
          </View>
        </View>

        {/* Semesters List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Semesters</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setShowAddModal(true)}
            >
              <Plus size={20} color="#667eea" />
            </TouchableOpacity>
          </View>

          {semesters.map((semester) => (
            <View key={semester.id} style={styles.semesterCard}>
              <View style={styles.semesterHeader}>
                <View>
                  <Text style={styles.semesterName}>{semester.name}</Text>
                  <View style={styles.semesterStats}>
                    <Calendar size={14} color="#666" />
                    <Text style={styles.semesterStatsText}>
                      {semester.subjects.length} subjects • {semester.credits} credits
                    </Text>
                  </View>
                </View>
                <View style={styles.gpaContainer}>
                  <Text style={styles.gpaValue}>{semester.gpa.toFixed(2)}</Text>
                  <Text style={styles.gpaLabel}>GPA</Text>
                </View>
              </View>

              <View style={styles.subjectsContainer}>
                {semester.subjects.map((subject) => (
                  <View key={subject.id} style={styles.subjectRow}>
                    <View style={styles.subjectInfo}>
                      <Text style={styles.subjectName}>{subject.name}</Text>
                      <Text style={styles.subjectCredits}>{subject.credits} credits</Text>
                    </View>
                    <View style={styles.gradeContainer}>
                      <Text style={styles.gradeText}>{subject.grade}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Add Semester Modal */}
        <Modal
          visible={showAddModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowAddModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add New Semester</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Semester name (e.g., Semester 3)"
                value={newSemesterName}
                onChangeText={setNewSemesterName}
                autoFocus
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.modalCancelButton}
                  onPress={() => setShowAddModal(false)}
                >
                  <Text style={styles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalAddButton}
                  onPress={addSemester}
                >
                  <Text style={styles.modalAddText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
  statsContainer: {
    paddingHorizontal: 24,
    marginTop: -16,
  },
  mainStatCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  cgpaValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 4,
  },
  cgpaLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  quickStatsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 20,
    gap: 12,
  },
  quickStatCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  quickStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  quickStatLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f0f2ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  semesterCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  semesterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  semesterName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  semesterStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  semesterStatsText: {
    fontSize: 14,
    color: '#666',
  },
  gpaContainer: {
    alignItems: 'center',
  },
  gpaValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
  },
  gpaLabel: {
    fontSize: 12,
    color: '#666',
  },
  subjectsContainer: {
    gap: 12,
  },
  subjectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  subjectCredits: {
    fontSize: 12,
    color: '#666',
  },
  gradeContainer: {
    backgroundColor: '#667eea',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  gradeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    margin: 20,
    minWidth: 300,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalCancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  modalAddButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#667eea',
    alignItems: 'center',
  },
  modalAddText: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
});