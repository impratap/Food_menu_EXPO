import { StyleSheet, Text, View, Pressable, Image, Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import MealDetails from './MealDetails';

export default function MealItem({id, title, imageUrl, duration, complexity, affordability}) {
  
    const navigation = useNavigation();

    function selectMealItemHandler(){
        navigation.navigate('MealDetail', {
        mealId: id,
    })
    }
  
    return (
    <View style={styles.mealItem}>
      <Pressable android_ripple={{color:'#ccc'}}
      style={({pressed}) =>
        (pressed ? styles.buttonPressed : null)}
      onPress={selectMealItemHandler}
      >
        <View>
            <View>
                <Image source={{uri:imageUrl}} style={styles.image} />
                <Text style={styles.title}>{title}</Text>
            </View>
            <MealDetails duration={duration} complexity={complexity} affordability={affordability} />
        </View>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    mealItem:{
       margin:16,
       borderRadius:8,
       overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
       backgroundColor:'white',
       elevation:4,
       shadowColor:'black',
        shadowOffset:{width:0, height:2},
        shadowOpacity:0.35,
        shadowRadius:16,
    },
    image:{
        width:'100%',
        height:200,
    },
    title:{
        fontWeight:'bold',
        textAlign:'center',
        fontSize:10,
        margin:8,
    },
    buttonPressed:{
        opacity:0.5,
    },
    innerContainer:{
        borderRadius:8,
        overflow:'hidden'
    }
})