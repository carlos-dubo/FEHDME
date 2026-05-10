import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ScrollView } from 'react-native';

const ReusableTable = ({ data, columns, onRowPress }) => {

  const COLUMN_WIDTH = 300; 

  // Función para formatear cualquier valor a string
  const formatValue = (value) => {
    if (value === null || value === undefined){
      return '--';}
    if (typeof value === 'boolean') return value ? 'Masculino' : 'Femenino';
    if (typeof value === 'number') return value.toString();
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
  };

  const renderHeader = () => (
    <View style={styles.headerRow}>
      {columns.map((col) => (
        <View key={col.key} style={[styles.columnContainer, { width: COLUMN_WIDTH }]}>
          <Text style={styles.headerCell}>{col.label}</Text>
        </View>
      ))}
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      {columns.map((col) => {
        const value = item[col.key];
        const formattedValue = formatValue(value);
        const dynamicTextStyle = col.getColor ? { color: col.getColor(value), fontWeight: 'bold' } : {};
        
        // Estilo especial para booleanos
        const booleanStyle = typeof value === 'boolean' 
          ? { color: value ? '#0b12da' : '#f436bb', fontWeight: 'bold' }
          : {};

        return (
          <View key={col.key} style={[styles.columnContainer, { width: COLUMN_WIDTH }]}>
            {col.isTouchable ? (
              <TouchableOpacity onPress={() => onRowPress(item, col.key)}>
                <Text style={[styles.cell, dynamicTextStyle, booleanStyle]}>
                  {formattedValue}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text numberOfLines={6} style={[styles.cell, dynamicTextStyle, booleanStyle]}>
                {formattedValue}
              </Text>
            )}
          </View>
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={true}>
        <View>
          {renderHeader()}
          <FlatList
            data={data}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#f4f4f4',
    borderBottomWidth: 2,
    borderBottomColor: '#ddd',
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 15,
  },
  columnContainer: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cell: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  headerCell: {
    fontWeight: 'bold',
    color: '#555',
    textTransform: 'uppercase',
    fontSize: 12,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
  },
});

export default ReusableTable;