import React, {useState} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import{RootStackParamList} from '../types/navigation';
import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({navigation}: Props) {
    //Criando memória para o nome (estado)
    const [nome, setNome] = useState ('');

    const realizarLogin = () => {
        if(nome.length > 0){
            navigation.navigate('Home',{
                userId:'ID-'+Math.random().toString(),
                userName: nome
            })
        }
    }

    return (
        <View style = {styles.container}>
            <Text style = {styles.title}> Sistema de tarefas</Text>
            <TextInput style = {styles.input}
            placeholder='Digite seu nome' 
            value={nome} //input mostra oq está na memória
            onChangeText={setNome} //cada letra digitada vai p memória
            />
            <TouchableOpacity style={styles.button} onPress={realizarLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,    
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 40,
        color: '#333',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        marginBottom: 25,
        paddingHorizontal: 15,
        borderRadius: 12,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    button: {
        width: '80%', 
        height: 50,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});