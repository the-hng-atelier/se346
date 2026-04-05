import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator, ScrollView, TouchableOpacity, Alert } from "react-native";
import { getPostById, deletePost } from "../api";

export default function PostDetailScreen({ route, navigation }) {
    const { postId, userEmail } = route.params;
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getPostById(postId).then(data => {
            setPost(data);
            setLoading(false);
        });
    }, [postId]);

    const handleDelete = async () => {
        await deletePost(postId);
        navigation.goBack();
    };

    if (loading) return <View style={styles.container}><ActivityIndicator color="#000" /></View>;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.box}>
                <Text style={styles.title}>{post?.title}</Text>
                <Text>By: {post?.creator_name}</Text>
                <View style={styles.line} />
                <Text>{post?.description}</Text>
                <View style={styles.line} />
                <Text>Time: {post?.created_at}</Text>
                {post?.creator_email === userEmail && (
                    <TouchableOpacity style={styles.delBtn} onPress={handleDelete}>
                        <Text>DELETE</Text>
                    </TouchableOpacity>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 20,
    },
    box: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
    },
    line: {
        height: 1,
        backgroundColor: "#000",
        marginVertical: 10,
    },
    delBtn: {
        marginTop: 20,
        borderWidth: 1,
        borderColor: "red",
        padding: 10,
        alignItems: "center",
    },
});
