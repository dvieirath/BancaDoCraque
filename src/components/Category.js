import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Category = ({ title, isSelected }) => {
  return (

    <View style={[styles.container, isSelected && styles.selectedContainer]}>
      <Text style={[styles.categoryText, isSelected && styles.selectedText]}>
        {title} 
      </Text>
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  selectedContainer: {
    backgroundColor: '#222838', 
    borderColor: '#222838',
  },
  categoryText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },
  selectedText: {
    color: "#FFFFFF",
  },
});