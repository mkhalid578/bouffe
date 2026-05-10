import { View, Text, Modal, Button, Linking } from "react-native";

interface Props {
  title: string;
  description: string;
  url: string;
  addr: string;
  cuisine: string;
}

export const FoodModal = ({ title, description, addr }: Props) => {
  return (
    <Modal
      animationType="slide"
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          // Apply insets here to keep content within the safe area
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        <Text>{title}</Text>
        <Text>{description}</Text>
        <Text>{addr}</Text>
        <Text onPress={() => Linking.openURL(url)}>{url}</Text>
        <Button
          title="x"
          onPress={() => setModalVisible(!modalVisible)}
        ></Button>
      </View>
    </Modal>
  );
};
