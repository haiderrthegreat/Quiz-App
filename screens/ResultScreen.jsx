import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'

const ResultScreen = ({ route, navigation }) => {
  const { score, total } = route.params

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Quiz Completed 🎉</Text>
      <Text style={styles.resultText}>Your Score: {score} / {total}</Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.replace('Quiz')}
      >
        <Text style={styles.buttonText}>Restart Quiz</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ResultScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#6A5ACD',
  },
  resultText: {
    fontSize: 22,
    marginBottom: 40,
    fontWeight: '600',
    color: '#333',
  },
  button: {
    backgroundColor: '#6A5ACD',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
})
