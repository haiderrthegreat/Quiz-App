import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { addQuestion } from '../redux/quizSlice';

const CreateFormScreen = ({ navigation }) => {
  const [question, setQuestion] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const dispatch = useDispatch();

  const handleCreate = () => {
    if (!question || !selectedOption) {
      alert("Please enter a question and select an option");
      return;
    }
    const newQuestion = {
      question,
      options: ['True', 'False'],
      answer: selectedOption,
    };

    dispatch(addQuestion(newQuestion)); 
    navigation.goBack(); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Question</Text>
      <TextInput
        style={styles.input}
        placeholder="Write your question..."
        placeholderTextColor="#999"
        value={question}
        onChangeText={setQuestion}
      />

      <Text style={styles.label}>Options</Text>
      <View style={styles.optionsContainer}>
        {['True', 'False'].map((option) => (
          <TouchableOpacity
            key={option}
            style={styles.option}
            onPress={() => setSelectedOption(option)}
          >
            <View
              style={[
                styles.radioOuter,
                selectedOption === option && styles.radioOuterActive,
              ]}
            >
              {selectedOption === option && <View style={styles.radioInner} />}
            </View>
            <Text
              style={[
                styles.optionText,
                selectedOption === option && { color: '#007BFF', fontWeight: '600' },
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleCreate} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Create</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CreateFormScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F9FAFB',
  },
  label: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  optionsContainer: {
    marginVertical: 15,
    marginLeft: 25,
    marginBottom: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  radioOuter: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#aaa',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioOuterActive: {
    borderColor: '#007BFF',
  },
  radioInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#007BFF',
  },
  optionText: {
    fontSize: 16,
    color: '#444',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
