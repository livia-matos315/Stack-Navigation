import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ route, navigation }: Props) {
    const { userName, userId } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-Vindo, {userName}!</Text>
            <Text style={styles.text}> Seu ID é : {userId}</Text>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                    <Text style={styles.buttonText}>Voltar</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.button, styles.buttonLogout]} onPress={() => navigation.reset({index: 0, routes: [{name: 'Login'}]})}>
                    <Text style={styles.buttonText}>Logout (Reset)</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.button, styles.buttonPerfil]} onPress={() => navigation.navigate('Perfil', {userName})}>
                    <Text style={styles.buttonText}>Ir para Perfil</Text>
                </TouchableOpacity>
            </View>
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
        marginBottom: 10,
        color: '#333',
    },
    text:{
        fontSize: 16,
        marginBottom: 40,
        color: '#444343ff',
    },
    buttonContainer: {
        width: '100%',
        gap: 10,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#007BFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        elevation: 5,
    },
    buttonLogout: {
        backgroundColor: '#dc3545',
    },
    buttonPerfil: {
        backgroundColor: '#28a745',
    },
    buttonText: {
        color: '#ffffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});