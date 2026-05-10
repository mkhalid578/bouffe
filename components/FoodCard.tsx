import { View, Text, StyleSheet, Pressable, Button, Modal, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

interface Props {
  title: string;
  description: string;
  url: string;
  addr: string;
  cuisine: string;
}

export const FoodCard = ({ title, description, addr, url, cuisine }: Props) => {
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();
  return (
    // <Pressable onPress={() => setModalVisible(!modalVisible)}>
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text>{description}</Text>
        <Text>{addr}</Text>
        {/* <Button title='+'></Button> */}
      </View>
    // </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    marginVertical: 10,
    marginLeft: 8,
    marginRight: 8,
    // iOS Shadows
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Android Elevation
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
});
