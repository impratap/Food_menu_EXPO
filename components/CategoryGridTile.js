import { Pressable, StyleSheet, Text, View, Platform } from 'react-native'


export default function CategoryGridTile({title, color, onPress}) {
  return (
    <View style={styles.girItem}>
      <Pressable android_ripple={{color:'lightgray'}} 
      style={({pressed}) => [styles.button,
        pressed ? styles.buttonPressed : null,
      ]
    }
    onPress={onPress}      
      >
        <View style={[styles.innerContainer, {backgroundColor: color}]}>
            <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
    girItem:{
        flex:1,
        margin:16,
        height:150,
        elevation:4,
        backgroundColor:'white',
        shadowColor:'black',
        shadowOffset:{width:0, height:2},
        shadowOpacity:0.25,
        shadowRadius:8,
        overflow: Platform.OS === 'android' ? 'hidden' : 'visible'
            },
    button:{
        flex:1,
    },
    buttonPressed:{
        opacity:0.5,
    },
    innerContainer:{
        flex:1,
        padding:16,
        borderRadius:8,
        justifyContent:'center',
        alignItems:'center'
    },
    title:{
        fontWeight:'bold',
        fontSize:18,
    }
})