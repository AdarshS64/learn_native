import { View, Text, StyleSheet, Pressable } from 'react-native';



function GoalItem({text, onDelete}) {
    return (
        <View style={styles.goalItem}>
            <Pressable 
                onPress={onDelete} 
                android_ripple={{color: '#ffffff', borderless: false}}
                style={({pressed}) => pressed && styles.pressedItem}
            >
                <Text style={styles.goalItem.text}>{text}</Text>
            </Pressable>
        </View>)
}

export default GoalItem;

const styles = StyleSheet.create({
    goalItem:{
        borderWidth: 1,
        borderColor: 'rgba(37, 209, 201, 0.7)', 
        color: 'white',
        backgroundColor: 'rgba(214, 87, 87, 0.7)',
        borderRadius: 10,
        margin: 5,
        textAlign: 'center',
        overflow: 'hidden',
        text:{
          color: 'white',
          fontSize: 16,
          fontWeight: 'bold',
          padding: 10,
        }
      },
      pressedItem: {
        opacity: 0.8,
      }
});