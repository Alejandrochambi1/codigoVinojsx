// src/components/ui/alert.js
import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Alert = React.forwardRef(({ style, variant = 'default', children, ...props }, ref) => {
  const isDestructive = variant === 'destructive';
  
  return (
    <View
      ref={ref}
      style={[
        styles.alert,
        isDestructive ? styles.destructive : styles.default,
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
});

const AlertTitle = ({ style, ...props }) => (
  <Text style={[styles.title, style]} {...props} />
);

const AlertDescription = ({ style, ...props }) => (
  <Text style={[styles.description, style]} {...props} />
);

const styles = StyleSheet.create({
  alert: {
    position: 'relative',
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
  },
  default: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
  },
  destructive: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  title: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#64748b',
  },
});

export { Alert, AlertTitle, AlertDescription };