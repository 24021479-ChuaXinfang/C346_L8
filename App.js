import React, {useState} from 'react';
import {ScrollView, View, Text, TouchableOpacity, Image, Alert, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
//Define own Question component with appropriate parameters and display
const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        flex: 1,
        marginTop: 40,
        marginBottom: 40,
        backgroundColor: '#D6B588',
    },

    title: {
        fontSize: 20,
        fontFamily: 'Inter-Black',
        color: 'white',
        textAlign: 'center',
        backgroundColor: '#422701',
        padding: 5

    },

    footerText: {
        fontSize: 25,
        fontFamily: 'Inter-BlackItalic',
        color: 'white',
        textAlign: 'center',
    },

    qnImage: {
        width: "100%",
        height: 250,
        borderRadius: 8,
        marginBottom: 8,
    },

    qn: {
        backgroundColor: 'white',
        margin: 30,
        padding: 10,
        borderRadius: 8,
        alignItems: 'flex-start',
    },

    qnTitle: {
        backgroundColor:'white',
        fontSize:25,
        fontFamily:'Inter-Bold',
        color:'#422701'
    },

    qnPicker: {
        backgroundColor:'white',
        width: '100%',
    },

    submitText: {
        fontSize: 20,
        fontWeight:'bold',
        color: '#422701'
    },

    submitBtn: {
        margin: 15,
        backgroundColor: 'white',
        height: 80,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
    },

    dots: {
        fontSize: 30,
        fontFamily: 'Inter-Black',
        color: '#422701',
        textAlign: 'center'
    },

    footer: {
        backgroundColor:'#422701',
        padding: 5,
        marginTop: 30,
        paddingTop: 10,
        paddingBottom: 10
    }
})

const QuizQuestion = ({imageURL, onValueChange,label1, value1, label2, value2, label3, value3}) => {
    return (
        <View>
        <View style={styles.qn}>
            <Image source={imageURL} style={styles.qnImage} />
            <Text style={styles.qnTitle}>
                WHAT COLOR IS THIS?
            </Text>
            <Picker onValueChange={onValueChange} style={styles.qnPicker}>
                <Picker.Item label={label1} value={value1} style={{fontSize:25, color: '#422701'}}/>
                <Picker.Item label={label2} value={value2} style={{fontSize:25, color: '#422701'}}/>
                <Picker.Item label={label3} value={value3} style={{fontSize:25, color: '#422701'}}/>
            </Picker>
        </View>
            <Text style={styles.dots}>...</Text>
        </View>
    );
};

const QuizApp = () => {
    // Declare necessary State variables
    const [Q1Ans, setQ1Ans] = useState('');
    const [Q2Ans, setQ2Ans] = useState('');
    const [Q3Ans, setQ3Ans] = useState('');
    const [Q4Ans, setQ4Ans] = useState('');
    const [Q5Ans, setQ5Ans] = useState('');
    const [Q6Ans, setQ6Ans] = useState('');

    return (
        <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
            <Text style={styles.title}>
                <FontAwesome6 name="rainbow" size={20} color="white" />
                Rainbow Quiz.
            </Text>

            {/* Add custom rendering Quiz Question component with appropriate properties set. */}
            {/* Add at least 3 questions. */}
            <QuizQuestion
                imageURL={{uri:'https://www.triboropaint.com/cdn/shop/products/990A14_800x.png?v=1750089828'}}
                onValueChange={(value) => setQ1Ans(value)}
                label1='#Crimson'
                value1='Crimson'
                label2='#Maroon'
                value2='Maroon'
                label3='#Heritage Red'
                value3='Heritage Red'
            />
            <QuizQuestion
                imageURL={{uri:'https://thecontractfabricshop.com/wp-content/uploads/2017/04/JC-Tangerine.jpg'}}
                onValueChange={(value) => setQ2Ans(value)}
                label1='#Tangerine'
                value1='Tangerine'
                label2='#Yellow Orange'
                value2='Yellow Orange'
                label3='#Pumpkin'
                value3='Pumpkin'
            />
            <QuizQuestion
                imageURL={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBF1U6OoAF-QyuZhHjcaXYFKZhbyp-Gqo-9kO4a8E6XgNGfkd-PiEv6DVE5b2u0yjXGj8&usqp=CAU'}}
                onValueChange={(value) => setQ3Ans(value)}
                label1='#Yellowish Tan'
                value1='Yellowish Tan'
                label2='#Warm Yellow'
                value2='Warm Yellow'
                label3='#Goldenrod'
                value3='Goldenrod'
            />
            <QuizQuestion
                imageURL={{uri:'https://www.cdwood.com/cdn/shop/files/LinkedInProfile_8_03318965-1d98-40b6-bbde-e08ef0db6f78_400x400.jpg?v=1743603093'}}
                onValueChange={(value) => setQ4Ans(value)}
                label1='#Country Green'
                value1='Country Green'
                label2='#Mystic Teal'
                value2='Mystic Teal'
                label3='#Emerald Ocean'
                value3='Emerald Ocean'
            />
            <QuizQuestion
                imageURL={{uri:'https://www.chelsea-fusion.com/wp-content/uploads/2015/02/Diamond-Decor-Colour-Coated-Glass-Genitian-Blue.jpg'}}
                onValueChange={(value) => setQ5Ans(value)}
                label1='#Genitian Blue'
                value1='Genitian Blue'
                label2='#Cerulean'
                value2='Cerulean'
                label3='#Navy'
                value3='Navy'
            />
            <QuizQuestion
                imageURL={{uri:'https://encycolorpedia.com/7f00ff.png'}}
                onValueChange={(value) => setQ6Ans(value)}
                label1='#Violet'
                value1='Violet'
                label2='#Lavender Indigo'
                value2='Lavender Indigo'
                label3='#Purple France'
                value3='Purple France'
            />

            <View style={styles.footer}>

            <Text style={styles.footerText}>End Of Quiz~</Text>

            <TouchableOpacity
                style={styles.submitBtn}
                onPress={() => {
                    // Add codes below to tabulate scores, display result and appropriate messages
                    const correctAns1 = 'Heritage Red';
                    const correctAns2 = 'Tangerine';
                    const correctAns3 = 'Warm Yellow';
                    const correctAns4 = 'Mystic Teal';
                    const correctAns5 = 'Genitian Blue';
                    const correctAns6 = 'Violet';

                    let correctCounter = 0;
                    let message = 'All 6 questions are answered incorrectly! Retry Quiz Again?'

                    if (Q1Ans === correctAns1) {
                        correctCounter++;
                    }

                    if (Q2Ans === correctAns2) {
                        correctCounter++;
                    }

                    if (Q3Ans === correctAns3) {
                        correctCounter++;
                    }

                    if (Q4Ans === correctAns4) {
                        correctCounter++;
                    }

                    if(Q5Ans === correctAns5) {
                        correctCounter++;
                    }

                    if (Q6Ans === correctAns6) {
                        correctCounter++;
                    }

                    if(correctCounter === 6){
                        message = correctCounter + ' questions are answered correctly! Congratulation!';
                    }  else if(correctCounter < 6 && correctCounter > 0){
                        message = correctCounter + ' question(s) are answered correctly! Nice Try.';
                    }

                    Alert.alert(message);
                }}
            >
                <Text style={styles.submitText}>SUBMIT ANSWERS</Text>
            </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default QuizApp;