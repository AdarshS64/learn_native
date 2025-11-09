import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Pressable, Image as ImageOg } from 'react-native';
import { Image } from 'expo-image';
import { useState } from 'react';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';
import GoaImg from './assets/goa.png';


export default function App() {
  const [goals, setGoals] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const addGoalHandler = (goal) => {
    console.log('Add Goal');
    alert(goal);
    setGoals((previousGoals)=>[...previousGoals, {id: Math.random().toString(), goal: goal}]);
    setModalVisible(false);
  }
  const deleteGoalHandler = (id) => {
    console.log('Delete Goal');
    alert(id);
    setGoals((previousGoals)=>previousGoals.filter((goal)=>goal.id !== id));
  }

  const img = require('./assets/goa.png');
 console.log('Image:', ImageOg.resolveAssetSource(img),ImageOg.resolveAssetSource(GoaImg));


  return (
    <>
    <StatusBar style="inverted" backgroundColor='blue'/>
    <View style={styles.container}>
      <ImageOg source={require('./assets/goa.png')} style={styles.icon}/>
      {/* <Image 
        source={require('./assets/images/goal.png')} 
        style={styles.icon}
      /> */}
       <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={{
          width: 120,
          height: 120,
          backgroundColor: 'yellow',
          borderWidth: 2,
          borderColor: 'blue',
          contentFit: 'contain',
        }}
      />
      <Text style={styles.goalTitle}>Today's Goal</Text>
      <Pressable style={styles.addGoalButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addGoalButtonText}>Add Goal</Text>
      </Pressable>
      <GoalInput addGoalHandler={addGoalHandler} modalVisible={modalVisible} setModalVisible={setModalVisible}/>
      <View style={styles.goalList}>
        {goals.length === 0 && <Text style={styles.goalListText}>No goals found. Add a goal to get started.</Text>}
      <FlatList data={goals} style={styles.scrollView} alwaysBounceVertical={true} renderItem={({item}) => (
        <GoalItem text={item.goal} onDelete={() => deleteGoalHandler(item.id)}/>
      )}
      
      keyExtractor={(item) => item.id}/>
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  icon:{
    width: 100,
    height: 100,
    resizeMode: 'contain',
    zIndex: 100,
  },
 container:{
  height: '100%',
  display: 'flex',
  alignItems: 'end',
  padding: 20,
  backgroundColor: 'black',
 },
 goalTitle:{
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold',
  margin: 10,
  paddingTop:'30'
 },
 addGoalButton:{
  backgroundColor: 'white',
  padding: 10,
  borderRadius: 10,
  margin: 10,
 },
 addGoalButtonText:{
  color: 'black',
  fontSize: 20,
  fontWeight: 'bold',
  textAlign: 'center',
 },
goalList:{
  alignItems: 'center',
  justifyContent: 'center',
  display: 'flex',
  width: '100%',
  padding: 20,
  margin: 10,
},
goalListText:{
  color: 'white',
  fontSize: 20,
  fontWeight: 'bold',
  margin: 10,
  textAlign: 'center',
},
});
