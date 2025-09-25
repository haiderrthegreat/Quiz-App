import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSelector } from 'react-redux'
import QuestionItems from './QuestionItems'

const QuizScreen = ({ navigation }) => {

  const questions = useSelector((state) => state.quiz.questions);

  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)

  const handleNext = () => {
    let updatedScore = score

    if (selectedOption === questions[currentIndex].answer) {
      updatedScore = score + 1
      setScore(updatedScore)
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedOption(null)
    } else {
      navigation.replace('Result', {
        score: updatedScore,
        total: questions.length,
      })
    }
  }
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style={styles.heading}>
        Questions : {currentIndex + 1}/{questions.length}
      </Text>

      <View style={{ flex: 1 }}>
        <QuestionItems
          data={questions[currentIndex]}
          selectedOption={selectedOption}
          onOptionSelect={(option) => setSelectedOption(option)}
        />

        <View style={styles.nextContainer}>
          <TouchableOpacity
            style={[
              styles.nextButton,
              { backgroundColor: selectedOption ? '#6A5ACD' : '#aaa' },
            ]}
            onPress={handleNext}
            disabled={!selectedOption}
          >
            <Text style={styles.nextButtonText}>
              {currentIndex === questions.length - 1 ? 'Finish' : 'Next'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default QuizScreen

const styles = StyleSheet.create({
  heading: {
    fontSize: 25,
    fontWeight: '600',
    marginTop: 20,
    marginLeft: 20,
  },
  nextContainer: {
    marginTop: -40,
    alignItems: 'flex-end',
    marginRight: 20,
    marginBottom: 20,
  },
  nextButton: {
    marginTop: 46,
    alignSelf: 'flex-end',
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
})
