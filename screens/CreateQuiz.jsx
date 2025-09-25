import React from 'react';
import { SafeAreaView, TouchableOpacity, StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';

const CreateQuiz = ({ navigation }) => {
 
  const questions = useSelector((state) => state.quiz.questions);

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <TouchableOpacity
        style={styles.icon}
        onPress={() => navigation.navigate('FormScreen')}
      >
        <Ionicons name="add-circle" size={42} color="#007AFF" />
      </TouchableOpacity>
      
      {questions.length > 0 && (
        <View style={{ marginTop: 80 }}>
          <Text style={styles.heading}>Questions:</Text>
          {questions.map((q, index) => (
            <Text key={index} style={styles.questionText}>
              {index + 1}. {q.question}
            </Text>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
};

export default CreateQuiz;

const styles = StyleSheet.create({
  icon: {
    position: 'absolute',
    top: 20,
    right: 15,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#007AFF',
  },
  questionText: {
    fontSize: 18,
    marginBottom: 10,
    color: '#222',
  },
});
