import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSelector } from 'react-redux'

const WelcomeScreen = ({ navigation }) => {
  
  const questions = useSelector((state) => state.quiz.questions)

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}> Quiz App </Text>

      {questions.length >= 5 ? (
  <TouchableOpacity
    style={styles.button}
    onPress={() => navigation.navigate('Quiz')}
  >
    <Text style={styles.buttonText}>Start a Quiz</Text>
  </TouchableOpacity>
) : (
  <View style={{ height: 70, marginTop: 200 }} />  
)}

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate('CreateQuiz')}
      >
        <Text style={styles.createButtonText}>Create a Quiz</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    color: 'white',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(7, 121, 144, 1)',
  },
  button: {
    backgroundColor: '#4a90e2',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    marginVertical: 15,
    alignSelf: 'center',
    marginTop: 200,
    width: '60%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
  createButton: {
    backgroundColor: '#2ecc71',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    marginVertical: 10,
    alignSelf: 'center',
    width: '60%',
  },
  createButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
  warningText: {
    marginTop: 200,
    textAlign: 'center',
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
})
