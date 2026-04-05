import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    RefreshControl,
    Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getAllPosts, deletePost } from "../api";

export default function HomeScreen({ route, navigation }) {
    const userEmail = route.params?.userEmail || "";
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadPosts = async () => {
        try {
            const data = await getAllPosts();
            if (Array.isArray(data)) setPosts(data);
        } catch (error) { }
        setLoading(false);
        setRefreshing(false);
    };

    useFocusEffect(
        useCallback(() => {
            loadPosts();
        }, [])
    );

    const handleDelete = (postId) => {
        Alert.alert("Del", "Sure?", [
            { text: "No" },
            {
                text: "Yes",
                onPress: async () => {
                    await deletePost(postId);
                    loadPosts();
                },
            },
        ]);
    };

    const renderPost = ({ item }) => (
        <View style={styles.post}>
            <TouchableOpacity
                onPress={() => navigation.navigate("PostDetail", { postId: item.id, userEmail })}
            >
                <Text style={styles.postTitle}>{item.title}</Text>
                <Text>{item.creator_name}</Text>
            </TouchableOpacity>
            {item.creator_email === userEmail && (
                <TouchableOpacity onPress={() => handleDelete(item.id)}>
                    <Text style={styles.delText}>[ DELETE ]</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>HOME</Text>
            {loading ? (
                <ActivityIndicator color="#000" />
            ) : (
                <FlatList
                    data={posts}
                    keyExtractor={(item) => item.id}
                    renderItem={renderPost}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadPosts} />}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
        padding: 10,
        paddingTop: 50,
    },
    header: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: "center",
    },
    post: {
        borderWidth: 1,
        borderColor: "#000",
        padding: 10,
        marginBottom: 10,
    },
    postTitle: {
        fontWeight: "bold",
        fontSize: 16,
    },
    delText: {
        color: "red",
        marginTop: 5,
    },
});
