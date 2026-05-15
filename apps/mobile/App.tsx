import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  Alert,
} from "react-native";
import axios from "axios";

export default function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      setLoading(true);

      const res = await axios.post(
        "http://192.168.1.37/ai/chat",
        {
          message,
        }
      );

      setResponse(res.data.reply);
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Connection Error",
        "Could not connect to backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 50,
        backgroundColor: "#fff",
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        FitMind AI Chat
      </Text>

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Ask your fitness coach..."
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginBottom: 15,
          fontSize: 16,
        }}
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Send" onPress={sendMessage} />
      )}

      <View
        style={{
          marginTop: 30,
          padding: 15,
          backgroundColor: "#f5f5f5",
          borderRadius: 10,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            lineHeight: 24,
          }}
        >
          {response}
        </Text>
      </View>
    </View>
  );
}