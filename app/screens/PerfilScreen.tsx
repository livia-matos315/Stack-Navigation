import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import{RootStackParamList} from '../types/navigation';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Perfil'>;

export default function PerfilScreen({route, navigation}: Props) {
    const {userName} = route.params;

    return (
        <View style={styles.container}> 
            <Text style={styles.title}>Perfil de {userName}</Text>
            <Text style={styles.text}>Nesta página suas informações poderam ser editadas.</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                <Text style={styles.buttonText}>Voltar</Text>
            </TouchableOpacity>
        </View>
    )
}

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
        marginBottom: 15,
        color: '#333',
    },
    text:{
        fontSize: 16,
        marginBottom: 40,
        color: '#666',
        textAlign: 'center',
    },
    button: {
        width: '80%',
        height: 50,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});