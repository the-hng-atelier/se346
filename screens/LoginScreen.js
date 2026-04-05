import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleStyle,
    StyleSheet,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { loginUser } from "../api";

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Loi", "Nhap email va password");
            return;
        }
        setLoading(true);
        try {
            const result = await loginUser(email, password);
            if (result.message === "Login successful") {
                navigation.replace("MainTabs", {
                    userEmail: email,
                    userName: result.name,
                });
            } else {
                Alert.alert("Loi", "Sai thong tin");
            }
        } catch (error) {
            Alert.alert("Loi", "Loi server");
        }
        setLoading(false);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.box}>
                <Text style={styles.title}>LOGIN</Text>

                <Text style={styles.label}>Email:</Text>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Password:</Text>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={true}
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.buttonText}>LOGIN</Text>}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                    <Text style={styles.link}>REGISTER</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
        justifyContent: "center",
        padding: 20,
    },
    box: {
        borderWidth: 1,
        borderColor: "#000000",
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    label: {
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: "#000000",
        padding: 10,
        marginBottom: 15,
    },
    button: {
        backgroundColor: "#ffffff",
        borderWidth: 1,
        borderColor: "#000000",
        padding: 15,
        alignItems: "center",
        marginBottom: 15,
    },
    buttonText: {
        fontWeight: "bold",
    },
    link: {
        textAlign: "center",
        textDecorationLine: "underline",
    },
});
