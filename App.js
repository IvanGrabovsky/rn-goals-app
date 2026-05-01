import { useState } from 'react';
import { StyleSheet, View, FlatList, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import GoalItem from './compinents/GoalItem';
import GoalInput from './compinents/GoalInput';

export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false);
  const [goalsList, setGoalsList] = useState([]);

  function startAddGoalHandler() {
    setModalIsVisible(true);
  }

  function endAddGoalHandler() {
    setModalIsVisible(false);
  }

  function addGoalHandler(enteredGoalText) {
    setGoalsList((currentGoalsList) => [...currentGoalsList, {text: enteredGoalText, id: Math.random().toString()}]);
    endAddGoalHandler();
  }

  function deleteGoalHandler(goalId) {
    setGoalsList((currentGoalsList) => {
      return currentGoalsList.filter((goal) => goal.id !== goalId);
    });
  }

  return (
    <>
    <StatusBar style="light" />
    <View style={styles.appContainer}>
      <Button title="Add New Goal" color="#5e0acc" onPress={startAddGoalHandler}/>
      {modalIsVisible && <GoalInput visible={modalIsVisible} onAddGoal={addGoalHandler} onCancel={endAddGoalHandler} />}
      <View style={styles.goalsContainer}>
        <FlatList data={goalsList} renderItem={(itemData) => {
          return (
            <GoalItem text={itemData.item.text} onDeleteItem={deleteGoalHandler} id={itemData.item.id} />
          )
        }} alwaysBounceVertical={false} keyExtractor={(item, index) => {
          return item.id;
        }}/>
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
appContainer: {
  flex: 1,
  justifyContent: 'center',
  paddingTop: 75,
  paddingHorizontal: 16,
  backgroundColor: "#1e085a",
},
goalsContainer: {
  flex: 5,
},

});
