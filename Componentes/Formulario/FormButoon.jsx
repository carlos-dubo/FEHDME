import React from "react";
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from "react-native";

const FormButton = ({
  title,
  onPress,
  type = "primary", // "primary" | "secondary" | "danger"
  loading = false,
  disabled = false
}) => {
  const getButtonStyle = () => {
    switch (type) {
      case "primary":
        return [styles.button, styles.buttonPrimary];
      case "secondary":
        return [styles.button, styles.buttonSecondary];
      case "danger":
        return [styles.button, styles.buttonDanger];
      default:
        return [styles.button, styles.buttonPrimary];
    }
  };

  const getTextStyle = () => {
    switch (type) {
      case "primary":
        return styles.buttonTextPrimary;
      case "secondary":
        return styles.buttonTextSecondary;
      case "danger":
        return styles.buttonTextDanger;
      default:
        return styles.buttonTextPrimary;
    }
  };

  return (
    <TouchableOpacity
      style={[
        getButtonStyle(),
        (disabled || loading) && styles.buttonDisabled
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 45,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    borderWidth: 2,
  },
  buttonPrimary: {
    backgroundColor: '#6792F090',
    borderColor: '#6792F0',
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderColor: '#00CFEB',
  },
  buttonDanger: {
    backgroundColor: '#ff6b6b90',
    borderColor: '#ff6b6b',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonTextPrimary: {
    fontSize: 17,
    fontWeight: '600',
    color: 'white',
  },
  buttonTextSecondary: {
    fontSize: 17,
    fontWeight: '600',
    color: '#00CFEB',
  },
  buttonTextDanger: {
    fontSize: 17,
    fontWeight: '600',
    color: 'white',
  },
});

export default FormButton;