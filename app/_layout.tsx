import React from 'react'
import { ScrollView, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ProfileCard from './ProfileCard';
import FlexDemo from './FlexDemo';
import PostCard from './PostCard';
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';
import ProductGrid from './ProductGrid';
import NewsScreen from './NewScreen';

export default function HomePage() {
  return (
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        <Text>Bài 1</Text>
        <ProfileCard />
        <Text>Bài 2</Text>
        <FlexDemo />
        <Text>Bài 3</Text>
        <PostCard />
        <Text>Bài 4+7</Text>
        <LoginScreen />
        <Text>Bài 5</Text>
        <HomeScreen />
        <Text>Bài 6</Text>
        <ProductGrid />
        <Text>Bài 8</Text>
        <NewsScreen />
      </ScrollView>
    </SafeAreaView>
  )
}
