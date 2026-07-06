import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { MaterialIcons } from '@expo/vector-icons';

interface Step {
  label: string;
  status: 'done' | 'active' | 'inactive';
}

interface StepIndicatorProps {
  steps: Step[];
}

export default function StepIndicator({ steps }: StepIndicatorProps) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <View style={styles.stepItem}>
            <View style={[styles.circle, getCircleStyle(step.status)]}>
              {step.status === 'done' ? (
                <MaterialIcons name="check" size={14} color={Colors.onPrimary} />
              ) : (
                <Text style={[styles.stepNumber, getTextStyle(step.status)]}>
                  {index + 1}
                </Text>
              )}
            </View>
            <Text style={[styles.stepLabel, getLabelStyle(step.status)]}>
              {step.label}
            </Text>
          </View>
          {index < steps.length - 1 && (
            <View
              style={[
                styles.line,
                step.status === 'done' ? styles.lineDone : styles.lineInactive,
              ]}
            />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

function getCircleStyle(status: Step['status']) {
  switch (status) {
    case 'done':
      return { backgroundColor: Colors.primaryContainer };
    case 'active':
      return {
        backgroundColor: Colors.primaryContainer,
        shadowColor: Colors.primaryContainer,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 4,
      };
    case 'inactive':
      return { backgroundColor: Colors.surfaceContainerHigh };
  }
}

function getTextStyle(status: Step['status']) {
  switch (status) {
    case 'active':
    case 'done':
      return { color: Colors.onPrimary };
    case 'inactive':
      return { color: Colors.onSurfaceVariant };
  }
}

function getLabelStyle(status: Step['status']) {
  switch (status) {
    case 'active':
    case 'done':
      return { color: Colors.primaryContainer };
    case 'inactive':
      return { color: Colors.onSurfaceVariant };
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginBottom: 24,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    ...Typography.labelMd,
    fontWeight: '700',
  },
  stepLabel: {
    ...Typography.labelMd,
  },
  line: {
    flex: 1,
    height: 2,
    marginBottom: 16,
    marginHorizontal: 4,
  },
  lineDone: {
    backgroundColor: Colors.primaryContainer,
  },
  lineInactive: {
    backgroundColor: Colors.outlineVariant,
  },
});
