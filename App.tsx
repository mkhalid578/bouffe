import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, FlatList, Image, ScrollView, Pressable} from 'react-native';
import { useEffect, useState } from 'react';
import { Food } from './data/food';
import axios from 'axios';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {FoodCard} from './components/FoodCard'
export default function App() {
  

const foodService = {
  getFood(): Promise<Food> {
    return axios.get<Food>("http://192.168.1.157:8000/search?city=Boston&state=MA&max_pages=1")
      .then((res) => res.data);
  }
}

const [req, setReq] = useState<Food | null>(null);

useEffect(() => {
  foodService.getFood().then((data) => {
    setReq(data);
  });
}, []);

 if (!req) return <Text>Loading...</Text>;

return (
  <SafeAreaProvider>
  <SafeAreaView>
    <ScrollView>
    {req.restaurants.map((r) => (
      <Pressable key={r.url} onPress={() => console.log(r.name)}>
      <FoodCard title={r.name} 
                description={r.cuisine} 
                addr={r.address}
                url={r.url}
                cuisine={r.cuisine}
                >
      </FoodCard>
      </Pressable>
      ))}
   </ScrollView>
  </SafeAreaView>
  </SafeAreaProvider>
); 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
