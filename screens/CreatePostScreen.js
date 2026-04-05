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
import { createPost } from "../api";

export default function CreatePostScreen({ route, navigation }) {
    const userEmail = route.params?.userEmail || "";
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const handleCreatePost = async () => {
        if (!title || !description) return;
        setLoading(true);
        try {
            const result = await createPost(title, description, userEmail);
            if (result.id) {
                setTitle("");
                setDescription("");
                navigation.navigate("Home");
            }
        } catch (error) { }
        setLoading(false);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.box}>
                <Text style={styles.title}>NEW POST</Text>
                <Text>Title:</Text>
                <TextInput style={styles.input} value={title} onChangeText={setTitle} />
                <Text>Content:</Text>
                <TextInput style={[styles.input, { height: 100 }]} value={description} onChangeText={setDescription} multiline />
                <TouchableOpacity style={styles.button} onPress={handleCreatePost}>
                    {loading ? <ActivityIndicator color="#000" /> : <Text>POST</Text>}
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
        paddingTop: 50,
    },
    box: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 20,
    },
    title: {
        fontWeight: "bold",
        fontSize: 20,
        marginBottom: 10,
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 10,
        marginVertical: 10,
    },
    button: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 15,
        alignItems: "center",
        marginTop: 10,
    },
});
