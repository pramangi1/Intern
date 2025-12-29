import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Image,} from "react-native";

const First = () => {
  const userEmail = "pramangibhattarai@gmail.com";

  const posts = [
    { id: 1, title: "Nature" },
    { id: 2, title: "Art" },
    { id: 3, title: "Clothes" },
    { id: 4, title: "Quotes" },
    { id: 5, title: "Travel" },
    { id: 6, title: "Food" },
    { id: 7, title: "Music" },
    { id: 8, title: "Sports" },
    { id: 9, title: "Fashion" },
    { id: 10, title: "Tech" },
    {id:11, title:"Movies"},
    {id:12, title:"Books"},
    {id:13, title:"Fitness"},
    {id:14, title:"Photography"},
    {id:15, title:"Gaming"},
  ];

  
  const handleFollow = () => {
    Alert.alert("Email Address", userEmail);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
  
      <View style={styles.profileSection}>
        <Image
          source={require("../Inter/profilepic.png")}
          style={styles.profileImage}
        />

        <Text style={styles.name}>Pramangi Bhattarai </Text>

        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.followBtn} onPress={() => handleFollow()}>
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.postGrid}>
        {posts.map((post) => (
          <View key={post.id} style={styles.postCard}>
            <Text style={styles.postTitle}>{post.title}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default First;

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "blue",
  },

  profileSection: {
    alignItems: "center",
    marginBottom: 20,
    backgroundColor:"red",
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color:"white",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 12,
  },

  followBtn: {
    backgroundColor: "#00acee",
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 20,
  },

  followText: {
    color: "#fff",
    fontWeight: "bold",
  },

  editBtn: {
    borderWidth: 1,
    borderColor: "black",
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 20,
  },

  editText: {
    fontWeight: "bold",
    color:"white",
  },

  postGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  postCard: {
    width: "48%",
    height: 120,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  postTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

