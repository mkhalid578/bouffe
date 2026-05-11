import { StyleSheet, Text, FlatList, Image, ScrollView, Pressable} from 'react-native';
import { Food } from '../data/food';
import axios from 'axios';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {FoodCard} from './FoodCard'
import { useQuery } from '@tanstack/react-query';
import { HalalStatus } from './HalalStatus';

export const FoodScreen = () => {
    
  const fetchFood = () =>
    axios
      .get<Food>("http://192.168.1.157:8000/search?city=Boston&state=MA&max_pages=1")
      .then((res) => res.data);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [],
    queryFn: fetchFood,
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <Text>Loading...</Text>;
  if (isError) return <Text>Error: {error.message}</Text>;

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          {data?.restaurants.map((r) => (
            <Pressable key={r.url} onPress={() => console.log(r.name)}>
              <HalalStatus halal_status={r.halal_status} />
              <FoodCard
                title={r.name}
                description={r.cuisine}
                addr={r.address}
                url={r.url}
                cuisine={r.cuisine}
              />
            </Pressable>
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}