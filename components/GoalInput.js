import { View, Text, TextInput, Button, StyleSheet, Modal } from 'react-native';
import { useState } from 'react';

const GoalInput = ({addGoalHandler, modalVisible, setModalVisible}) => {
    const [goal, setGoal] = useState('');
    if (!modalVisible) return null;
    return (
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
          <View style={styles.modalContainer}> 
       <View style={styles.goalContainer}>
       <Text style={styles.title}>Add a Goal</Text>
      <View style={styles.inputContainer}>
       <TextInput
         placeholder="Your course goal!"
         style={styles.input}
         value={goal}
         onChangeText={setGoal}
       />
      </View>
      <View style={styles.buttonContainer}>
      <Button title="Add Goal" onPress={() => {addGoalHandler(goal)
           setGoal('')}
       } color='rgb(76, 155, 61)'/>
      <Button style={styles.button} title="Cancel" onPress={() => setModalVisible(false)} color='rgb(214, 87, 87)'/>
      </View>
       </View>
       </View>
       </Modal>
    )
}

export default GoalInput;

const styles = StyleSheet.create({
  modalContainer:{
    flex: 1,
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    zIndex: 0,

  },
    goalContainer:{
        height: '30%',
        width:'80%',
        backgroundColor: 'rgb(87, 100, 214)',
        borderRadius: 10,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 'auto',
      },
      inputContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
       },
      input:{
        borderWidth: 1,
        color:'black',
        padding: 10,
        margin: 10,
        flex: 1,
        backgroundColor: 'white',
        border:'none',
        textAlign: 'center',
        placeholderTextColor: 'black',
      },
      title:{
        color:'white',
        fontWeight: 'bold',
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
       },
       buttonContainer:{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
       },
       button:{
        backgroundColor: 'red',
        color: 'white',
        padding: 10,
        margin: 10,
        borderRadius: 10,
       }
});