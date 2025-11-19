import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, Image, Alert, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

//Define own Question component with appropriate parameters and display
const QuizQuestion = ({question}) => {
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.question}>{question}</Text>
            </View>
        </View>
    );
};

const Pic = ({picture}) => {
    return (
    <View style={{alignItems: 'center'}}>
        <Image
            source={picture}=
            style={{width:200, height:200}}
        />
    </View>
    )
}

const DropDown = ({item1, item2, item3, setItem}) => {
    return (
        <View style={styles.container}>
            <View style={styles.dropdownContainer} >
    <Picker onValueChange={(value) => setItem(value)}>
        <Picker.Item label={item1} value={item1}></Picker.Item>
        <Picker.Item label={item2} value={item2}></Picker.Item>
        <Picker.Item label={item3} value={item3}></Picker.Item>
    </Picker>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,

    },
    question: {
        fontSize: 18,
        textAlign: 'center',
        color: 'white',
        paddingTop: 5,
        paddingBottom: 5,
        width: 300,
        borderWidth: 1,
        borderColor: 'black',
        backgroundColor: 'skyblue',
    },
    dropdownContainer: {
        width: 200,
        borderWidth: 1,
        borderColor: '#0099AA',
        borderRadius: 8,
        backgroundColor: 'white',
    },
    box: {
        borderWidth: 1,
        paddingTop: 10,
        paddingBottom: 10,
        backgroundColor: 'whitesmoke',
        marginTop: 10,
    },
    button: {
        margin: 5,
        backgroundColor: 'deepskyblue',
        height: 50,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center'
    }
})

const QuizApp = () => {
    // Declare necessary State variables
    const [ans1, setAns1] = useState('');
    const [ans2, setAns2] = useState('');
    const [ans3, setAns3] = useState('');

    return (
        <ScrollView style={{marginTop: 40, marginBottom: 50}}>
            <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                <FontAwesome6 name="gamepad" size={24} color="black" style={{marginRight:8}} />
                <Text style={{fontWeight: 'bold', fontSize: 30, textAlign: 'center'}}>
                    Honkai: Star Rail
                </Text>
            </View>

            {/* Add custom rendering Quiz Question component with appropriate properties set. */}
            {/* Add at least 3 questions. */}

            <View style={styles.box}>
            <Pic picture={{uri: 'https://sunderarmor.com/STARRAIL/Characters/Thumb/1002.png'}}/>
            <QuizQuestion
                question='Who is the character above?'
            />
            {/*<Picker onValueChange={(value) => setAns1(value)}>*/}
            {/*    <Picker.Item label='Dan Heng' value='Dan Heng'></Picker.Item>*/}
            {/*    <Picker.Item label='Jiaoqiu' value='Jiaoqiu'></Picker.Item>*/}
            {/*    <Picker.Item label='Aventurine' value='Aventurine'></Picker.Item>*/}
            {/*</Picker>*/}
            <DropDown setItem={setAns1}
                      item1='Jiaoqiu'
                      item2='Dan Heng'
                      item3='Aventurine'
            />
            </View>

            <View style={styles.box}>
            <Pic picture={{uri: 'https://sunderarmor.com/STARRAIL/Characters/Thumb/1205.png'}}/>
            <QuizQuestion
                question='Who is the character above?'
            />
            {/*<Picker onValueChange={(value) => setAns2(value)}>*/}
            {/*    <Picker.Item label='Jing Yuan' value='Jing Yuan'></Picker.Item>*/}
            {/*    <Picker.Item label='Sunday' value='Sunday'></Picker.Item>*/}
            {/*    <Picker.Item label='Blade' value='Blade'></Picker.Item>*/}
            {/*</Picker>*/}
            <DropDown setItem={setAns2}
                      item1='Jing Yuan'
                      item2='Sunday'
                      item3='Blade'
            />
            </View>

            <View style={styles.box}>
            <Pic picture={{uri: 'https://sunderarmor.com/STARRAIL/Characters/Thumb/3047.png'}}/>
            <QuizQuestion
                question='Who is the character above?'
            />
            {/*<Picker onValueChange={(value) => setAns3(value)}>*/}
            {/*    <Picker.Item label='Moze' value='Moze'></Picker.Item>*/}
            {/*    <Picker.Item label='Phainon' value='Phainon'></Picker.Item>*/}
            {/*    <Picker.Item label='Mydei' value='Mydei'></Picker.Item>*/}
            {/*</Picker>*/}
            <DropDown setItem={setAns3}
                      item1='Moze'
                      item2='Phainon'
                      item3='Mydei'
            />
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={() => {
                    // Add codes below to tabulate scores, display result and appropriate messages
                    const correctAns1 = 'Dan Heng';
                    const correctAns2 = 'Blade';
                    const correctAns3 = 'Phainon';
                    let ansNo = 0
                    let correctMsg = 'Score: ' + ansNo
                    let message = 'You can do better next time!'
                    if (ans1 === correctAns1) {
                        ansNo += 1
                    }
                    if (ans2 === correctAns2) {
                        ansNo += 1
                    }
                    if (ans3 === correctAns3) {
                        ansNo += 1
                    }
                    if (ansNo === 3) {
                        message = 'Well Done!'
                    }
                    correctMsg = 'Score: ' + ansNo + '/3'
                    Alert.alert(correctMsg, message);
                }}
            >
                <Text style={{fontSize: 20}}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

export default QuizApp;