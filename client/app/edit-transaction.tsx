import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './_layout';

interface Transaction {
  id: number;
  amount: number;
  category: string;
  description: string;
  date: string;
}

type EditTransactionScreenRouteProp = RouteProp<RootStackParamList, 'EditTransaction'>;
type EditTransactionScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'EditTransaction'>;

interface Props {
  route: EditTransactionScreenRouteProp;
  navigation: EditTransactionScreenNavigationProp;
}

const EditTransactionScreen: React.FC<Props> = ({ route, navigation }) => {
  const { transaction } = route.params;
  const [amount, setAmount] = useState<string>(transaction.amount.toString());
  const [category, setCategory] = useState<string>(transaction.category);
  const [description, setDescription] = useState<string>(transaction.description);
  const [date, setDate] = useState<string>(transaction.date);

  const handleUpdate = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.put(
        `http://192.168.1.100:5000/transactions/${transaction.id}`,
        { amount: parseFloat(amount), category, description, date },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigation.navigate('Home');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={setDate}
      />
      <Button title="Update Transaction" onPress={handleUpdate} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10 },
});

export default EditTransactionScreen;