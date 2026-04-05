import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    ScrollView,
} from "react-native";
import { registerUser } from "../api";

export default function RegisterScreen({ navigation }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !password) {
            Alert.alert("Loi", "Nhap du thong tin");
            return;
        }
        setLoading(true);
        try {
            const result = await registerUser(email, password, name, description);
            if (result.detail) {
                Alert.alert("Loi", "Kiem tra lai");
            } else {
                Alert.alert("OK", "Xong", [{ text: "OK", onPress: () => navigation.goBack() }]);
            }
        } catch (error) {
            Alert.alert("Loi", "Loi server");
        }
        setLoading(false);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.box}>
                <Text style={styles.title}>REGISTER</Text>

                <Text style={styles.label}>Name:</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} />

                <Text style={styles.label}>Email:</Text>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" />

                <Text style={styles.label}>Password:</Text>
                <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry={true} />

                <Text style={styles.label}>Description:</Text>
                <TextInput style={styles.input} value={description} onChangeText={setDescription} />

                <TouchableOpacity style={styles.button} onPress={handleRegister}>
                    {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.buttonText}>DONE</Text>}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.link}>BACK</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
        padding: 20,
        marginTop: 50,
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
