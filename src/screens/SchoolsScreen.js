import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import useSchoolStore from '../store/useSchoolStore';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import EmptyState from '../components/common/EmptyState';

const SchoolsScreen = ({ navigation }) => {
  const { schools, loadSchools, addSchool, updateSchool, deleteSchool } = useSchoolStore();
  const [addMode, setAddMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    loadSchools();
  }, []);

  const handleAdd = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      Alert.alert('Error', 'Please enter a school name');
      return;
    }
    
    // Check for duplicates (case-insensitive)
    const duplicate = schools.find(
      s => s.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      Alert.alert('Duplicate School', 'A school with this name already exists');
      return;
    }
    
    await addSchool(trimmed);
    setInputValue('');
    setAddMode(false);
  };

  const handleEdit = async (id) => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      Alert.alert('Error', 'Please enter a school name');
      return;
    }
    
    // Check for duplicates excluding current school
    const duplicate = schools.find(
      s => s.id !== id && s.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      Alert.alert('Duplicate School', 'A school with this name already exists');
      return;
    }
    
    await updateSchool(id, trimmed);
    setInputValue('');
    setEditId(null);
  };

  const handleDelete = (id, name) => {
    Alert.alert(
      'Delete School',
      `Remove "${name}" from the list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteSchool(id) },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.openDrawer()}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Feather name="menu" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.screenTitle}>Schools</Text>
        <TouchableOpacity onPress={() => setAddMode(!addMode)}>
          <Feather name={addMode ? "x" : "plus"} size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>

      <View style={styles.subheader}>
        <Text style={styles.subheaderText}>{schools.length} schools</Text>
      </View>

      {/* Add New School Input */}
      {addMode && (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter school name"
            value={inputValue}
            onChangeText={setInputValue}
            autoFocus
          />
          <TouchableOpacity style={styles.saveBtn} onPress={handleAdd}>
            <Feather name="check" size={20} color={Colors.white} />
          </TouchableOpacity>
        </View>
      )}

      {/* Schools List */}
      <FlatList
        data={schools}
        keyExtractor={(s) => s.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="book"
            title="No schools added"
            subtitle="Add schools to quickly select when adding students"
          />
        }
        renderItem={({ item }) => (
          <View style={styles.schoolRow}>
            {editId === item.id ? (
              <>
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  value={inputValue}
                  onChangeText={setInputValue}
                  autoFocus
                />
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => handleEdit(item.id)}
                >
                  <Feather name="check" size={18} color={Colors.black} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => {
                    setEditId(null);
                    setInputValue('');
                  }}
                >
                  <Feather name="x" size={18} color={Colors.grey600} />
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={styles.schoolIcon}>
                  <Feather name="book" size={16} color={Colors.grey600} />
                </View>
                <Text style={styles.schoolName}>{item.name}</Text>
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => {
                    setEditId(item.id);
                    setInputValue(item.name);
                  }}
                >
                  <Feather name="edit-2" size={16} color={Colors.grey600} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => handleDelete(item.id, item.name)}
                >
                  <Feather name="trash-2" size={16} color={Colors.grey600} />
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.background },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  screenTitle: {
    fontSize: Typography.fontSizeLG,
    fontWeight: Typography.fontWeightBold,
    color: Colors.textPrimary,
  },
  subheader: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  subheaderText: {
    fontSize: Typography.fontSizeSM,
    color: Colors.textDisabled,
  },

  inputRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.grey50,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  input: {
    flex: 1,
    height: 44,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    fontSize: Typography.fontSizeMD,
    backgroundColor: Colors.white,
  },
  saveBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },

  list: { 
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },

  schoolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.sm,
  },
  schoolIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: Colors.grey100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  schoolName: {
    flex: 1,
    fontSize: Typography.fontSizeMD,
    fontWeight: Typography.fontWeightMedium,
    color: Colors.textPrimary,
  },
  iconBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SchoolsScreen;
