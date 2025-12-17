import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import FoodCard from './components/FoodCard';


export default function Home() {
  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
        Welcome to Alina Food App 🍔
      </Text>

      {/* Example FoodCard */}
      <FoodCard
        name="Cheese Burger"
        price="$5.99"
        image="https://via.placeholder.com/150"
      />
      <FoodCard
        name="Pepperoni Pizza"
        price="$8.99"
        image="https://via.placeholder.com/150"
      />
    </ScrollView>
  );
}
