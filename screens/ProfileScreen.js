import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, ScrollView } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getProfile } from "../api";

export default function ProfileScreen({ route, navigation }) {
    const { userEmail, userName } = route.params;
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            getProfile(userEmail).then(data => {
                setProfile(data);
                setLoading(false);
            });
        }, [userEmail])
    );

    return (
        <ScrollView style={styles.container}>
            <View style={styles.box}>
                <Text style={styles.title}>PROFILE</Text>
                <Text>Name: {profile?.name || userName}</Text>
                <Text>Email: {profile?.email || userEmail}</Text>
                <Text>Info: {profile?.description || "..."}</Text>
                <TouchableOpacity
                    style={styles.btn}
                    onPress={() => navigation.replace("Login")}
                >
                    <Text>LOGOUT</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 20,
        paddingTop: 50,
    },
    box: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    btn: {
        marginTop: 30,
        borderWidth: 1,
        borderColor: "#000",
        padding: 15,
        alignItems: "center",
    },
});
