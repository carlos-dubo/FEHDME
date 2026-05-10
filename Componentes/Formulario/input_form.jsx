import React from "react";
import {StyleSheet, View, Text, TextInput} from "react-native";

const FormInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  error = null,
  required = false
})=>{
  const handleTextChange = (text) => {
    console.log('FormInput - Text changed:', text); // Debug
    onChangeText(text); // Llamar la función prop
  };

  return (
    <View style={styles.inputContainer}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        {required && <Text style={styles.required}> *</Text>}
      </View>
      
      <TextInput
        style={[
          styles.input,
          error && styles.inputError
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        placeholderTextColor="#666363"
       
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};


const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    marginBottom: 15,
  },
    labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
  },
  input: {
    width: '100%',
    height: 45,
    borderColor: '#fff',
    borderWidth: 2,
    borderRadius: 10,
    backgroundColor: '#ffffff90',
    paddingHorizontal: 15,
    fontSize: 16,
    color: 'black',
  },
  inputError: {
    borderColor: '#ff6b6b',
    backgroundColor: '#fff0f0',
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 12,
    marginTop: 5,
  },
   required: {
    color: 'red',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FormInput;