import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native-gesture-handler'

const { width } = Dimensions.get('window')

const QuestionItems = ({ data, selectedOption, onOptionSelect }) => {
  const letters = ['A', 'B', 'C', 'D']

  return (
    <View style={{ width: width, padding: 20 }}>
      <Text style={styles.questionText}>{'Ques: ' + data.question}</Text>  
      <View>
        <FlatList
          data={data.options}
          renderItem={({ item, index }) => {
            const isSelected = selectedOption === item
            return (
              <TouchableOpacity
                style={[
                  styles.options,
                  { backgroundColor: isSelected ? '#E6E6FA' : '#fff' },
                ]}
                onPress={() => onOptionSelect(item)}
              >
                <View style={styles.optionRow}>
                  <View style={styles.letterCircle}>
                    <Text style={styles.optionLetter}>{letters[index]}</Text>
                  </View>
                  <Text style={styles.optionText}>{item}</Text>
                </View>
              </TouchableOpacity>
            )
          }}
        />
      </View>
    </View>
  )
}

export default QuestionItems

const styles = StyleSheet.create({
  questionText: {
    marginTop: 20,
    fontSize: 25,
    fontWeight: '700',
    color: '#6A5ACD',
  },
  options: {
    width: '95%',
    height: 60,
    elevation: 3,
    marginTop: 20,
    marginBottom: 10,
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  letterCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: '#6A5ACD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  optionLetter: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  optionText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
})
