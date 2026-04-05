const BASE_URL = "http://blackntt.net:4321";

export async function registerUser(email, password, name, description) {
    const response = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email,
            password: password,
            name: name,
            description: description,
        }),
    });
    const data = await response.json();
    return data;
}

export async function loginUser(email, password) {
    const response = await fetch(
        `${BASE_URL}/login?email=${email}&password=${password}`,
        {
            method: "POST",
        }
    );
    const data = await response.json();
    return data;
}

export async function getProfile(email) {
    const response = await fetch(`${BASE_URL}/profile/${email}`);
    const data = await response.json();
    return data;
}

export async function createPost(title, description, creatorEmail) {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: title,
            description: description,
            creator_email: creatorEmail,
        }),
    });
    const data = await response.json();
    return data;
}

export async function getAllPosts() {
    const response = await fetch(`${BASE_URL}/posts`);
    const data = await response.json();
    return data;
}

export async function getPostById(postId) {
    const response = await fetch(`${BASE_URL}/posts/${postId}`);
    const data = await response.json();
    return data;
}

export async function deletePost(postId) {
    const response = await fetch(`${BASE_URL}/posts/${postId}`, {
        method: "DELETE",
    });
    const data = await response.json();
    return data;
}
